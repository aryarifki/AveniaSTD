#!/usr/bin/env python3
"""Gabung chunk render HyperFrames dari manifest, verifikasi hash & spek dulu.

Urutan chunk dari manifest chunks[], bukan glob nama berkas. Tiap chunk
wajib memiliki status sukses, engine=hyperframes, jalur aman di bawah folder
episode, serta output_sha256 64-hex yang cocok dengan berkas di disk.
Stream-copy ffmpeg concat dengan -movflags +faststart (MP4), penulisan
atomik, pembersihan berkas daftar sementara, dan proteksi immutability
05_publish.

Pakai:
  gabung.py --manifest styles/format-N/artifacts/<ep>/manifest.json --out master.mp4
  gabung.py --manifest manifest.json --out master.mp4 [--dry-run] [--skip-probe] [--json]

Kode keluar: 0 berhasil, 1 gagal verifikasi/gabung, 2 masukan tidak terbaca/biner hilang.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from fractions import Fraction
from pathlib import Path
from typing import Any

_TOOLS_DIR = str(Path(__file__).resolve().parent)
if _TOOLS_DIR not in sys.path:
    sys.path.insert(0, _TOOLS_DIR)
import _common

SHA_RE = re.compile(r"^[0-9a-f]{64}$")
VALID_CHUNK_STATUS = {"done", "selesai", "ok", "completed"}
sha256_file = _common.sha256_file


def _emit_error(msg: str, as_json: bool, code: int) -> int:
    if as_json:
        print(json.dumps({"status": "GAGAL", "error": msg}, indent=2, ensure_ascii=False))
    else:
        print(f"GAGAL GABUNG: {msg}")
    return code


def _escape_concat_path(path: Path) -> str:
    return str(path.resolve()).replace("'", "'\\''")


def _parse_fps(rate_str: str | None) -> float | None:
    if not rate_str or rate_str in ("0/0", "N/A"):
        return None
    try:
        frac = Fraction(rate_str)
        if frac <= 0:
            return None
        return float(frac)
    except (ValueError, ZeroDivisionError):
        return None


def probe_chunk(path: Path) -> dict[str, Any] | None:
    """Ambil tanda tangan video & audio chunk menggunakan ffprobe JSON."""
    r = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "stream=codec_type,codec_name,profile,pix_fmt,width,height,r_frame_rate,sample_rate,channels,nb_frames",
            "-of",
            "json",
            str(path),
        ],
        capture_output=True,
        text=True,
    )
    if r.returncode != 0:
        return None
    try:
        data = json.loads(r.stdout)
    except json.JSONDecodeError:
        return None
    streams = data.get("streams")
    if not isinstance(streams, list):
        return None
    video = next((s for s in streams if s.get("codec_type") == "video"), None)
    if not isinstance(video, dict):
        return None
    audio = next((s for s in streams if s.get("codec_type") == "audio"), None)
    v_sig = (
        video.get("codec_name"),
        video.get("profile"),
        video.get("pix_fmt"),
        video.get("width"),
        video.get("height"),
        video.get("r_frame_rate"),
    )
    a_sig = (
        (audio.get("codec_name"), audio.get("sample_rate"), audio.get("channels"))
        if isinstance(audio, dict)
        else None
    )
    nb_frames_raw = video.get("nb_frames")
    nb_frames: int | None = None
    if nb_frames_raw not in (None, "", "N/A"):
        try:
            nb_frames = int(nb_frames_raw)
        except (TypeError, ValueError):
            nb_frames = None
    return {
        "video_sig": v_sig,
        "audio_sig": a_sig,
        "codec_name": video.get("codec_name"),
        "width": video.get("width"),
        "height": video.get("height"),
        "fps": _parse_fps(video.get("r_frame_rate")),
        "nb_frames": nb_frames,
    }


def _verify_chunks(
    mp: Path,
    manifest: dict[str, Any],
) -> tuple[list[tuple[dict[str, Any], Path]], str | None]:
    chunks = manifest.get("chunks")
    if not isinstance(chunks, list) or not chunks:
        return [], "manifest tidak punya chunks"

    seen_ids: set[str] = set()
    items: list[tuple[dict[str, Any], Path]] = []
    for idx, c in enumerate(chunks):
        if not isinstance(c, dict):
            return [], f"chunks[{idx}] bukan objek"
        cid = c.get("id")
        if not _common.non_empty_str(cid):
            return [], f"chunks[{idx}] tanpa id valid"
        if cid in seen_ids:
            return [], f"id chunk duplikat: {cid}"
        seen_ids.add(cid)

        if c.get("engine") != "hyperframes":
            return [], f"chunk {cid}: engine={c.get('engine')!r}, wajib hyperframes"

        status = str(c.get("status") or "").strip().lower()
        if status not in VALID_CHUNK_STATUS:
            return [], f"chunk {cid}: status={c.get('status')!r} bukan status sukses"

        if "start" in c and "end" in c:
            if (
                not _common.is_strict_num(c.get("start"))
                or not _common.is_strict_num(c.get("end"))
                or c["end"] <= c["start"]
            ):
                return [], f"chunk {cid}: rentang start/end tidak sah ({c.get('start')!r}..{c.get('end')!r})"

        try:
            p = _common.safe_resolve_under(mp.parent, c.get("path"))
        except ValueError as e:
            return [], f"chunk {cid}: {e}"

        if not p.is_file():
            return [], f"chunk {cid} tidak ada: {p}"

        expected_sha = c.get("output_sha256")
        if not _common.non_empty_str(expected_sha) or not SHA_RE.match(expected_sha):
            return [], f"chunk {cid}: output_sha256 wajib 64-hex valid"

        actual_sha = sha256_file(p)
        if actual_sha != expected_sha:
            return [], f"chunk {cid}: hash tidak cocok (diharapkan {expected_sha[:12]}, aktual {actual_sha[:12]})"

        items.append((c, p))
    return items, None


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Gabung chunk render HyperFrames dari manifest dengan verifikasi ketat."
    )
    ap.add_argument("--manifest", required=True, help="path manifest.json episode")
    ap.add_argument("--out", required=True, help="path berkas master keluaran")
    ap.add_argument(
        "--dry-run",
        action="store_true",
        help="verifikasi manifest, hash, dan spek chunk tanpa menjalankan ffmpeg",
    )
    ap.add_argument(
        "--skip-probe",
        action="store_true",
        help="lewati pemeriksaan ffprobe bila biner tidak tersedia",
    )
    ap.add_argument("--json", action="store_true", help="keluaran JSON")
    args = ap.parse_args()

    mp = Path(args.manifest)
    out = Path(args.out)

    try:
        manifest = json.loads(mp.read_text(encoding="utf-8"))
        if not isinstance(manifest, dict):
            return _emit_error(f"manifest bukan objek JSON ({type(manifest).__name__})", args.json, 2)
    except Exception as e:  # noqa: BLE001
        return _emit_error(f"manifest tidak terbaca: {e}", args.json, 2)

    if not args.dry_run and out.exists() and _common.is_publish_path(out):
        return _emit_error(
            f"menolak menimpa berkas immutable di 05_publish: {out}", args.json, 1
        )

    items, err = _verify_chunks(mp, manifest)
    if err:
        return _emit_error(err, args.json, 1)

    warnings: list[str] = []
    if not args.skip_probe:
        if not shutil.which("ffprobe"):
            return _emit_error(
                "ffprobe tidak ditemukan (pasang ffmpeg/ffprobe atau gunakan --skip-probe)",
                args.json,
                2,
            )
        probes: list[dict[str, Any]] = []
        for c, p in items:
            info = probe_chunk(p)
            if info is None:
                return _emit_error(f"chunk {c['id']}: ffprobe gagal membaca stream", args.json, 1)
            exp_f = c.get("expected_frames")
            if _common.is_strict_int(exp_f) and info["nb_frames"] is not None:
                if info["nb_frames"] != exp_f:
                    warnings.append(
                        f"chunk {c['id']}: nb_frames={info['nb_frames']} != expected_frames={exp_f}"
                    )
            probes.append(info)

        v_sigs = {pr["video_sig"] for pr in probes}
        if len(v_sigs) != 1:
            return _emit_error(f"spek video antar-chunk tidak identik: {sorted(v_sigs, key=str)}", args.json, 1)
        a_sigs = {pr["audio_sig"] for pr in probes}
        if len(a_sigs) != 1:
            return _emit_error(f"spek audio antar-chunk tidak identik: {sorted(a_sigs, key=str)}", args.json, 1)

        ms = manifest.get("master_spec")
        if isinstance(ms, dict):
            first = probes[0]
            ms_w, ms_h, ms_fps, ms_codec = (
                ms.get("width"),
                ms.get("height"),
                ms.get("fps"),
                ms.get("codec"),
            )
            if _common.is_strict_int(ms_w) and first["width"] != ms_w:
                return _emit_error(f"lebar chunk {first['width']} != master_spec.width {ms_w}", args.json, 1)
            if _common.is_strict_int(ms_h) and first["height"] != ms_h:
                return _emit_error(f"tinggi chunk {first['height']} != master_spec.height {ms_h}", args.json, 1)
            if _common.is_strict_num(ms_fps) and first["fps"] is not None:
                if abs(first["fps"] - float(ms_fps)) > 0.01:
                    return _emit_error(f"fps chunk {first['fps']:.3f} != master_spec.fps {ms_fps}", args.json, 1)
            if _common.non_empty_str(ms_codec) and _common.non_empty_str(first["codec_name"]):
                if first["codec_name"].lower() != ms_codec.strip().lower():
                    return _emit_error(
                        f"codec chunk {first['codec_name']!r} != master_spec.codec {ms_codec!r}",
                        args.json,
                        1,
                    )

    if args.dry_run:
        res: dict[str, Any] = {
            "status": "DRY_RUN_OK",
            "chunks": len(items),
            "out": str(out),
            "warnings": warnings,
        }
        if args.json:
            print(json.dumps(res, indent=2, ensure_ascii=False))
        else:
            print(f"DRY-RUN OK: {len(items)} chunk terverifikasi untuk {out}")
            for w in warnings:
                print(f"PERINGATAN: {w}", file=sys.stderr)
        return 0

    if not shutil.which("ffmpeg"):
        return _emit_error("ffmpeg tidak ada", args.json, 2)

    out.parent.mkdir(parents=True, exist_ok=True)
    daftar_path: Path | None = None
    tmp_out: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf-8",
            suffix=".txt",
            delete=False,
        ) as f:
            daftar_path = Path(f.name)
            for _, p in items:
                f.write(f"file '{_escape_concat_path(p)}'\n")

        suffix = out.suffix or ".mp4"
        with tempfile.NamedTemporaryFile(
            dir=out.parent,
            prefix=f".{out.stem}.",
            suffix=suffix,
            delete=False,
        ) as tf:
            tmp_out = Path(tf.name)

        cmd = [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(daftar_path),
            "-c",
            "copy",
        ]
        if suffix.lower() == ".mp4":
            cmd.extend(["-movflags", "+faststart"])
        cmd.append(str(tmp_out))

        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            return _emit_error(f"ffmpeg: {r.stderr.strip()[:500]}", args.json, 1)

        if out.exists() and _common.is_publish_path(out):
            return _emit_error(
                f"menolak menimpa berkas immutable di 05_publish: {out}", args.json, 1
            )
        os.replace(tmp_out, out)
        tmp_out = None
    finally:
        if daftar_path is not None:
            daftar_path.unlink(missing_ok=True)
        if tmp_out is not None:
            tmp_out.unlink(missing_ok=True)

    final_sha = sha256_file(out)
    size_bytes = out.stat().st_size
    if args.json:
        print(
            json.dumps(
                {
                    "status": "LULUS",
                    "chunks": len(items),
                    "out": str(out),
                    "size_bytes": size_bytes,
                    "sha256": final_sha,
                    "warnings": warnings,
                },
                indent=2,
                ensure_ascii=False,
            )
        )
    else:
        print(
            f"LULUS GABUNG: {len(items)} chunk -> {out} "
            f"size={size_bytes} sha256={final_sha}"
        )
        for w in warnings:
            print(f"PERINGATAN: {w}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

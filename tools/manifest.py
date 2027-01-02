#!/usr/bin/env python3
"""Manifest episode AveniaSTD: buat, validasi, hash berkas, dan pembaruan atomik.

Kontrak: docs/ARTIFACT.md. Satu manifest.json pusat kebenaran per episode.
Pakai:
  manifest.py create --format format-2 --channel jaritangan --episode ep01 \
      --slug contoh --title "Judul" [--width 1080 --height 1920] [--init-dirs] \
      --out styles/format-2/artifacts/ep01_contoh/manifest.json
  manifest.py validate manifest.json [--verify-files] [--json]
  manifest.py hash berkas.mp4
  manifest.py set-cek-versi manifest.json cek-versi.json
  manifest.py add-chunk manifest.json --id c1 --start 0 --end 10 \
      --expected-frames 300 --path 03_chunks/c1.mp4 --input-hash <sha256> [--status done]
  manifest.py add-asset manifest.json --path <rel> --source <src> --license <lic>
  manifest.py set-qc manifest.json --gate QC-FRAME --status LULUS [--value 300]
  manifest.py set-audio manifest.json --role vo --path 01_audio/vo.wav \
      [--model gemini-3.8-flash-tts] [--voice Orus] [--duration-s 12.3]

Kode keluar: 0 berhasil, 1 validasi/operasi gagal, 2 masukan tidak terbaca.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

_TOOLS_DIR = str(Path(__file__).resolve().parent)
if _TOOLS_DIR not in sys.path:
    sys.path.insert(0, _TOOLS_DIR)
import _common

SHA_RE = re.compile(r"^[0-9a-f]{64}$")
MANDATORY_VO_MODEL = "gemini-3.8-flash-tts"
ARTIFACT_DIRS = (
    "00_plan",
    "01_audio",
    "02_assets",
    "03_chunks",
    "04_qc",
    "05_publish",
)
sha256_file = _common.sha256_file


def _load_manifest_dict(path: Path) -> dict[str, Any]:
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError(f"root manifest bukan objek JSON ({type(data).__name__})")
    return data


def _infer_format(out_path: Path) -> str:
    for part in out_path.resolve().parts:
        if re.fullmatch(r"format-\d+", part):
            return part
    return ""


def create(a: argparse.Namespace) -> int:
    out = Path(a.out)
    if out.exists() and not a.force:
        print(
            f"GAGAL MANIFEST: berkas sudah ada: {out} (gunakan --force untuk menimpa)",
            file=sys.stderr,
        )
        return 1
    fmt = a.format if _common.non_empty_str(a.format) else _infer_format(out)
    m: dict[str, Any] = {
        "format": fmt,
        "channel": a.channel,
        "episode": a.episode,
        "slug": a.slug,
        "title": a.title,
        "master_spec": {
            "width": a.width,
            "height": a.height,
            "fps": a.fps,
            "codec": "h264",
            "profile": "high",
            "audio_sr": 48000,
            "timescale_note": "catatan profil, bukan gerbang gabung",
        },
        "timeline": {"path": "00_plan/TIMELINE.json", "sha256": None},
        "scene_spec": {"path": "00_plan/scene-spec.json", "sha256": None},
        "audio": {"vo": None, "mix": None},
        "chunks": [],
        "qc_gates": {},
        "assets": [],
        "beban_biaya": {
            "mesin": a.mesin or None,
            "renderer": a.renderer,
            "biaya_per_frame": "UNVERIFIED",
            "tahap": {},
        },
        "cek_versi": {
            "waktu": None,
            "status": "BELUM_DIJALANKAN",
            "tabel": [],
            "catatan": "jalankan tools/cek-versi.py sebelum render penuh",
        },
        "publish": {},
    }
    if a.init_dirs:
        for dname in ARTIFACT_DIRS:
            (out.parent / dname).mkdir(parents=True, exist_ok=True)
    _common.atomic_write_json(out, m)
    print(f"manifest dibuat: {out}")
    return 0


def validate(
    path: str | Path,
    verify_files: bool = False,
    as_json: bool = False,
) -> int:
    p = Path(path)
    try:
        m = _load_manifest_dict(p)
    except Exception as e:  # noqa: BLE001
        msg = f"tidak terbaca: {e}"
        if as_json:
            print(json.dumps({"status": "GAGAL", "error": msg}, indent=2, ensure_ascii=False))
        else:
            print(f"GAGAL MANIFEST: {msg}")
        return 2

    masalah: list[str] = []
    required_keys = [
        "format",
        "channel",
        "episode",
        "slug",
        "title",
        "master_spec",
        "timeline",
        "scene_spec",
        "audio",
        "chunks",
        "qc_gates",
        "assets",
        "beban_biaya",
        "cek_versi",
        "publish",
    ]
    for k in required_keys:
        if k not in m:
            masalah.append(f"kunci wajib hilang: {k}")

    for k in ("format", "channel", "episode", "slug", "title"):
        if k in m and not _common.non_empty_str(m.get(k)):
            masalah.append(f"{k} kosong/tidak valid: {m.get(k)!r}")

    ms = m.get("master_spec")
    if not isinstance(ms, dict):
        masalah.append("master_spec bukan objek")
    else:
        for k in ("width", "height", "fps"):
            v = ms.get(k)
            if not _common.is_strict_int(v) or v <= 0:
                masalah.append(f"master_spec.{k} tidak valid: {v!r}")
        if "audio_sr" in ms and ms.get("audio_sr") is not None:
            asr = ms.get("audio_sr")
            if not _common.is_strict_int(asr) or asr <= 0:
                masalah.append(f"master_spec.audio_sr tidak valid: {asr!r}")

    for lap in ("timeline", "scene_spec"):
        ref = m.get(lap)
        if not isinstance(ref, dict):
            masalah.append(f"{lap} bukan objek")
            continue
        sha = ref.get("sha256")
        if sha is not None and (not _common.non_empty_str(sha) or not SHA_RE.match(sha)):
            masalah.append(f"{lap}.sha256 bukan sha256: {sha!r}")
        elif sha is not None:
            try:
                berkas = _common.safe_resolve_under(p.parent, ref.get("path"))
            except ValueError as e:
                masalah.append(f"{lap}.path tidak valid: {e}")
                continue
            if not berkas.is_file():
                masalah.append(f"{lap}: berkas tidak ditemukan: {berkas}")
            elif sha256_file(berkas) != sha:
                masalah.append(f"{lap}: hash tidak cocok dengan berkas {berkas}")

    audio = m.get("audio")
    if not isinstance(audio, dict):
        masalah.append("audio bukan objek")
    else:
        vo = audio.get("vo")
        if isinstance(vo, dict):
            model = vo.get("model")
            if model is not None and model != MANDATORY_VO_MODEL:
                masalah.append(
                    f"audio.vo.model={model!r}, wajib {MANDATORY_VO_MODEL}"
                )
        for role in ("vo", "mix"):
            entry = audio.get(role)
            if isinstance(entry, dict) and entry.get("sha256") is not None:
                asha = entry.get("sha256")
                if not _common.non_empty_str(asha) or not SHA_RE.match(asha):
                    masalah.append(f"audio.{role}.sha256 bukan sha256: {asha!r}")
                elif verify_files:
                    try:
                        af = _common.safe_resolve_under(p.parent, entry.get("path"))
                    except ValueError as e:
                        masalah.append(f"audio.{role}.path tidak valid: {e}")
                    else:
                        if not af.is_file():
                            masalah.append(f"audio.{role}: berkas tidak ada: {af}")
                        elif sha256_file(af) != asha:
                            masalah.append(f"audio.{role}: hash tidak cocok: {af}")

    chunks = m.get("chunks")
    if not isinstance(chunks, list):
        masalah.append("chunks bukan list")
        chunks = []
    seen_ids: set[str] = set()
    for i, c in enumerate(chunks):
        if not isinstance(c, dict):
            masalah.append(f"chunks[{i}] bukan objek")
            continue
        for k in (
            "id",
            "engine",
            "start",
            "end",
            "expected_frames",
            "path",
            "input_hash",
            "output_sha256",
            "status",
        ):
            if k not in c:
                masalah.append(f"chunks[{i}] kunci hilang: {k}")
        cid = c.get("id")
        if _common.non_empty_str(cid):
            if cid in seen_ids:
                masalah.append(f"chunks[{i}].id duplikat: {cid}")
            seen_ids.add(cid)
        if c.get("engine") != "hyperframes":
            masalah.append(f"chunks[{i}] engine={c.get('engine')!r}, wajib hyperframes")
        ef = c.get("expected_frames")
        if ef is not None and (not _common.is_strict_int(ef) or ef <= 0):
            masalah.append(f"chunks[{i}].expected_frames tidak valid: {ef!r}")
        if _common.is_strict_num(c.get("start")) and _common.is_strict_num(c.get("end")):
            if c["end"] <= c["start"]:
                masalah.append(
                    f"chunks[{i}] rentang start/end tidak sah: {c['start']}..{c['end']}"
                )
        osha = c.get("output_sha256")
        if osha is not None and (not _common.non_empty_str(osha) or not SHA_RE.match(osha)):
            masalah.append(f"chunks[{i}].output_sha256 bukan sha256")
        elif verify_files and _common.non_empty_str(osha):
            try:
                cf = _common.safe_resolve_under(p.parent, c.get("path"))
            except ValueError as e:
                masalah.append(f"chunks[{i}].path tidak valid: {e}")
            else:
                if not cf.is_file():
                    masalah.append(f"chunks[{i}]: berkas tidak ditemukan: {cf}")
                elif sha256_file(cf) != osha:
                    masalah.append(f"chunks[{i}]: hash tidak cocok dengan berkas {cf}")

    assets = m.get("assets")
    if not isinstance(assets, list):
        masalah.append("assets bukan list")
        assets = []
    for i, asset in enumerate(assets):
        if not isinstance(asset, dict):
            masalah.append(f"assets[{i}] bukan objek")
            continue
        if (
            not _common.non_empty_str(asset.get("path"))
            or not _common.non_empty_str(asset.get("source"))
            or not _common.non_empty_str(asset.get("license"))
        ):
            masalah.append(
                f"assets[{i}] tanpa path/source/license lengkap: {asset.get('path')!r}"
            )

    for obj_key in ("qc_gates", "beban_biaya", "publish"):
        if obj_key in m and not isinstance(m.get(obj_key), dict):
            masalah.append(f"{obj_key} bukan objek")

    cv = m.get("cek_versi")
    if not isinstance(cv, dict):
        masalah.append("cek_versi bukan objek")
    else:
        for k in ("waktu", "status", "tabel"):
            if k not in cv:
                masalah.append(f"cek_versi kunci hilang: {k}")

    if masalah:
        if as_json:
            print(
                json.dumps(
                    {"status": "GAGAL", "manifest": str(p), "errors": masalah},
                    indent=2,
                    ensure_ascii=False,
                )
            )
        else:
            for x in masalah:
                print(f"GAGAL MANIFEST: {x}")
        return 1

    if as_json:
        print(
            json.dumps(
                {
                    "status": "LULUS",
                    "manifest": str(p),
                    "format": m.get("format"),
                    "channel": m.get("channel"),
                    "episode": m.get("episode"),
                    "chunks": len(chunks),
                    "assets": len(assets),
                },
                indent=2,
                ensure_ascii=False,
            )
        )
    else:
        print(
            f"LULUS MANIFEST: {p} format={m['format']} kanal={m['channel']} "
            f"episode={m['episode']} chunks={len(chunks)} assets={len(assets)}"
        )
    return 0


def cmd_hash(file_path: str) -> int:
    p = Path(file_path)
    if not p.is_file():
        print(f"GAGAL HASH: berkas tidak ditemukan: {p}", file=sys.stderr)
        return 2
    print(sha256_file(p))
    return 0


def cmd_set_cek_versi(a: argparse.Namespace) -> int:
    mp = Path(a.manifest)
    cp = Path(a.cek_versi_json)
    try:
        m = _load_manifest_dict(mp)
        cv = json.loads(cp.read_text(encoding="utf-8"))
        if not isinstance(cv, dict):
            raise ValueError("berkas cek_versi bukan objek JSON")
    except Exception as e:  # noqa: BLE001
        print(f"GAGAL MANIFEST: {e}", file=sys.stderr)
        return 2
    for k in ("waktu", "status", "tabel"):
        if k not in cv:
            print(f"GAGAL MANIFEST: cek_versi kekurangan kunci {k}", file=sys.stderr)
            return 1
    m["cek_versi"] = cv
    _common.atomic_write_json(mp, m)
    print(f"cek_versi diperbarui: {mp} status={cv.get('status')}")
    return 0


def cmd_add_chunk(a: argparse.Namespace) -> int:
    mp = Path(a.manifest)
    try:
        m = _load_manifest_dict(mp)
    except Exception as e:  # noqa: BLE001
        print(f"GAGAL MANIFEST: {e}", file=sys.stderr)
        return 2
    if a.end <= a.start:
        print("GAGAL MANIFEST: --end harus > --start", file=sys.stderr)
        return 1
    if a.expected_frames <= 0:
        print("GAGAL MANIFEST: --expected-frames harus > 0", file=sys.stderr)
        return 1
    try:
        chunk_file = _common.safe_resolve_under(mp.parent, a.path)
    except ValueError as e:
        print(f"GAGAL MANIFEST: {e}", file=sys.stderr)
        return 2
    if not chunk_file.is_file():
        print(f"GAGAL MANIFEST: berkas chunk tidak ditemukan: {chunk_file}", file=sys.stderr)
        return 2

    chunks = m.setdefault("chunks", [])
    if not isinstance(chunks, list):
        print("GAGAL MANIFEST: chunks bukan list", file=sys.stderr)
        return 2
    if any(isinstance(c, dict) and c.get("id") == a.id for c in chunks):
        print(f"GAGAL MANIFEST: chunk id duplikat: {a.id}", file=sys.stderr)
        return 1

    out_sha = sha256_file(chunk_file)
    entry = {
        "id": a.id,
        "engine": "hyperframes",
        "start": a.start,
        "end": a.end,
        "expected_frames": a.expected_frames,
        "path": a.path,
        "input_hash": a.input_hash,
        "output_sha256": out_sha,
        "status": a.status,
    }
    chunks.append(entry)
    _common.atomic_write_json(mp, m)
    print(f"chunk ditambahkan: {a.id} sha256={out_sha}")
    return 0


def cmd_add_asset(a: argparse.Namespace) -> int:
    mp = Path(a.manifest)
    try:
        m = _load_manifest_dict(mp)
    except Exception as e:  # noqa: BLE001
        print(f"GAGAL MANIFEST: {e}", file=sys.stderr)
        return 2
    if not (_common.non_empty_str(a.path) and _common.non_empty_str(a.source) and _common.non_empty_str(a.license)):
        print("GAGAL MANIFEST: path/source/license wajib non-kosong", file=sys.stderr)
        return 1
    assets = m.setdefault("assets", [])
    if not isinstance(assets, list):
        print("GAGAL MANIFEST: assets bukan list", file=sys.stderr)
        return 2
    assets.append({"path": a.path, "source": a.source, "license": a.license})
    _common.atomic_write_json(mp, m)
    print(f"asset ditambahkan: {a.path}")
    return 0


def cmd_set_qc(a: argparse.Namespace) -> int:
    mp = Path(a.manifest)
    try:
        m = _load_manifest_dict(mp)
    except Exception as e:  # noqa: BLE001
        print(f"GAGAL MANIFEST: {e}", file=sys.stderr)
        return 2
    qc = m.setdefault("qc_gates", {})
    if not isinstance(qc, dict):
        print("GAGAL MANIFEST: qc_gates bukan objek", file=sys.stderr)
        return 2
    gate_val: dict[str, Any] = {"status": a.status}
    if a.value is not None:
        gate_val["value"] = a.value
    qc[a.gate] = gate_val
    _common.atomic_write_json(mp, m)
    print(f"qc_gate diperbarui: {a.gate}={a.status}")
    return 0


def cmd_set_audio(a: argparse.Namespace) -> int:
    mp = Path(a.manifest)
    try:
        m = _load_manifest_dict(mp)
    except Exception as e:  # noqa: BLE001
        print(f"GAGAL MANIFEST: {e}", file=sys.stderr)
        return 2
    if a.role == "vo" and a.model is not None and a.model != MANDATORY_VO_MODEL:
        print(
            f"GAGAL MANIFEST: model VO {a.model!r} ditolak, wajib {MANDATORY_VO_MODEL}",
            file=sys.stderr,
        )
        return 1
    try:
        audio_file = _common.safe_resolve_under(mp.parent, a.path)
    except ValueError as e:
        print(f"GAGAL MANIFEST: {e}", file=sys.stderr)
        return 2
    if not audio_file.is_file():
        print(f"GAGAL MANIFEST: berkas audio tidak ditemukan: {audio_file}", file=sys.stderr)
        return 2
    audio = m.setdefault("audio", {"vo": None, "mix": None})
    if not isinstance(audio, dict):
        print("GAGAL MANIFEST: audio bukan objek", file=sys.stderr)
        return 2
    sha = sha256_file(audio_file)
    entry: dict[str, Any] = {"path": a.path, "sha256": sha}
    if a.model is not None:
        entry["model"] = a.model
    if a.voice is not None:
        entry["voice"] = a.voice
    if a.duration_s is not None:
        entry["duration_s"] = a.duration_s
    audio[a.role] = entry
    _common.atomic_write_json(mp, m)
    print(f"audio.{a.role} diperbarui: {a.path} sha256={sha}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Kelola manifest.json episode AveniaSTD.")
    sub = ap.add_subparsers(dest="cmd", required=True)

    c = sub.add_parser("create")
    c.add_argument("--format", default="", help="mis. format-2 (otomatis dari path bila kosong)")
    c.add_argument("--channel", required=True)
    c.add_argument("--episode", required=True)
    c.add_argument("--slug", required=True)
    c.add_argument("--title", required=True)
    c.add_argument("--width", type=int, default=1080)
    c.add_argument("--height", type=int, default=1920)
    c.add_argument("--fps", type=int, default=30)
    c.add_argument("--mesin", default="")
    c.add_argument("--renderer", default="swiftshader")
    c.add_argument("--init-dirs", action="store_true")
    c.add_argument("--force", action="store_true")
    c.add_argument("--out", required=True)

    v = sub.add_parser("validate")
    v.add_argument("manifest")
    v.add_argument("--verify-files", action="store_true")
    v.add_argument("--json", action="store_true")

    h = sub.add_parser("hash")
    h.add_argument("file")

    scv = sub.add_parser("set-cek-versi")
    scv.add_argument("manifest")
    scv.add_argument("cek_versi_json")

    ac = sub.add_parser("add-chunk")
    ac.add_argument("manifest")
    ac.add_argument("--id", required=True)
    ac.add_argument("--start", type=float, required=True)
    ac.add_argument("--end", type=float, required=True)
    ac.add_argument("--expected-frames", type=int, required=True)
    ac.add_argument("--path", required=True)
    ac.add_argument("--input-hash", required=True)
    ac.add_argument("--status", default="done")

    aa = sub.add_parser("add-asset")
    aa.add_argument("manifest")
    aa.add_argument("--path", required=True)
    aa.add_argument("--source", required=True)
    aa.add_argument("--license", required=True)

    sq = sub.add_parser("set-qc")
    sq.add_argument("manifest")
    sq.add_argument("--gate", required=True)
    sq.add_argument("--status", required=True)
    sq.add_argument("--value", default=None)

    sa = sub.add_parser("set-audio")
    sa.add_argument("manifest")
    sa.add_argument("--role", choices=["vo", "mix"], required=True)
    sa.add_argument("--path", required=True)
    sa.add_argument("--model", default=None)
    sa.add_argument("--voice", default=None)
    sa.add_argument("--duration-s", type=float, default=None)

    a = ap.parse_args()
    if a.cmd == "create":
        return create(a)
    if a.cmd == "validate":
        return validate(a.manifest, verify_files=a.verify_files, as_json=a.json)
    if a.cmd == "hash":
        return cmd_hash(a.file)
    if a.cmd == "set-cek-versi":
        return cmd_set_cek_versi(a)
    if a.cmd == "add-chunk":
        return cmd_add_chunk(a)
    if a.cmd == "add-asset":
        return cmd_add_asset(a)
    if a.cmd == "set-qc":
        return cmd_set_qc(a)
    if a.cmd == "set-audio":
        return cmd_set_audio(a)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())

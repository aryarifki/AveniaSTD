#!/usr/bin/env python3
"""Gerbang angka QC AveniaSTD — verifikasi master lawan brief terukur.

Memeriksa resolusi, codec/pix_fmt, fps, jumlah frame persis, durasi,
sample rate dan jumlah sampel audio (streaming PCM O(1) RAM), peak dan
RMS audio, keyframe tengah tiap segmen, serta strip frame-demi-frame
jendela transisi (gerbang pilot 1 Jan 2027). Opsional: freezedetect,
pengukuran loudness LUFS, --allow-no-audio, --strict, dan --json.

Pakai:
  python3 tools/qc-angka.py <master> <brief.json> [--out-dir DIR]
      [--transition-strips | --no-transition-strips]
      [--check-freeze] [--check-lufs] [--allow-no-audio] [--strict] [--json]

Status per pemeriksaan: LULUS / GAGAL / TIDAK BISA DIPERIKSA.
Kode keluar: 0 tidak ada GAGAL (dan tidak ada TIDAK BISA DIPERIKSA bila --strict),
1 ada GAGAL (atau TIDAK BISA DIPERIKSA bila --strict), 2 masukan tidak terbaca/biner hilang.
"""
from __future__ import annotations

import argparse
import json
import math
import re
import shutil
import subprocess
import sys
from fractions import Fraction
from pathlib import Path
from typing import Any

_TOOLS_DIR = str(Path(__file__).resolve().parent)
if _TOOLS_DIR not in sys.path:
    sys.path.insert(0, _TOOLS_DIR)
import _common

MAX_TRANSITION_STRIP_FRAMES = 12


def jalan(cmd: list[str]) -> subprocess.CompletedProcess[str]:
    return subprocess.run(cmd, capture_output=True, text=True)


def safe_int(v: Any) -> int | None:
    if isinstance(v, bool) or v is None or v == "" or v == "N/A":
        return None
    if isinstance(v, int):
        return v
    try:
        return int(str(v).strip())
    except (TypeError, ValueError):
        return None


def safe_float(v: Any) -> float | None:
    if isinstance(v, bool) or v is None or v == "" or v == "N/A":
        return None
    try:
        val = float(str(v).strip())
        return val if math.isfinite(val) else None
    except (TypeError, ValueError):
        return None


def safe_fps(rate_str: Any) -> float | None:
    if not rate_str or str(rate_str).strip() in ("0/0", "0/1", "N/A"):
        return None
    try:
        frac = Fraction(str(rate_str).strip())
        if frac <= 0:
            return None
        return float(frac)
    except (ValueError, ZeroDivisionError):
        return None


def _sanitize_id(sid: Any) -> str:
    cleaned = re.sub(r"[^A-Za-z0-9_-]+", "_", str(sid or "seg")).strip("_")
    return cleaned or "seg"


def probe(master: Path) -> tuple[dict[str, Any] | None, str]:
    r = jalan(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "stream=codec_type,codec_name,pix_fmt,width,height,avg_frame_rate,"
            "sample_rate,channels,nb_frames,nb_read_frames,duration",
            "-show_entries",
            "format=duration",
            "-of",
            "json",
            str(master),
        ]
    )
    if r.returncode != 0:
        return None, r.stderr.strip()[:300]
    try:
        return json.loads(r.stdout), ""
    except json.JSONDecodeError as e:
        return None, f"output ffprobe bukan JSON valid: {e}"


def count_video_frames(master: Path) -> int | None:
    """Hitung frame video presisi tanpa men-decode stream audio."""
    r = jalan(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-count_frames",
            "-show_entries",
            "stream=nb_read_frames",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(master),
        ]
    )
    if r.returncode != 0:
        return None
    return safe_int(r.stdout.strip().splitlines()[0] if r.stdout.strip() else None)


def sampel_audio(master: Path, channels: int) -> int | None:
    """Jumlah sampel per kanal secara streaming PCM s16le (RAM konstan O(1))."""
    if not channels or channels <= 0:
        return None
    proc = subprocess.Popen(
        [
            "ffmpeg",
            "-v",
            "error",
            "-i",
            str(master),
            "-map",
            "0:a:0",
            "-f",
            "s16le",
            "-",
        ],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    total_bytes = 0
    assert proc.stdout is not None
    while True:
        chunk = proc.stdout.read(65536)
        if not chunk:
            break
        total_bytes += len(chunk)
    proc.stdout.close()
    rc = proc.wait()
    if proc.stderr is not None:
        proc.stderr.close()
    if rc != 0:
        return None
    return total_bytes // (2 * channels)


def peak_rms(master: Path) -> tuple[float | None, float | None]:
    r = jalan(
        [
            "ffmpeg",
            "-i",
            str(master),
            "-map",
            "0:a:0",
            "-af",
            "volumedetect",
            "-f",
            "null",
            "-",
        ]
    )
    teks = r.stderr or ""
    peak_m = re.search(r"max_volume:\s*(-inf|-?[\d.]+)\s*dB", teks, re.I)
    rms_m = re.search(r"mean_volume:\s*(-inf|-?[\d.]+)\s*dB", teks, re.I)

    def _parse_db(m: re.Match[str] | None) -> float | None:
        if not m:
            return None
        tok = m.group(1).lower()
        return float("-inf") if tok == "-inf" else float(tok)

    return _parse_db(peak_m), _parse_db(rms_m)


def check_freeze(master: Path) -> tuple[bool, list[str]]:
    r = jalan(
        [
            "ffmpeg",
            "-i",
            str(master),
            "-vf",
            "freezedetect=n=-60dB:d=1.5",
            "-f",
            "null",
            "-",
        ]
    )
    if r.returncode != 0:
        return False, []
    spans = re.findall(r"freeze_duration:\s*([\d.]+)", r.stderr or "")
    return True, spans


def check_lufs(master: Path) -> float | None:
    r = jalan(
        [
            "ffmpeg",
            "-i",
            str(master),
            "-map",
            "0:a:0",
            "-af",
            "ebur128=framelog=quiet",
            "-f",
            "null",
            "-",
        ]
    )
    if r.returncode != 0:
        return None
    matches = re.findall(r"\bI:\s*(-?[\d.]+)\s*LUFS", r.stderr or "")
    if not matches:
        return None
    return safe_float(matches[-1])


def _extract_frame(master: Path, timestamp_s: float, target: Path) -> bool:
    r = jalan(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-ss",
            f"{max(0.0, timestamp_s):.4f}",
            "-i",
            str(master),
            "-frames:v",
            "1",
            "-q:v",
            "2",
            str(target),
        ]
    )
    return r.returncode == 0 and target.exists() and target.stat().st_size > 0


def _fmt_db(v: float) -> str:
    return "-inf dB" if math.isinf(v) and v < 0 else f"{v:.1f} dB"


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Gerbang angka QC pasca-render melawan brief.json."
    )
    ap.add_argument("master")
    ap.add_argument("brief")
    ap.add_argument(
        "--out-dir",
        default="qc-keyframes",
        help="folder keyframe segmen & strip transisi (bawaan qc-keyframes)",
    )
    tr_group = ap.add_mutually_exclusive_group()
    tr_group.add_argument(
        "--transition-strips",
        dest="transition_strips",
        action="store_true",
        default=None,
        help="paksa ekstraksi strip frame-demi-frame jendela transisi",
    )
    tr_group.add_argument(
        "--no-transition-strips",
        dest="transition_strips",
        action="store_false",
        help="lewati ekstraksi strip frame-demi-frame jendela transisi",
    )
    ap.add_argument(
        "--check-freeze",
        action="store_true",
        help="jalankan freezedetect (-60dB, >=1.5s)",
    )
    ap.add_argument(
        "--check-lufs",
        action="store_true",
        help="ukur loudness terintegrasi EBU R128 (LUFS)",
    )
    ap.add_argument(
        "--allow-no-audio",
        action="store_true",
        help="izinkan master tanpa stream audio (pilot tahap 1 tanpa VO)",
    )
    ap.add_argument(
        "--strict",
        action="store_true",
        help="perlakukan TIDAK BISA DIPERIKSA sebagai gagal (exit 1)",
    )
    ap.add_argument("--json", action="store_true", help="keluaran JSON")
    args = ap.parse_args()

    master = Path(args.master)
    try:
        brief = json.loads(Path(args.brief).read_text(encoding="utf-8"))
        if not isinstance(brief, dict):
            raise ValueError(f"root brief bukan objek JSON ({type(brief).__name__})")
        spec = brief.get("spec")
        if not isinstance(spec, dict):
            raise ValueError("kunci spec tidak ada atau bukan objek")
    except Exception as e:  # noqa: BLE001
        print(f"TIDAK BISA DIPERIKSA MASUKAN: brief tidak terbaca: {e}")
        return 2

    if not master.is_file():
        print(f"TIDAK BISA DIPERIKSA MASUKAN: master tidak ada: {master}")
        return 2

    for biner in ("ffprobe", "ffmpeg"):
        if not shutil.which(biner):
            print(f"TIDAK BISA DIPERIKSA MASUKAN: {biner} tidak terpasang")
            return 2

    data, err = probe(master)
    if data is None:
        print(f"TIDAK BISA DIPERIKSA MASUKAN: ffprobe gagal: {err}")
        return 2

    rep = _common.Report()
    streams = data.get("streams") if isinstance(data.get("streams"), list) else []
    video = next((s for s in streams if isinstance(s, dict) and s.get("codec_type") == "video"), None)
    audio = next((s for s in streams if isinstance(s, dict) and s.get("codec_type") == "audio"), None)
    ver = brief.get("verification") if isinstance(brief.get("verification"), dict) else {}

    spec_w = safe_int(spec.get("width"))
    spec_h = safe_int(spec.get("height"))
    spec_fps = safe_float(spec.get("fps"))
    spec_frames = safe_int(spec.get("frames"))
    spec_dur = safe_float(spec.get("duration_s"))
    spec_sr = safe_int(spec.get("audio_sample_rate"))
    spec_samples = safe_int(spec.get("audio_samples"))
    spec_codec = str(spec.get("codec") or "h264").strip().lower()

    if video is None:
        rep.gagal("QC-VIDEO", "tidak ada stream video")
    else:
        vw, vh = safe_int(video.get("width")), safe_int(video.get("height"))
        if spec_w is None or spec_h is None:
            rep.takbisa("QC-RESOLUSI", "width/height tidak valid di brief")
        elif (vw, vh) == (spec_w, spec_h):
            rep.lulus("QC-RESOLUSI", f"{vw}x{vh} sesuai brief")
        else:
            rep.gagal("QC-RESOLUSI", f"{vw}x{vh} bukan {spec_w}x{spec_h}")

        vcodec = str(video.get("codec_name") or "").strip().lower()
        pix_fmt = str(video.get("pix_fmt") or "").strip().lower()
        if not vcodec or not pix_fmt:
            rep.takbisa("QC-CODEC", f"codec/pix_fmt tidak terbaca ({vcodec!r}/{pix_fmt!r})")
        elif vcodec == spec_codec and pix_fmt == "yuv420p":
            rep.lulus("QC-CODEC", f"codec={vcodec} pix_fmt={pix_fmt}")
        else:
            rep.gagal(
                "QC-CODEC",
                f"codec={vcodec} pix_fmt={pix_fmt} (wajib {spec_codec}/yuv420p)",
            )

        fps_nyata = safe_fps(video.get("avg_frame_rate"))
        if fps_nyata is None or spec_fps is None:
            rep.takbisa("QC-FPS", f"fps tidak terbaca ({video.get('avg_frame_rate')!r}/{spec_fps!r})")
        elif abs(fps_nyata - spec_fps) < 0.01:
            rep.lulus("QC-FPS", f"{fps_nyata:g} fps sesuai brief")
        else:
            rep.gagal("QC-FPS", f"{fps_nyata:g} fps bukan {spec_fps:g}")

        frame = safe_int(video.get("nb_read_frames"))
        if frame is None:
            frame = count_video_frames(master)
        if frame is None:
            frame = safe_int(video.get("nb_frames"))
        if spec_frames is None:
            rep.takbisa("QC-FRAME", "frames tidak valid di brief")
        elif frame is None:
            rep.takbisa("QC-FRAME", "jumlah frame video tidak terbaca")
        elif frame == spec_frames:
            rep.lulus("QC-FRAME", f"tepat {frame} frame")
        else:
            rep.gagal("QC-FRAME", f"{frame} frame, brief menuntut tepat {spec_frames}")

        durasi = safe_float((data.get("format") or {}).get("duration"))
        if durasi is None:
            durasi = safe_float(video.get("duration"))
        if durasi is None or spec_dur is None:
            rep.takbisa("QC-DURASI", f"durasi tidak terbaca ({durasi!r}/{spec_dur!r})")
        else:
            toleransi = (1.0 / spec_fps) if (spec_fps and spec_fps > 0) else 0.05
            if abs(durasi - spec_dur) <= toleransi:
                rep.lulus("QC-DURASI", f"{durasi:.3f} dtk, target {spec_dur:g} dtk")
            else:
                rep.gagal("QC-DURASI", f"{durasi:.3f} dtk, target {spec_dur:g} dtk")

    if audio is None:
        if args.allow_no_audio:
            rep.lulus("QC-AUDIO", "tanpa stream audio (diizinkan --allow-no-audio)")
        else:
            rep.gagal("QC-AUDIO", "tidak ada stream audio, brief menuntut audio")
    else:
        sr = safe_int(audio.get("sample_rate"))
        if spec_sr is None:
            rep.takbisa("QC-SAMPLE-RATE", "audio_sample_rate tidak valid di brief")
        elif sr == spec_sr:
            rep.lulus("QC-SAMPLE-RATE", f"{sr} Hz sesuai brief")
        else:
            rep.gagal("QC-SAMPLE-RATE", f"{sr} Hz bukan {spec_sr}")

        channels = safe_int(audio.get("channels")) or 0
        n = sampel_audio(master, channels)
        tol = safe_int(ver.get("toleransi_sampel"))
        if tol is None:
            tol = 2048
        if spec_samples is None:
            rep.takbisa("QC-SAMPEL", "audio_samples tidak valid di brief")
        elif n is None:
            rep.takbisa("QC-SAMPEL", "decode audio gagal")
        elif abs(n - spec_samples) <= tol:
            rep.lulus(
                "QC-SAMPEL",
                f"{n} sampel per kanal, target {spec_samples} (toleransi {tol})",
            )
        else:
            rep.gagal(
                "QC-SAMPEL",
                f"{n} sampel per kanal, target tepat {spec_samples} (toleransi {tol})",
            )

        peak, rms = peak_rms(master)
        peak_maks = safe_float(ver.get("peak_max_db"))
        if peak_maks is None:
            peak_maks = -1.0
        if peak is None:
            rep.takbisa("QC-PEAK", "volumedetect tidak memberi max_volume")
        elif peak <= peak_maks:
            rep.lulus("QC-PEAK", f"peak {_fmt_db(peak)}, batas {peak_maks} dB")
        else:
            rep.gagal("QC-PEAK", f"peak {_fmt_db(peak)} melewati batas {peak_maks} dB")

        rms_min = safe_float(ver.get("rms_min_db"))
        if rms_min is None:
            rms_min = -40.0
        rms_maks = safe_float(ver.get("rms_max_db"))
        if rms_maks is None:
            rms_maks = -10.0
        if rms is None:
            rep.takbisa("QC-RMS", "volumedetect tidak memberi mean_volume")
        elif rms_min <= rms <= rms_maks:
            rep.lulus("QC-RMS", f"RMS {_fmt_db(rms)} di antara {rms_min} dan {rms_maks} dB")
        else:
            rep.gagal("QC-RMS", f"RMS {_fmt_db(rms)} di luar {rms_min}..{rms_maks} dB")

        if args.check_lufs:
            lufs = check_lufs(master)
            if lufs is None:
                rep.takbisa("QC-LUFS", "ebur128 tidak memberi nilai I LUFS")
            else:
                rep.lulus("QC-LUFS", f"loudness terintegrasi {lufs:.1f} LUFS")

    if args.check_freeze:
        ok_f, spans = check_freeze(master)
        if not ok_f:
            rep.takbisa("QC-FREEZE", "freezedetect gagal dijalankan")
        elif spans:
            rep.gagal("QC-FREEZE", f"terdeteksi {len(spans)} segmen beku (durasi: {spans}s)")
        else:
            rep.lulus("QC-FREEZE", "tidak ada segmen beku >= 1.5s")

    out = Path(args.out_dir)
    segs_raw = brief.get("segments")
    segs = [s for s in segs_raw if isinstance(s, dict)] if isinstance(segs_raw, list) else []
    if not segs:
        rep.takbisa("QC-KEYFRAME", "brief tanpa segments valid")
    else:
        out.mkdir(parents=True, exist_ok=True)
        dibuat: list[str] = []
        gagal_kf: list[str] = []
        for s in segs:
            st, en = safe_float(s.get("start_s")), safe_float(s.get("end_s"))
            sid = _sanitize_id(s.get("id", "seg"))
            if st is None or en is None or en <= st:
                gagal_kf.append(sid)
                continue
            tengah = (st + en) / 2.0
            berkas = out / f"keyframe-{sid}-{tengah:g}s.jpg"
            if _extract_frame(master, tengah, berkas):
                dibuat.append(berkas.name)
            else:
                gagal_kf.append(sid)
        if gagal_kf:
            rep.gagal("QC-KEYFRAME", f"gagal ekstrak segmen {gagal_kf}")
        else:
            rep.lulus("QC-KEYFRAME", f"{len(dibuat)} keyframe di {out}/: {', '.join(dibuat)}")

    # Strip frame-demi-frame jendela transisi (gerbang pilot 1 Jan 2027)
    daftar_tr_raw = brief.get("daftar_transisi")
    daftar_tr = (
        [t for t in daftar_tr_raw if isinstance(t, dict)]
        if isinstance(daftar_tr_raw, list)
        else []
    )
    do_strips = (
        args.transition_strips
        if args.transition_strips is not None
        else bool(daftar_tr)
    )
    if do_strips:
        if not daftar_tr:
            rep.takbisa("QC-TRANSISI-STRIP", "daftar_transisi kosong/tidak ada di brief")
        else:
            seg_map = {str(s.get("id")): s for s in segs if s.get("id") is not None}
            fps_val = spec_fps if (spec_fps and spec_fps > 0) else 30.0
            max_t = (
                max(0.0, spec_dur - (1.0 / fps_val))
                if (spec_dur and spec_dur > 0)
                else None
            )
            total_frames_saved = 0
            bad_tr: list[str] = []
            for tr in daftar_tr:
                dari = str(tr.get("dari") or "")
                ke = str(tr.get("ke") or "")
                seg_dari = seg_map.get(dari)
                end_s = safe_float(seg_dari.get("end_s")) if seg_dari else None
                if end_s is None:
                    bad_tr.append(f"{dari}->{ke} (batas segmen tidak ditemukan)")
                    continue
                dur_f = safe_int(tr.get("duration_frames"))
                if dur_f is None or dur_f <= 0:
                    dur_f = 10
                n_extract = max(2, min(dur_f, MAX_TRANSITION_STRIP_FRAMES))
                half_s = (dur_f / fps_val) / 2.0
                t_start = max(0.0, end_s - half_s)
                t_end = end_s + half_s
                if max_t is not None:
                    t_end = min(t_end, max_t)
                if t_end < t_start:
                    t_end = t_start
                tr_dir = out / "transitions" / f"{_sanitize_id(dari)}_ke_{_sanitize_id(ke)}"
                tr_dir.mkdir(parents=True, exist_ok=True)
                ok_count = 0
                for idx in range(n_extract):
                    frac = idx / (n_extract - 1) if n_extract > 1 else 0.0
                    ts = t_start + (t_end - t_start) * frac
                    f_out = tr_dir / f"frame_{idx + 1:02d}.jpg"
                    if _extract_frame(master, ts, f_out):
                        ok_count += 1
                if ok_count == n_extract:
                    total_frames_saved += ok_count
                else:
                    bad_tr.append(f"{dari}->{ke} ({ok_count}/{n_extract} frame)")
            if bad_tr:
                rep.gagal("QC-TRANSISI-STRIP", f"gagal ekstrak strip transisi: {bad_tr}")
            else:
                rep.lulus(
                    "QC-TRANSISI-STRIP",
                    f"{len(daftar_tr)} transisi, {total_frames_saved} frame di {out}/transitions/",
                )

    if args.json:
        payload = rep.to_dict(strict=args.strict)
        payload["master"] = str(master)
        payload["file_size_bytes"] = master.stat().st_size
        payload["sha256"] = _common.sha256_file(master)
        print(json.dumps(payload, indent=2, ensure_ascii=False))
    else:
        for line in rep.format_lines("pemeriksaan angka"):
            print(line)
    return rep.exit_code(strict=args.strict)


if __name__ == "__main__":
    raise SystemExit(main())

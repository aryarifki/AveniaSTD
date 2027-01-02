#!/usr/bin/env python3
"""AveniaSTD — generate VO dengan Gemini 3.8 TTS (Interactions API).

Model wajib: gemini-3.8-flash-tts tanpa fallback diam-diam.
Arahan gaya dikirim melalui annotations speech_metadata.style (bukan
ditempel ke dalam transkrip teks) agar tidak ikut terbaca lantang.
Keluaran: WAV mono 16-bit (bila respons API sudah berupa WAV/RIFF maka
tidak dibungkus ulang untuk menghindari double RIFF header).

API key (TIDAK PERNAH dicetak atau ditulis ke berkas mana pun):
  1. env GEMINI_API_KEY
  2. env GOOGLE_API_KEY
  3. diekstrak programatis dari ~/telegram_bot.py (mengabaikan komentar #).

Contoh:
  python3 tools/vo-gemini.py teks-ucap.txt --voice Orus --no-fallback --out vo.wav
  python3 tools/vo-gemini.py teks-ucap.txt --style-file arahan.txt --json --status-out vo-status.json
  python3 tools/vo-gemini.py teks-ucap.txt --dry-run --json

Kode keluar: 0 berhasil, 1 gagal API/runtime, 2 masukan tidak valid/tidak terbaca.
"""
from __future__ import annotations

import argparse
import base64
import io
import json
import math
import os
import re
import statistics
import struct
import sys
import urllib.error
import urllib.request
import wave
from pathlib import Path
from typing import Any

_TOOLS_DIR = str(Path(__file__).resolve().parent)
if _TOOLS_DIR not in sys.path:
    sys.path.insert(0, _TOOLS_DIR)
import _common

DEFAULT_STYLE = (
    "Bacakan sebagai narator edukasi keuangan berbahasa Indonesia untuk "
    "penonton muda. Nada tegas, tenang, dan percaya diri, seperti mentor yang "
    "sedang membongkar kesalahan berpikir. Tempo sedang, artikulasi jelas, "
    "beri jeda singkat di setiap akhir kalimat."
)
MANDATORY_MODEL = "gemini-3.8-flash-tts"
SAMPLE_RATE = 24000
INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
API_REVISION = "2026-05-20"
KPM_MIN = 125.0
KPM_MAX = 140.0
KPM_SLOW_WARN = 95.0


def get_api_key() -> str:
    for env_name in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        key = os.environ.get(env_name, "").strip()
        if key:
            return key
    bot = Path.home() / "telegram_bot.py"
    if bot.is_file():
        try:
            content = bot.read_text(encoding="utf-8")
        except OSError:
            content = ""
        m = re.search(
            r"^\s*GEMINI_API_KEY\s*=\s*[\"']([^\"']+)[\"']",
            content,
            flags=re.M,
        )
        if m:
            return m.group(1).strip()
    raise RuntimeError(
        "GEMINI_API_KEY/GOOGLE_API_KEY tidak ditemukan (env kosong dan "
        "~/telegram_bot.py tidak terbaca)."
    )


def _strip_markdown_line(line: str) -> str:
    s = line.strip()
    if not s:
        return ""
    if s.startswith("#"):
        return ""
    # Abaikan baris tabel markdown (| a | b |) dan separator (|---|---|)
    if s.startswith("|") and s.endswith("|"):
        return ""
    if re.fullmatch(r"[\|\-:\s]+", s) and "-" in s and "|" in s:
        return ""
    # Hapus blockquote dan marker bullet/daftar bernomor di awal baris
    s = re.sub(r"^(?:>\s*)+", "", s)
    s = re.sub(r"^(?:[-*+]|\d+[.)])\s+", "", s)
    # Hapus penekanan markdown inline tanpa merusak isi teks
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    s = re.sub(r"__(.+?)__", r"\1", s)
    s = re.sub(r"(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)", r"\1", s)
    s = re.sub(r"`([^`]+)`", r"\1", s)
    return s.strip()


def read_script(path: Path) -> str:
    if not path.is_file():
        raise FileNotFoundError(f"berkas naskah tidak ditemukan: {path}")
    raw = path.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    # Buang YAML frontmatter bila ada
    raw = re.sub(r"\A---\n.*?\n---\n?", "", raw, flags=re.S)
    if path.suffix.lower() == ".md":
        m = re.search(
            r"^##\s*Teks\s+narasi\s*$(.*?)(?=^##\s|\Z)",
            raw,
            flags=re.M | re.S | re.I,
        )
        if m:
            raw = m.group(1)
        else:
            raw = "\n".join(_strip_markdown_line(line) for line in raw.splitlines())
    paragraphs: list[str] = []
    for block in re.split(r"\n{2,}", raw):
        cleaned = re.sub(r"\s+", " ", block).strip()
        if cleaned:
            paragraphs.append(cleaned)
    text = "\n\n".join(paragraphs)
    if not text:
        raise ValueError(f"naskah kosong setelah dibaca dari {path}")
    return text


def check_qris_spelling(text: str) -> list[str]:
    """Kembalikan kecocokan istilah QRIS yang belum dieja 'kris'."""
    return re.findall(r"\bQRIS\b", text, flags=re.I)


def build_request_body(
    model: str,
    voice: str,
    transcript: str,
    style: str = "",
) -> dict[str, Any]:
    """Susun payload Interactions API untuk gemini-3.8-flash-tts."""
    content_item: dict[str, Any] = {"type": "text", "text": transcript}
    style_clean = style.strip()
    if style_clean:
        content_item["annotations"] = [
            {"type": "speech_metadata", "style": style_clean}
        ]
    return {
        "model": model,
        "input": [{"type": "user_input", "content": [content_item]}],
        "response_format": {"type": "audio", "mime_type": "audio/wav"},
        "generation_config": {"speech_config": [{"voice": voice}]},
    }


def extract_audio_from_response(data: dict[str, Any]) -> tuple[bytes, str]:
    """Ekstrak blok audio terakhir dari model_output pada respons Interactions."""
    if not isinstance(data, dict):
        raise RuntimeError("respons API bukan objek JSON")
    if data.get("status") == "failed" or data.get("error"):
        err = data.get("error") or {}
        if isinstance(err, dict):
            detail = f"{err.get('code', '')} {err.get('message', err)}".strip()
        else:
            detail = str(err)
        raise RuntimeError(f"status=failed: {detail}")

    audio_item: dict[str, Any] | None = None
    text_notes: list[str] = []
    for step in data.get("steps") or []:
        if not isinstance(step, dict) or step.get("type") != "model_output":
            continue
        for item in step.get("content") or []:
            if not isinstance(item, dict):
                continue
            if item.get("type") == "audio" and item.get("data"):
                audio_item = item
            elif item.get("type") == "text" and item.get("text"):
                text_notes.append(str(item["text"]))

    if audio_item is None:
        status = data.get("status", "unknown")
        hint = " ".join(text_notes).strip()[:200]
        extra = f" ({hint})" if hint else ""
        raise RuntimeError(f"respons tanpa blok audio (status={status}){extra}")

    raw = base64.b64decode(audio_item["data"])
    mime_type = str(audio_item.get("mime_type") or "")
    return raw, mime_type


def parse_http_error(code: int, body_bytes: bytes) -> str:
    text = body_bytes.decode("utf-8", errors="replace").strip()
    try:
        payload = json.loads(text)
    except json.JSONDecodeError:
        return f"http {code}: {text[:400]}"
    err = payload.get("error") if isinstance(payload, dict) else None
    if isinstance(err, dict):
        status = err.get("status") or ""
        message = err.get("message") or ""
        parts = [p for p in (status, message) if p]
        if parts:
            return f"http {code} ({' - '.join(parts)})"
    return f"http {code}: {text[:400]}"


def call_tts(model: str, voice: str, text: str, style: str, key: str) -> tuple[bytes, str]:
    body = build_request_body(model, voice, text, style)
    req = urllib.request.Request(
        INTERACTIONS_URL,
        data=json.dumps(body).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": key,
            "Api-Revision": API_REVISION,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=180) as r:
        data = json.load(r)
    return extract_audio_from_response(data)


def wav_wrap_bytes(pcm: bytes, rate: int = SAMPLE_RATE, channels: int = 1, sampwidth: int = 2) -> bytes:
    """Bungkus raw PCM signed little-endian menjadi WAV RIFF (lewati bila sudah RIFF)."""
    if pcm[:4] == b"RIFF":
        return pcm
    byte_rate = rate * channels * sampwidth
    block_align = channels * sampwidth
    bits = sampwidth * 8
    hdr = (
        b"RIFF"
        + struct.pack("<I", 36 + len(pcm))
        + b"WAVEfmt "
        + struct.pack("<IHHIIHH", 16, 1, channels, rate, byte_rate, block_align, bits)
        + b"data"
        + struct.pack("<I", len(pcm))
    )
    return hdr + pcm


def wav_wrap(pcm: bytes, path: Path, rate: int = SAMPLE_RATE) -> None:
    """Tulis WAV secara atomik; lewati pembungkusan header bila sudah berformat RIFF."""
    _common.atomic_write_bytes(path, wav_wrap_bytes(pcm, rate=rate))


def _parse_rate_from_mime(mime_type: str, default_rate: int = SAMPLE_RATE) -> int:
    m = re.search(r"rate\s*=\s*(\d+)", mime_type, flags=re.I)
    if m:
        rate = int(m.group(1))
        if rate > 0:
            return rate
    return default_rate


def save_audio_wav(
    raw: bytes,
    mime_type: str,
    out_path: Path,
    default_rate: int = SAMPLE_RATE,
) -> dict[str, Any]:
    """Simpan audio WAV secara atomik tanpa double RIFF header."""
    is_wav = raw[:4] == b"RIFF" or "wav" in mime_type.lower()
    if is_wav:
        if raw[:4] != b"RIFF":
            raise ValueError("mime_type audio/wav tetapi header RIFF tidak ditemukan")
        wav_bytes = raw
    else:
        rate = _parse_rate_from_mime(mime_type, default_rate)
        wav_bytes = wav_wrap_bytes(raw, rate=rate)

    with wave.open(io.BytesIO(wav_bytes), "rb") as wf:
        sample_rate = wf.getframerate()
        channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        n_frames = wf.getnframes()
        pcm_bytes = wf.readframes(n_frames)

    _common.atomic_write_bytes(out_path, wav_bytes)
    duration_s = (n_frames / sample_rate) if sample_rate else 0.0
    return {
        "sample_rate": sample_rate,
        "channels": channels,
        "sampwidth": sampwidth,
        "n_frames": n_frames,
        "duration_s": duration_s,
        "sha256": _common.sha256_file(out_path),
        "pcm_bytes": pcm_bytes,
    }


def analyze_pcm(
    pcm: bytes,
    sample_rate: int,
    channels: int = 1,
    sampwidth: int = 2,
    threshold_db: float = -40.0,
    window_ms: int = 20,
    min_pause_s: float = 0.25,
) -> dict[str, Any]:
    """Deteksi jeda senyap internal antar kalimat dari PCM linear (pure Python)."""
    if not pcm or sample_rate <= 0 or channels <= 0 or sampwidth != 2:
        return {
            "pause_gaps_s": [],
            "pause_min_s": None,
            "pause_max_s": None,
            "pause_median_s": None,
        }
    frame_size = channels * sampwidth
    total_frames = len(pcm) // frame_size
    win_frames = max(1, int(sample_rate * window_ms / 1000))
    threshold_lin = 32768.0 * (10.0 ** (threshold_db / 20.0))

    active: list[bool] = []
    for start_frame in range(0, total_frames, win_frames):
        end_frame = min(total_frames, start_frame + win_frames)
        chunk = pcm[start_frame * frame_size : end_frame * frame_size]
        n_samples = len(chunk) // 2
        if n_samples == 0:
            continue
        samples = struct.unpack(f"<{n_samples}h", chunk[: n_samples * 2])
        rms = math.sqrt(sum(s * s for s in samples) / n_samples)
        active.append(rms >= threshold_lin)

    if not any(active):
        return {
            "pause_gaps_s": [],
            "pause_min_s": None,
            "pause_max_s": None,
            "pause_median_s": None,
        }

    first_voice = active.index(True)
    last_voice = len(active) - 1 - active[::-1].index(True)
    gaps: list[float] = []
    silent_run = 0
    win_s = win_frames / sample_rate
    for is_voiced in active[first_voice : last_voice + 1]:
        if not is_voiced:
            silent_run += 1
        else:
            if silent_run:
                dur = silent_run * win_s
                if dur >= min_pause_s:
                    gaps.append(round(dur, 3))
                silent_run = 0

    return {
        "pause_gaps_s": gaps,
        "pause_min_s": min(gaps) if gaps else None,
        "pause_max_s": max(gaps) if gaps else None,
        "pause_median_s": round(float(statistics.median(gaps)), 3) if gaps else None,
    }


def count_words(text: str) -> int:
    return len(re.findall(r"\b[\w'-]+\b", text))


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Generate VO WAV dengan Gemini 3.8 TTS (Interactions API)."
    )
    ap.add_argument("script", type=Path, help="berkas teks ucap (.txt atau .md)")
    ap.add_argument(
        "--voice",
        default="Orus",
        help="suara preset Gemini (default: Orus, jaritangan)",
    )
    ap.add_argument(
        "--style",
        default=DEFAULT_STYLE,
        help="catatan pengarahan gaya (dikirim lewat speech_metadata.style)",
    )
    ap.add_argument(
        "--style-file",
        type=Path,
        default=None,
        help="berkas terpisah berisi catatan pengarahan gaya (menimpa --style)",
    )
    ap.add_argument(
        "--model",
        default=MANDATORY_MODEL,
        help=f"model TTS wajib (default: {MANDATORY_MODEL})",
    )
    ap.add_argument(
        "--lang",
        default="id-ID",
        help="kode bahasa metadata (default: id-ID; Gemini 3.8 TTS deteksi otomatis)",
    )
    ap.add_argument("--out", type=Path, default=Path("vo.wav"), help="berkas WAV keluaran")
    ap.add_argument(
        "--no-fallback",
        action="store_true",
        help="dipertahankan untuk kompatibilitas (fallback sudah dimatikan permanen)",
    )
    ap.add_argument(
        "--allow-qris",
        action="store_true",
        help="izinkan kata 'QRIS' mentah (bawaan menolak agar dieja 'kris')",
    )
    ap.add_argument(
        "--dry-run",
        action="store_true",
        help="validasi naskah dan cetak ringkasan payload tanpa memanggil API",
    )
    ap.add_argument(
        "--json",
        action="store_true",
        help="cetak keluaran JSON (siap tempel ke VO-STATUS / manifest.json)",
    )
    ap.add_argument(
        "--status-out",
        type=Path,
        default=None,
        help="tulis status JSON secara atomik ke berkas ini",
    )
    args = ap.parse_args()

    if args.model != MANDATORY_MODEL:
        msg = (
            f"ERROR: model {args.model} ditolak. Model wajib adalah "
            f"{MANDATORY_MODEL}; dilarang diam-diam ganti model. "
            "Laporkan dan minta vonis Adryan."
        )
        print(msg, file=sys.stderr)
        return 2

    try:
        transcript = read_script(args.script)
    except Exception as e:  # noqa: BLE001
        print(f"ERROR: {e}", file=sys.stderr)
        return 2

    if args.style_file is not None:
        if not args.style_file.is_file():
            print(f"ERROR: berkas style tidak ditemukan: {args.style_file}", file=sys.stderr)
            return 2
        try:
            style = args.style_file.read_text(encoding="utf-8").strip()
        except Exception as e:  # noqa: BLE001
            print(f"ERROR: gagal membaca --style-file: {e}", file=sys.stderr)
            return 2
    else:
        style = args.style.strip()

    qris_hits = check_qris_spelling(transcript)
    if qris_hits and not args.allow_qris:
        print(
            "ERROR: ditemukan 'QRIS' di naskah VO. Sesuai docs/ATURAN-TERKUNCI.md, "
            "eja sebagai 'kris' pada teks ucap TTS/VO (atau gunakan --allow-qris).",
            file=sys.stderr,
        )
        return 2

    n_words = count_words(transcript)
    payload = build_request_body(MANDATORY_MODEL, args.voice, transcript, style)

    if args.dry_run:
        info: dict[str, Any] = {
            "mode": "dry-run",
            "model": MANDATORY_MODEL,
            "voice": args.voice,
            "lang": args.lang,
            "words": n_words,
            "style_chars": len(style),
            "endpoint": INTERACTIONS_URL,
            "payload": payload,
            "status": "DRY_RUN_OK",
        }
        if args.status_out is not None:
            _common.atomic_write_json(args.status_out, info)
        if args.json:
            print(json.dumps(info, indent=2, ensure_ascii=False))
        else:
            print(
                f"DRY-RUN OK model={MANDATORY_MODEL} voice={args.voice} "
                f"lang={args.lang} words={n_words} style_chars={len(style)}"
            )
        return 0

    try:
        key = get_api_key()
    except Exception as e:  # noqa: BLE001
        print(f"ERROR: {e}", file=sys.stderr)
        return 2

    try:
        raw_audio, mime_type = call_tts(MANDATORY_MODEL, args.voice, transcript, style, key)
    except urllib.error.HTTPError as e:
        err = parse_http_error(e.code, e.read())
        print(
            f"GAGAL model={MANDATORY_MODEL} {err} — take GAGAL, tanpa fallback. "
            "Laporkan ke Adryan dan minta vonisnya.",
            file=sys.stderr,
        )
        return 1
    except Exception as e:  # noqa: BLE001
        err = f"{type(e).__name__}: {str(e)[:240]}"
        print(
            f"GAGAL model={MANDATORY_MODEL} {err} — take GAGAL, tanpa fallback. "
            "Laporkan ke Adryan dan minta vonisnya.",
            file=sys.stderr,
        )
        return 1

    try:
        saved = save_audio_wav(raw_audio, mime_type, args.out)
    except Exception as e:  # noqa: BLE001
        print(
            f"GAGAL model={MANDATORY_MODEL} gagal menyimpan WAV: {e} — take GAGAL, "
            "tanpa fallback.",
            file=sys.stderr,
        )
        return 1

    secs = saved["duration_s"]
    kpm = round((n_words / (secs / 60.0)), 1) if secs > 0 else 0.0
    kpm_in_range = KPM_MIN <= kpm <= KPM_MAX
    pause_info = analyze_pcm(
        saved["pcm_bytes"],
        saved["sample_rate"],
        saved["channels"],
        saved["sampwidth"],
    )

    warnings: list[str] = []
    if n_words >= 10 and kpm < KPM_SLOW_WARN:
        warnings.append(
            f"kecepatan {kpm} kpm jauh di bawah wajar — kemungkinan teks gaya ikut terbaca "
            "atau jeda berlebihan; periksa dengan ASR dan laporkan ke Adryan "
            "(dilarang time-stretch atau ganti model)."
        )
    elif secs > 0 and not kpm_in_range:
        warnings.append(
            f"kecepatan {kpm} kpm di luar rentang target {KPM_MIN:g}-{KPM_MAX:g} kpm "
            "(dilaporkan apa adanya, dilarang time-stretch)."
        )

    status = "PERLU_AUDIT" if (n_words >= 10 and kpm < KPM_SLOW_WARN) else "LULUS_TEKNIS"
    result: dict[str, Any] = {
        "model": MANDATORY_MODEL,
        "voice": args.voice,
        "lang": args.lang,
        "file": str(args.out),
        "sha256": saved["sha256"],
        "mime_type": mime_type or "audio/wav",
        "sample_rate": saved["sample_rate"],
        "channels": saved["channels"],
        "duration_s": round(secs, 3),
        "words": n_words,
        "kpm": kpm,
        "kpm_in_range": kpm_in_range,
        "pause_gaps_s": pause_info["pause_gaps_s"],
        "pause_min_s": pause_info["pause_min_s"],
        "pause_max_s": pause_info["pause_max_s"],
        "pause_median_s": pause_info["pause_median_s"],
        "warnings": warnings,
        "status": status,
    }

    if args.status_out is not None:
        _common.atomic_write_json(args.status_out, result)

    if args.json:
        print(json.dumps(result, indent=2, ensure_ascii=False))
    else:
        print(
            f"OK voice={args.voice} model={MANDATORY_MODEL} seconds={secs:.1f} "
            f"words={n_words} kpm={kpm} sha256={saved['sha256'][:12]} file={args.out}"
        )
        if pause_info["pause_gaps_s"]:
            print(
                f"JEDA: count={len(pause_info['pause_gaps_s'])} "
                f"min={pause_info['pause_min_s']}s median={pause_info['pause_median_s']}s "
                f"max={pause_info['pause_max_s']}s (target 0.85-1.00s)"
            )
    for w in warnings:
        print(f"PERINGATAN: {w}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

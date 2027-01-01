#!/usr/bin/env python3
"""AveniaSTD — generate VO dengan Gemini TTS, jalur Jaritangan Studio.

Jalur yang sama dengan yang teruji di Jaritangan Studio: Gemini TTS
REST, model wajib gemini-3.8-flash-tts tanpa fallback diam-diam,
suara preset (jaritangan: Orus), keluaran WAV 24 kHz mono 16-bit.

API key (TIDAK PERNAH dicetak atau ditulis ke berkas mana pun):
  1. env GEMINI_API_KEY, atau
  2. diekstrak programatis dari ~/telegram_bot.py.

Contoh:
  python3 tools/vo-gemini.py teks-ucap.txt --voice Orus --out vo.wav
"""
import argparse
import base64
import json
import os
import re
import struct
import sys
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_STYLE = (
    "Bacakan sebagai narator edukasi keuangan berbahasa Indonesia untuk "
    "penonton muda. Nada tegas, tenang, dan percaya diri, seperti mentor yang "
    "sedang membongkar kesalahan berpikir. Tempo sedang, artikulasi jelas, "
    "beri jeda singkat di setiap akhir kalimat."
)
MANDATORY_MODEL = "gemini-3.8-flash-tts"
SAMPLE_RATE = 24000


def get_api_key() -> str:
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if key:
        return key
    bot = Path.home() / "telegram_bot.py"
    if bot.exists():
        m = re.search(r"GEMINI_API_KEY\s*=\s*[\"']([^\"']+)[\"']", bot.read_text())
        if m:
            return m.group(1)
    sys.exit("ERROR: GEMINI_API_KEY tidak ditemukan (env kosong dan "
             "~/telegram_bot.py tidak terbaca).")


def read_script(path: Path) -> str:
    raw = path.read_text(encoding="utf-8")
    if path.suffix.lower() == ".md":
        m = re.search(r"^##\s*Teks narasi\s*$(.*?)(?=^##\s|\Z)", raw,
                      flags=re.M | re.S)
        if m:
            raw = m.group(1)
        else:
            raw = "\n".join(l for l in raw.splitlines()
                            if not l.lstrip().startswith("#"))
    text = re.sub(r"\s+", " ", raw).strip()
    if not text:
        sys.exit(f"ERROR: naskah kosong setelah dibaca dari {path}")
    return text


def call_tts(model: str, voice: str, lang: str, text: str, key: str) -> bytes:
    url = (f"https://generativelanguage.googleapis.com/v1beta/models/"
           f"{model}:generateContent")
    body = {
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}},
                "languageCode": lang,
            },
        },
    }
    req = urllib.request.Request(
        url, data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": key})
    with urllib.request.urlopen(req, timeout=180) as r:
        data = json.load(r)
    part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
    return base64.b64decode(part["data"])


def wav_wrap(pcm: bytes, path: Path, rate: int = SAMPLE_RATE) -> None:
    hdr = (b"RIFF" + struct.pack("<I", 36 + len(pcm)) + b"WAVEfmt " +
           struct.pack("<IHHIIHH", 16, 1, 1, rate, rate * 2, 2, 16) +
           b"data" + struct.pack("<I", len(pcm)))
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(hdr + pcm)


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Generate VO WAV dengan Gemini TTS (jalur Jaritangan Studio).")
    ap.add_argument("script", type=Path, help="berkas teks ucap (.txt atau .md)")
    ap.add_argument("--voice", default="Orus",
                    help="suara preset Gemini (default: Orus, jaritangan)")
    ap.add_argument("--style", default=DEFAULT_STYLE,
                    help="prompt gaya pengarahan yang mendahului naskah")
    ap.add_argument("--model", default=MANDATORY_MODEL,
                    help=f"model TTS wajib (default: {MANDATORY_MODEL})")
    ap.add_argument("--lang", default="id-ID", help="kode bahasa (default: id-ID)")
    ap.add_argument("--out", type=Path, default=Path("vo.wav"),
                    help="berkas WAV keluaran")
    ap.add_argument("--no-fallback", action="store_true",
                    help="dipertahankan untuk kompatibilitas (fallback sudah dimatikan permanen)")
    args = ap.parse_args()

    if args.model != MANDATORY_MODEL:
        sys.exit(f"ERROR: model {args.model} ditolak. Model wajib adalah "
                 f"{MANDATORY_MODEL}; dilarang diam-diam ganti model. "
                 "Laporkan dan minta vonis Adryan.")

    script = read_script(args.script)
    n_words = len(script.split())
    # Prompt gaya dibungkus blok DIRECTOR'S NOTES: gaya yang hanya ditempel
    # di depan naskah terbukti pernah dibaca lantang oleh gemini-3.8-flash-tts.
    # Blok ini diikuti sebagai instruksi, tetapi tidak deterministik, karena
    # itu ada cek kewajaran durasi di akhir generate.
    if args.style.strip():
        script = (f"### DIRECTOR'S NOTES\n{args.style.strip()}\n\n"
                  f"### TRANSCRIPT\n{script}")
    key = get_api_key()
    model = MANDATORY_MODEL

    try:
        pcm = call_tts(model, args.voice, args.lang, script, key)
    except urllib.error.HTTPError as e:
        err = f"http {e.code}: {e.read()[:160].decode(errors='replace')}"
        print(f"GAGAL model={model} {err} — take GAGAL, tanpa fallback. "
              "Laporkan ke Adryan dan minta vonisnya.", file=sys.stderr)
        return 1
    except Exception as e:  # noqa: BLE001
        err = f"{type(e).__name__}: {str(e)[:120]}"
        print(f"GAGAL model={model} {err} — take GAGAL, tanpa fallback. "
              "Laporkan ke Adryan dan minta vonisnya.", file=sys.stderr)
        return 1

    wav_wrap(pcm, args.out)
    secs = len(pcm) / 2 / SAMPLE_RATE
    print(f"OK voice={args.voice} model={model} seconds={secs:.1f} "
          f"file={args.out}")
    # Cek kewajaran durasi: laju bicara TTS Indonesia ~2,0-2,8 kata/dtk.
    if args.style.strip() and secs > (n_words / 2.0) * 1.6 + 2:
        print("PERINGATAN: durasi jauh di atas perkiraan jumlah kata naskah. "
              "Kemungkinan teks gaya ikut terbaca — take GAGAL bila benar "
              "terbaca. Periksa dengan ASR, laporkan ke Adryan, dan minta "
              "vonisnya (dilarang diam-diam ganti model).",
              file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

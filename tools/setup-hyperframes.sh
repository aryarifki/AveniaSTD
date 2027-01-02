#!/usr/bin/env bash
# Setup HyperFrames terpin untuk AveniaSTD. Versi: 0.10.85.
# Satu mesin render AveniaSTD (keputusan Adryan 1 Jan 2027, lihat
# docs/ATURAN-TERKUNCI.md): DOM/SVG/Canvas/WebGL 2 + GSAP.
# Syarat: Node 22.19+, npm, npx, ffmpeg 5.0+, ffprobe, chromium/google-chrome 120+.
# Lisensi Apache 2.0, tanpa biaya render.
#
# Pemakaian:
#   bash tools/setup-hyperframes.sh               # cek prasyarat + pasang pin persisten
#   bash tools/setup-hyperframes.sh --check-only  # hanya cek prasyarat & versi terpasang
#
# Lokasi instalasi deterministik (dibaca juga oleh tools/cek-versi.py):
#   ${HYPERFRAMES_HOME:-$HOME/.local/share/avenia-hyperframes}
set -euo pipefail
HYPERFRAMES_VERSION="0.10.85"
HYPERFRAMES_HOME="${HYPERFRAMES_HOME:-$HOME/.local/share/avenia-hyperframes}"
HYPERFRAMES_BIN="${HYPERFRAMES_HOME}/node_modules/.bin/hyperframes"
CHECK_ONLY=0

for arg in "$@"; do
  case "$arg" in
    --check-only) CHECK_ONLY=1 ;;
    -h|--help)
      echo "Pakai: bash tools/setup-hyperframes.sh [--check-only]"
      exit 0
      ;;
    *)
      echo "ERROR: argumen tidak dikenal: $arg" >&2
      exit 2
      ;;
  esac
done

MISSING=0
need() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "kurang: $1" >&2
    MISSING=1
    return 1
  fi
  return 0
}

need node || true
need npm || true
need npx || true
need ffmpeg || true
need ffprobe || true

CHROME_BIN=""
for candidate in "${CHROME_PATH:-}" "${PUPPETEER_EXECUTABLE_PATH:-}" chromium chromium-browser google-chrome; do
  [ -n "$candidate" ] || continue
  if command -v "$candidate" >/dev/null 2>&1; then
    CHROME_BIN="$(command -v "$candidate")"
    break
  elif [ -x "$candidate" ]; then
    CHROME_BIN="$candidate"
    break
  fi
done
if [ -z "$CHROME_BIN" ]; then
  echo "kurang: chromium / chromium-browser / google-chrome" >&2
  MISSING=1
fi

if [ "$MISSING" -ne 0 ]; then
  if [ "$CHECK_ONLY" -eq 1 ]; then
    echo "INFO: mode --check-only selesai (prasyarat belum lengkap)." >&2
  fi
  exit 1
fi

node -e 'const [a,b]=process.versions.node.split(".").map(Number);
if(a<22||(a===22&&b<19)){console.error("Node 22.19+ wajib, ada "+process.versions.node);process.exit(1)}'
echo "node $(node -v) ok"

ffmpeg_out="$(ffmpeg -version)"
ffmpeg_line="${ffmpeg_out%%$'\n'*}"
echo "$ffmpeg_line"
if [[ "$ffmpeg_line" =~ ffmpeg\ version\ ([0-9]+)\.([0-9]+) ]]; then
  ff_maj="${BASH_REMATCH[1]}"
  if [ "$ff_maj" -lt 5 ]; then
    echo "ffmpeg 5.0+ wajib, terdeteksi: $ffmpeg_line" >&2
    exit 1
  fi
else
  echo "PERINGATAN: format versi ffmpeg non-semver, batas minimum dilewati: $ffmpeg_line" >&2
fi

chrome_out="$("$CHROME_BIN" --version 2>&1)"
chrome_line="${chrome_out%%$'\n'*}"
echo "$chrome_line ($CHROME_BIN)"
if [[ "$chrome_line" =~ ([0-9]+)\.([0-9]+)\.([0-9]+) ]]; then
  ch_maj="${BASH_REMATCH[1]}"
  if [ "$ch_maj" -lt 120 ]; then
    echo "Chromium 120+ wajib, terdeteksi: $chrome_line" >&2
    exit 1
  fi
else
  echo "PERINGATAN: versi Chromium tidak terbaca: $chrome_line" >&2
fi

if "$CHROME_BIN" --headless=new --no-sandbox --disable-gpu --dump-dom about:blank >/dev/null 2>&1 \
   || "$CHROME_BIN" --headless --no-sandbox --disable-gpu --dump-dom about:blank >/dev/null 2>&1; then
  echo "chromium headless smoke test: ok"
else
  echo "PERINGATAN: chromium headless smoke test gagal (cek sandbox/libgbm1/libnss3 di VM ini)" >&2
fi

if [ "$CHECK_ONLY" -eq 1 ]; then
  if [ -x "$HYPERFRAMES_BIN" ]; then
    hf_ver="$("$HYPERFRAMES_BIN" --version 2>&1 | grep -Eo '[0-9]+\.[0-9]+\.[0-9]+' | head -n 1 || true)"
    echo "hyperframes terpasang di ${HYPERFRAMES_HOME}: ${hf_ver:-tidak terbaca} (pin ${HYPERFRAMES_VERSION})"
  else
    echo "hyperframes belum terpasang di ${HYPERFRAMES_HOME} (pin ${HYPERFRAMES_VERSION})"
  fi
  echo "check-only ok (selaras dengan tools/cek-versi.py)"
  exit 0
fi

echo "mesin render: HyperFrames (pin ${HYPERFRAMES_VERSION}); catat mesin, renderer, biaya per frame di brief dan manifest"
mkdir -p "$HYPERFRAMES_HOME"
npm install --prefix "$HYPERFRAMES_HOME" --no-audit --no-fund --save-exact "hyperframes@${HYPERFRAMES_VERSION}"

if [ ! -x "$HYPERFRAMES_BIN" ]; then
  echo "ERROR: biner hyperframes tidak ditemukan sesudah npm install: $HYPERFRAMES_BIN" >&2
  exit 1
fi

installed_out="$("$HYPERFRAMES_BIN" --version 2>&1)"
installed_ver=""
if [[ "$installed_out" =~ ([0-9]+\.[0-9]+\.[0-9]+) ]]; then
  installed_ver="${BASH_REMATCH[1]}"
fi
if [ "$installed_ver" != "$HYPERFRAMES_VERSION" ]; then
  echo "ERROR: versi terpasang (${installed_ver:-kosong}) tidak cocok dengan pin (${HYPERFRAMES_VERSION})" >&2
  exit 1
fi

echo "hyperframes ${installed_ver} siap di ${HYPERFRAMES_BIN}"
echo "cek versi: python3 tools/cek-versi.py --format format-N --brief 00_plan/brief.json"
echo "render: ${HYPERFRAMES_BIN} check && ${HYPERFRAMES_BIN} render -o master.mp4"

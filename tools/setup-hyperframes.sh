#!/usr/bin/env bash
# Setup HyperFrames terpin untuk AveniaSTD. Versi: 0.10.84.
# Mesin kedua (keputusan Adryan 31 Des 2026): khusus format yang tidak
# bisa dikerjakan RAEA, contohnya dunia 3D realistis Format 5.
# Syarat: Node 22.19+, ffmpeg, chromium (headless Chrome menangkap
# frame; SwiftShader cukup bila VirGL tidak ada).
# Lisensi Apache 2.0, tanpa biaya render.
#
# Render dijalankan DI KONTAINER deb-arya memakai GPU Zygone (VirGL).
# Chromium harus mewarisi dua env ini:
#   GALLIUM_DRIVER=virpipe
#   VTEST_SOCKET_NAME=/run/zygone/virgl
# Kalau soket tidak ada, render jatuh ke SwiftShader dan tetap jalan,
# hanya lambat. Render panjang dipecah per chunk (maks 120 menit/run).
set -euo pipefail
HYPERFRAMES_VERSION="0.10.84"

need() { command -v "$1" >/dev/null 2>&1 || { echo "kurang: $1"; exit 1; }; }
need node
need npx
need ffmpeg
if ! command -v chromium >/dev/null 2>&1 && ! command -v chromium-browser >/dev/null 2>&1 \
   && ! command -v google-chrome >/dev/null 2>&1; then
  echo "kurang: chromium"; exit 1
fi

node -e 'const [a,b]=process.versions.node.split(".").map(Number);
if(a<22||(a===22&&b<19)){console.error("Node 22.19+ wajib, ada "+process.versions.node);process.exit(1)}'
echo "node $(node -v) ok"
ffmpeg -version | head -1
chromium --version 2>/dev/null || chromium-browser --version 2>/dev/null || google-chrome --version

# GPU Zygone: wariskan ke Chromium, lalu cek apakah soketnya hidup.
export GALLIUM_DRIVER="${GALLIUM_DRIVER:-virpipe}"
export VTEST_SOCKET_NAME="${VTEST_SOCKET_NAME:-/run/zygone/virgl}"
if [ -S "$VTEST_SOCKET_NAME" ]; then
  echo "GPU Zygone (VirGL) siap: $VTEST_SOCKET_NAME"
else
  echo "PERINGATAN: $VTEST_SOCKET_NAME tidak ada; render pakai SwiftShader (software, ~5,7 dtk/frame di 1080x1920)"
fi

npx --yes "hyperframes@${HYPERFRAMES_VERSION}" --version
echo "hyperframes ${HYPERFRAMES_VERSION} siap"
echo "render: npx --yes hyperframes@${HYPERFRAMES_VERSION} check && npx --yes hyperframes@${HYPERFRAMES_VERSION} render -o master.mp4"

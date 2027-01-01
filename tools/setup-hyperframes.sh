#!/usr/bin/env bash
# Setup HyperFrames terpin untuk AveniaSTD. Versi: 0.10.84.
# Satu mesin render AveniaSTD (keputusan Adryan 1 Jan 2027, lihat
# docs/ATURAN-TERKUNCI.md): DOM/SVG/Canvas/WebGL 2 + GSAP.
# Syarat: Node 22.19+, ffmpeg, chromium / google-chrome (headless
# Chrome menangkap frame).
# Lisensi Apache 2.0, tanpa biaya render.
#
# Mesin komputasi dipilih per produksi. Contoh teruji: InstaBox
# muse-vm (4 vCPU, 8 GiB, 20 GiB /data persisten), VM Antigravity
# (Ubuntu 24.04, 4 vCPU, 15 GiB), Colab (bila butuh GPU asli), atau
# mesin pengguna sendiri. Mesin harian memakai jalur CPU SwiftShader
# tanpa GPU. Catat mesin, renderer, dan biaya per frame di brief
# (00_plan/brief.json) dan manifest episode.
# Sebelum render penuh: python3 tools/cek-versi.py (hanya melapor, pin
# versi dihormati, update keputusan pengguna; update terjadwal tengah
# malam tetap berlaku).
# Render panjang dipecah per chunk.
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

echo "mesin render: HyperFrames (pin ${HYPERFRAMES_VERSION}); catat mesin, renderer, biaya per frame di brief dan manifest"

npx --yes "hyperframes@${HYPERFRAMES_VERSION}" --version
echo "hyperframes ${HYPERFRAMES_VERSION} siap"
echo "render: npx --yes hyperframes@${HYPERFRAMES_VERSION} check && npx --yes hyperframes@${HYPERFRAMES_VERSION} render -o master.mp4"

#!/usr/bin/env bash
# Setup HyperFrames terpin untuk AveniaSTD. Versi: 0.10.84.
# Mesin kedua (keputusan Adryan 31 Des 2026): panduan pilihan teknik
# per format, untuk yang tekniknya ditulis WebGL 2 + GLSL apa adanya
# (contohnya dunia 3D realistis Format 5). RAEA jalan di semua mesin
# kita yang x86_64; yang tidak didukung hanya ARM64. Pengguna bebas
# memilih mesin dan mengkustomisasi.
# Syarat: Node 22.19+, ffmpeg, chromium (headless Chrome menangkap
# frame).
# Lisensi Apache 2.0, tanpa biaya render.
#
# Mesin render dipilih per produksi, tidak ada mesin wajib. Contoh
# teruji: InstaBox muse-vm (4 vCPU, 8 GiB, 20 GiB /data persisten), VM
# Antigravity (Ubuntu 24.04, 4 vCPU, 15 GiB), atau mesin pengguna
# sendiri; jalur CPU SwiftShader tanpa GPU. Catat mesin, renderer, dan
# biaya per frame di brief (00_plan/brief.json) dan manifest episode.
# Sebelum render penuh: python3 tools/cek-versi.py (hanya melapor, pin
# versi dihormati, update keputusan pengguna).
# Render panjang dipecah per chunk. Tanpa GPU Chromium memakai
# SwiftShader: 5,7 dtk/frame di 1080x1920 (360 frame ≈ 34 menit,
# belum teruji penuh).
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

# Mesin render dipilih per produksi (InstaBox / VM Antigravity / mesin
# pengguna sendiri). Tanpa GPU SwiftShader ~5,7 dtk/frame di 1080x1920.
echo "mesin render dipilih per produksi; catat mesin, renderer, biaya per frame di brief dan manifest"

npx --yes "hyperframes@${HYPERFRAMES_VERSION}" --version
echo "hyperframes ${HYPERFRAMES_VERSION} siap"
echo "render: npx --yes hyperframes@${HYPERFRAMES_VERSION} check && npx --yes hyperframes@${HYPERFRAMES_VERSION} render -o master.mp4"

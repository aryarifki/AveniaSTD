#!/usr/bin/env bash
# Setup RAEA terpin untuk AveniaSTD. Versi: 0.3.1 (update 31 Des 2026, uji contoh 90 frame 12,7 dtk lawan 16,0 dtk di 0.3.0; tambalan probe Bubblewrap --proc dipasang ulang sesudah update).
# Installer resmi https://raea.io/install, sha256 terverifikasi di VM (catatan riwayat):
#   ce189ff5f926cb37ad1d06d96188d23e32f014eba7ec0414ec7a029ae163b27b
# Syarat Linux: x86_64, glibc >= 2.39, CPU ber-AVX. Tidak ada build Linux
# ARM64 (Pixel 6/deb-arya tertutup; issue shinyobjectz/raea#1002).
# Lisensi FSL-1.1-ALv2: komersial boleh kecuali produk pesaing.
set -euo pipefail
RAEA_VERSION="0.3.1"
INSTALLER_SHA256="ce189ff5f926cb37ad1d06d96188d23e32f014eba7ec0414ec7a029ae163b27b"

if [ -x "$HOME/.local/bin/raea" ]; then
  echo "raea sudah terpasang: $HOME/.local/bin/raea"
else
  tmp="$(mktemp)"
  curl -fsSL https://raea.io/install -o "$tmp"
  echo "$INSTALLER_SHA256  $tmp" | sha256sum -c -
  RAEA_NO_SKILLS=1 sh "$tmp"
  rm -f "$tmp"
fi
"$HOME/.local/bin/raea" --help >/dev/null && echo "raea jalan (terpin $RAEA_VERSION)"

# --- Catatan riwayat VM (bukan aturan render aktif; aturan render
# HyperFrames ada di docs/ATURAN-TERKUNCI.md: mesin render dipilih
# per produksi) ---
# 1. Sandbox Bubblewrap: probe bawaan lulus tetapi mount --proc /proc
#    ditolak kontainer VM, raea check/render mati. Perbaikan lokal minimal
#    pada uji 30 Des: probe di ~/.raea/share/raea/sdk/wall.ts diubah ikut
#    menguji --proc (cadangan wall.ts.orig), sehingga raea jalan tanpa
#    wall. Konsekuensi: adegan berjalan tanpa sandbox di VM; hanya untuk
#    adegan sendiri yang tepercaya. Periksa dulu apakah tambalan masih
#    ada sesudah update raea; jangan tambal membabi buta.
# 2. Driver Vulkan: VM tidak punya driver, Dawn/WebGPU menolak jalan
#    ("no graphics chip"). Uji 30 Des memakai paket Ubuntu
#    mesa-vulkan-drivers 25.2.8 diekstrak lokal (llvmpipe software):
#      export VK_ICD_FILENAMES=<mesa>/usr/share/vulkan/icd.d/lvp_icd.json
#      export LD_LIBRARY_PATH=<mesa>/usr/lib/x86_64-linux-gnu
#    Di VM ini berkasnya di ~/workspace/vexy/uji-raea/mesa/root/.
# 3. Kedua mesin tanpa GPU: klaim kecepatan GPU raea belum terbukti.

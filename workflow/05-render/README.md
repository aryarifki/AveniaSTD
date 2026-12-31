# 05-render — Render

Satu episode satu mesin (aturan dua kompor, docs/ATURAN-TERKUNCI.md).
RAEA terpin 0.3.1 di mesin yang terbukti menjalankan build-nya
(tools/setup-raea.sh). HyperFrames terpin 0.10.84 untuk format yang
tidak bisa dikerjakan RAEA (tools/setup-hyperframes.sh), dirender di
InstaBox mesin `muse-vm` (4 vCPU, 8 GiB, 20 GiB `/data` persisten,
auto-suspend 30 menit, maks jalan 120 menit); render panjang dipecah
per chunk. Akses InstaBox dipasang dari sisi GRIM, tidak ada helper
atau kunci di kontainer. Chunk tercatat di manifest
chunks[] dengan engine dan hash. Gabung dengan tools/gabung.py;
master final dan ukurannya masuk QC angka.

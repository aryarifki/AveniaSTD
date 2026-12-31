# 05-render — Render

Satu episode satu mesin (aturan dua kompor, docs/ATURAN-TERKUNCI.md).
RAEA terpin 0.3.1 di mesin yang terbukti menjalankan build-nya
(tools/setup-raea.sh). HyperFrames terpin 0.10.84 untuk format yang
tidak bisa dikerjakan RAEA (tools/setup-hyperframes.sh), dirender di
kontainer deb-arya memakai GPU Zygone VirGL (`GALLIUM_DRIVER=virpipe`,
`VTEST_SOCKET_NAME=/run/zygone/virgl`). Chunk tercatat di manifest
chunks[] dengan engine dan hash. Gabung dengan tools/gabung.py;
master final dan ukurannya masuk QC angka.

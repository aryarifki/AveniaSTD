# 05-render — Render

Mesin render **dipilih per produksi**, bukan diwajibkan
(docs/ATURAN-TERKUNCI.md). RAEA terpin 0.3.1 bila mesinnya bisa
menjalankan build-nya (tools/setup-raea.sh). HyperFrames terpin
0.10.84 untuk format yang tidak bisa dikerjakan RAEA
(tools/setup-hyperframes.sh).

Contoh mesin HyperFrames yang teruji dan boleh dipakai: InstaBox
`muse-vm` (4 vCPU, 8 GiB RAM, 20 GiB `/data` persisten) dan VM
Antigravity (Ubuntu 24.04, 4 vCPU, 15 GiB RAM). Keduanya jalur CPU
SwiftShader tanpa GPU. Pilih salah satu per episode; keduanya contoh,
pengguna bebas memakai mesin lain.

Catat di `00_plan/brief.json` dan di manifest: `mesin` (nama/jenis
mesin), `renderer` (mis. `swiftshader`), dan `biaya_per_frame` dalam
detik per frame. Angka yang belum diukur ditulis `UNVERIFIED`.
Render panjang dipecah per chunk supaya tidak menabrak batas waktu
mesin. Chunk tercatat di manifest `chunks[]` dengan engine dan hash.
Gabung dengan tools/gabung.py; master final dan ukurannya masuk QC
angka.

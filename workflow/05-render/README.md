# 05-render — Render

Mesin render **dipilih per produksi**, bukan diwajibkan
(docs/ATURAN-TERKUNCI.md). Pilihan teknik per format: RAEA untuk
format yang tekniknya ditulis langsung (contoh Format 1, 2, 4),
HyperFrames untuk yang tekniknya WebGL 2 + GLSL apa adanya (Format 5
dikunci HyperFrames, keputusan Adryan 1 Jan 2027). RAEA terpin 0.3.1 (tools/setup-raea.sh), HyperFrames
terpin 0.10.84 (tools/setup-hyperframes.sh). Semua mesin kita
`x86_64` dan RAEA jalan di ketiganya; yang tidak didukung RAEA hanya
ARM64.

**Gerbang cek versi wajib sebelum render penuh:**

```
python3 tools/cek-versi.py --format format-N --engine <raea|hyperframes> --brief 00_plan/brief.json
```

Keluaran tabel terpasang/terbaru/status dicatat di brief
(`00_plan/brief.json`, kunci `cek_versi`) dan di manifest
(`cek_versi`); kunci di manifest memuat `tabel`, `status`, `waktu`. Versi tertinggal dilaporkan, keputusan update milik
pengguna; tidak ada update diam-diam di tengah produksi. Pin versi
di `tools/setup-*.sh` dihormati; alat hanya melapor.

Contoh mesin render yang teruji dan boleh dipakai: InstaBox `muse-vm`
(4 vCPU, 8 GiB RAM, 20 GiB `/data` persisten), VM Antigravity
(Ubuntu 24.04, 4 vCPU, 15 GiB RAM), atau mesin pengguna sendiri.
Jalur CPU SwiftShader tanpa GPU. Pilih per produksi; semuanya contoh,
pengguna bebas memakai mesin lain.

Catat di `00_plan/brief.json` dan di manifest: `mesin` (nama/jenis
mesin), `renderer` (mis. `swiftshader`), dan `biaya_per_frame` dalam
detik per frame. Angka yang belum diukur ditulis `UNVERIFIED`.
Render panjang dipecah per chunk supaya tidak menabrak batas waktu
mesin. Chunk tercatat di manifest `chunks[]` dengan engine dan hash.
Gabung dengan tools/gabung.py; master final dan ukurannya masuk QC
angka.

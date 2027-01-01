# 05-render — Render

Satu mesin render AveniaSTD: **HyperFrames** (keputusan Adryan
1 Jan 2027, catatan sejarah di `docs/ATURAN-TERKUNCI.md`).
HyperFrames terpin `0.10.84` (`tools/setup-hyperframes.sh`), memakai
DOM/SVG/Canvas/WebGL 2 + GSAP, disapu per frame lewat event `hf-seek`,
ditangkap headless Chrome/Chromium, dijahit `ffmpeg`.

**Gerbang cek versi wajib sebelum render penuh:**

```
python3 tools/cek-versi.py --format format-N --brief 00_plan/brief.json
```

Keluaran tabel terpasang/terbaru/status dicatat di brief
(`00_plan/brief.json`, kunci `cek_versi`) dan di manifest
(`cek_versi`); kunci di manifest memuat `tabel`, `status`, `waktu`.
Versi tertinggal dilaporkan, keputusan update milik pengguna; tidak ada
update diam-diam di tengah produksi. Pin versi di
`tools/setup-hyperframes.sh` dihormati; alat hanya melapor. Update
terjadwal tengah malam tetap berlaku.

Contoh mesin komputasi yang teruji dan boleh dipakai: InstaBox `muse-vm`
(4 vCPU, 8 GiB RAM, 20 GiB `/data` persisten), VM Antigravity
(Ubuntu 24.04, 4 vCPU, 15 GiB RAM), Colab (bila butuh GPU asli), atau
mesin pengguna sendiri. Mesin harian memakai jalur CPU SwiftShader tanpa
GPU.

Catat di `00_plan/brief.json` dan di manifest: `mesin` (nama/jenis
mesin), `renderer` (mis. `swiftshader`), dan `biaya_per_frame` dalam
detik per frame. Angka yang belum diukur ditulis `UNVERIFIED`.
Render panjang dipecah per chunk supaya tidak menabrak batas waktu
mesin. Chunk tercatat di manifest `chunks[]` dengan `engine: "hyperframes"`
dan hash. Gabung dengan `tools/gabung.py`; master final dan ukurannya
masuk QC angka.

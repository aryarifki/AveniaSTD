# Aturan AveniaSTD

Keputusan Adryan 31 Desember 2026: tinggal dua kanal, Jaritangan
(psikologi uang) dan Format 3 (satir orang pertama), dan aturan
produksi lama dibuang. Dari sistem sebelumnya hanya penanganan
artifact dan QC preflight yang diterapkan; selain itu AveniaSTD
mulai dari awal. Aturan baru hanya masuk lewat keputusan Adryan,
dibuktikan pilot bila menyangkut gaya.

## Catatan sejarah keputusan mesin (1 Januari 2027)

- **Satu mesin: HyperFrames saja.** RAEA dibuang dari seluruh repo.
- **Dasar keputusan (Adryan, 1 Jan 2027)**:
  - Banding adil Format 2 (adegan sama, naskah dan VO sama, skills `e94a182`, VM tanpa GPU): **HyperFrames 102 detik**, **RAEA 239 detik**. Mesin harian kita semua tanpa GPU; GPU asli hanya Colab.
  - Format 5 sudah dikunci HyperFrames dari pilot sebelumnya (180 frame `1080x1920`: HyperFrames 34,8 dtk motif bata terlihat, RAEA 36,6 dtk motif bata hilang).
  - HyperFrames matang: DOM, GSAP, GPU raster, dan WebGL bila tersedia.

## Yang berlaku

- **Artifact**: `styles/format-N/artifacts/<ep-id>_<slug>/`, tahap
  `00_plan` sampai `05_publish`, satu `manifest.json` pusat
  kebenaran, `05_publish` immutable. Detail `docs/ARTIFACT.md`.
- **QC preflight**: tidak ada render penuh sebelum preflight lulus;
  brief terukur diaudit mesin; QC angka sesudah render. Detail
  `docs/PREFLIGHT.md`.
- **Satu mesin render: HyperFrames** (pin `0.10.84` di
  `tools/setup-hyperframes.sh`). HTML + DOM/SVG/Canvas/WebGL 2 + GSAP,
  disapu deterministik per frame lewat event `hf-seek`, ditangkap
  headless Chrome/Chromium, dijahit `ffmpeg`.
  - Format 5 jalur WebGL 2 + GLSL (`three@0.147.0`); API three r188 yang tidak ada di `0.147.0` dilarang dipakai (`styles/format-5/README.md`, `styles/format-5/skills/dunia-3d-realistis/rujukan-threejs/README.md`).
- **Mesin render dipilih per produksi**: render HyperFrames boleh di
  InstaBox (contoh teruji `muse-vm`: 4 vCPU, 8 GiB RAM, 20 GiB
  `/data` persisten), VM Antigravity (Ubuntu 24.04, 4 vCPU,
  15 GiB RAM), Colab (bila butuh GPU asli), atau mesin pengguna sendiri.
  Mesin harian memakai jalur CPU **SwiftShader** tanpa GPU.
  **Wajib dicatat** di brief (`00_plan/brief.json`) dan di manifest
  episode: mesin terpilih, renderer, dan angka biaya per frame. Angka
  yang belum diukur ditulis `UNVERIFIED`.
- **Gerbang cek versi sebelum render**:
  `python3 tools/cek-versi.py` wajib dijalankan sebelum render penuh;
  hasilnya dicatat di brief (`00_plan/brief.json`) dan manifest
  episode. Yang diperiksa: versi terpasang lawan terbaru untuk
  **HyperFrames**, skill yang dipakai episode itu lawan commit terbaru
  repo, Node, ffmpeg, Chromium. Alat hanya melapor: versi tertinggal
  dilaporkan, keputusan update milik pengguna, tidak ada update
  diam-diam di tengah produksi, pin versi (`tools/setup-hyperframes.sh`)
  tetap dihormati. Update terjadwal tengah malam tetap berlaku.
- **Gerbang baru dari cacat pilot (1 Jan 2027)**:
  - Tiap transisi **wajib bukti bergerak frame demi frame** (strip/keyframe berturutan selama jendela transisi, bukan hanya screenshot tengah beat).
  - **`clipPath` wajib `fromTo` dengan bentuk awal sepadan** (jumlah titik/fungsi sama antara nilai awal dan akhir agar GSAP menginterpolasi mulus, tidak meloncat).
  - **Subjek ilustrasi wajib per frame** (tidak boleh hilang/kosong di frame transisi atau frame hold).
  - **Tidak ada transisi dan detail yang boleh disederhanakan** saat eksekusi dari brief ke kode.
  - **Brief produksi wajib mencantumkan daftar transisi dan detail satu-satu** secara eksplisit sebelum coding dan render.
- **Aturan terikat hanya isi skill**: teknik, angka gerak, gerbang
  kualitas, dan metode bedah di dalam `SKILL.md`. Dokumen di luar
  skill bersifat panduan.
- **Lisensi aset tercatat** per berkas di manifest sebelum aset
  dipakai, termasuk font, gambar, musik, dan SFX.
- **Gerbang Adryan**: vonis mata dan telinga Adryan untuk rasa dan
  gaya; persetujuan Adryan sebelum generate berbayar dan sebelum
  posting.
- **Gaya baru lewat pilot**: gaya masuk `styles/format-N/` hanya
  sesudah pilotnya lulus vonis mata Adryan.
- **Klaim berjangkar**: fakta dan angka di konten punya sumber
  tercatat; yang belum terverifikasi ditandai PERLU VERIFIKASI dan
  tidak naik naskah. Data contoh ilustrasi dilabeli sebagai contoh.
- **Data grafis wajib masuk narasi**: angka/grafik yang tampil di layar wajib disebut dan selaras dengan narasi VO.
- **Teks layar hanya teks penonton**: label beat, segmen, nomor
  internal, dan istilah produksi dilarang tampil di frame.
- **Watermark kecil redup**: watermark kanal tampil kecil dan redup (tidak mengganggu fokus visual maupun zona aman teks).
- **VO Jaritangan sama dengan studio**: suara Orus model
  `gemini-3.8-flash-tts`, kecepatan 125-140 kata per menit, jeda
  antar kalimat **0,90-0,93 detik**. Dilarang diam-diam ganti
  model fallback; model utama gagal berarti take gagal dan vonis
  Adryan diminta. Beat visual mengikuti alignment kata sebenarnya,
  toleransi kata kunci maksimal 3 frame.
- **Pengucapan QRIS**: dalam naskah TTS/VO, `QRIS` dibaca **"kris"**.
- **Tanpa caption bakar**: caption karaoke atau kalimat berjalan
  dibakar ke video dilarang kecuali Adryan memintanya untuk episode
  itu.

## Belum diputuskan

- Suara VO Format 3: belum dipilih, menunggu vonis Adryan.
  Suara Jaritangan sudah diputuskan Orus 31 Desember 2026.
- Gaya resmi Format 3: belum ada, lahir lewat pilot bervonis.

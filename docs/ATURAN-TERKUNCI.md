# Aturan AveniaSTD

Keputusan Adryan 31 Desember 2026: tinggal dua kanal, Jaritangan
(psikologi uang) dan Format 3 (satir orang pertama), dan aturan
produksi lama dibuang. Dari sistem sebelumnya hanya penanganan
artifact dan QC preflight yang diterapkan; selain itu AveniaSTD
mulai dari awal. Aturan baru hanya masuk lewat keputusan Adryan,
dibuktikan pilot bila menyangkut gaya.

## Yang berlaku

- **Artifact**: `styles/format-N/artifacts/<ep-id>_<slug>/`, tahap
  `00_plan` sampai `05_publish`, satu `manifest.json` pusat
  kebenaran, `05_publish` immutable. Detail docs/ARTIFACT.md.
- **QC preflight**: tidak ada render penuh sebelum preflight lulus;
  brief terukur diaudit mesin; QC angka sesudah render. Detail
  docs/PREFLIGHT.md.
- **Dua kompor (keputusan Adryan 31 Des 2026), pilihan teknik per
  format, panduan bukan ikatan**: **RAEA** untuk format yang
  tekniknya bisa ditulis langsung (contoh Format 1, 2, 4) — **RAEA
  tetap kompor format lain**. **HyperFrames** untuk format yang
  tekniknya ditulis WebGL 2 + GLSL apa adanya. Semua mesin render
  kita `x86_64` (VM GRIM, InstaBox, VM Antigravity Ubuntu 24.04
  4 vCPU/15 GiB) dan RAEA jalan di ketiganya; yang tidak didukung RAEA
  hanya ARM64 (`tools/setup-raea.sh`). Keduanya contoh, bukan
  kewajiban: pengguna bebas memilih mesin render dan mengkustomisasinya.
  Dua kompor tetap **panduan pilihan untuk format berikutnya**; format
  baru menyatakan mesin pilihannya dan alasannya sebelum pilot, sebagai
  catatan bukan syarat izin.
  **Format 5 sudah diputuskan (keputusan Adryan 1 Jan 2027): mesin
  HyperFrames, terkunci.** Pilot dua mesin pada adegan sama: RAEA
  36,6 dtk motif bata hilang, HyperFrames 34,8 dtk motif bata terlihat
  warna lebih pucat. Untuk Format 5 tidak ada pilihan RAEA lagi; jalur
  WebGL 2 + GLSL, API three r188 yang tidak ada di 0.147.0 dilarang
  dipakai (`styles/format-5/README.md`,
  `styles/format-5/skills/dunia-3d-realistis/rujukan-threejs/README.md`).
- **Mesin render dipilih per produksi (keputusan Adryan 31 Des
  2026), tidak ada mesin wajib**: render HyperFrames boleh di
  InstaBox (contoh teruji `muse-vm`: 4 vCPU, 8 GiB RAM, 20 GiB
  `/data` persisten) atau di VM Antigravity (Ubuntu 24.04, 4 vCPU,
  15 GiB RAM, contoh). Keduanya jalur CPU **SwiftShader** tanpa GPU.
  Pilihan mesin mengikuti produksi, bukan aturan. **Wajib dicatat**
  di brief (`00_plan/brief.json`) dan di manifest episode: mesin
  terpilih, renderer, dan angka biaya per frame. Angka yang belum
  diukur ditulis `UNVERIFIED`. Mesin bebas dipilih; pengguna
  mengatur mesinnya sendiri.
  RAEA tetap jalan di mesinnya sendiri (`tools/setup-raea.sh`).
- **Gerbang cek versi sebelum render (keputusan Adryan 31 Des 2026)**:
  `python3 tools/cek-versi.py` wajib dijalankan sebelum render penuh;
  hasilnya dicatat di brief (`00_plan/brief.json`) dan manifest
  episode. Yang diperiksa: versi terpasang lawan terbaru untuk mesin
  render episode itu (RAEA atau HyperFrames), skill yang dipakai
  episode itu lawan commit terbaru repo, Node, ffmpeg, Chromium.
  Alat hanya melapor: versi tertinggal dilaporkan, keputusan update
  milik pengguna, tidak ada update diam-diam di tengah produksi, pin
  versi (`tools/setup-*.sh`) tetap dihormati.
- **Aturan terikat hanya isi skill**: teknik, angka gerak, gerbang
  kualitas, dan metode bedah di dalam `SKILL.md`. Dokumen di luar
  skill (README workflow, README format, dokumen aturan) bersifat
  panduan pilihan yang boleh dikustomisasi.
- **Lisensi aset tercatat** per berkas di manifest sebelum aset
  dipakai, termasuk font, gambar, musik, dan SFX.
- **Gerbang Adryan**: vonis mata dan telinga Adryan untuk rasa dan
  gaya; persetujuan Adryan sebelum generate berbayar dan sebelum
  posting.
- **Gaya baru lewat pilot**: gaya masuk `styles/format-N/`
  (satu folder per format, README + BRAND + skills) hanya sesudah
  pilotnya lulus vonis mata Adryan. Sebelum pilot, format baru
  menyatakan mesinnya (RAEA atau HyperFrames) beserta alasan pilihan
  tekniknya, sebagai catatan bukan syarat izin.
- **Klaim berjangkar**: fakta dan angka di konten punya sumber
  tercatat; yang belum terverifikasi ditandai PERLU VERIFIKASI dan
  tidak naik naskah. Data contoh ilustrasi dilabeli sebagai contoh.
- **Teks layar hanya teks penonton**: label beat, segmen, nomor
  internal, dan istilah produksi dilarang tampil di frame.
- **VO Jaritangan sama dengan studio**: suara Orus model
  `gemini-3.8-flash-tts`, kecepatan 125-140 kata per menit, jeda
  antar kalimat sekitar 0,85-1,00 detik. Dilarang diam-diam ganti
  model fallback; model utama gagal berarti take gagal dan vonis
  Adryan diminta. Beat visual mengikuti alignment kata sebenarnya,
  toleransi kata kunci maksimal 3 frame.
- **Tanpa caption bakar**: caption karaoke atau kalimat berjalan
  dibakar ke video dilarang kecuali Adryan memintanya untuk episode
  itu.

## Belum diputuskan

- Suara VO Format 3: belum dipilih, menunggu vonis Adryan.
  Suara Jaritangan sudah diputuskan Orus 31 Desember 2026.
- Custom font dan animasi transisi tiga gaya resmi Jaritangan:
  antrean perkaya, dirancang dan dipilotkan sebelum jadi aturan.
- Gaya resmi Format 3: belum ada, lahir lewat pilot bervonis.

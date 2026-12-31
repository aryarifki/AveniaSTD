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
- **Dua kompor (keputusan Adryan 31 Des 2026)**: repository punya
  dua mesin render terpin. **RAEA** mesin utama untuk format yang
  bisa dikerjakannya (Format 1, 2, 4 tetap RAEA). **HyperFrames**
  mesin untuk format yang tidak bisa dikerjakan RAEA, contohnya
  dunia 3D realistis Format 5; berlaku juga Format 6, 7, dan
  seterusnya. Format baru wajib menyatakan mesinnya dan alasan RAEA
  tidak bisa sebelum pilot, dibuktikan dengan uji. Satu format satu
  mesin; tidak mencampur dua mesin dalam satu episode tanpa
  keputusan Adryan. Mesin format-3 mengikuti gayanya nanti.
  **Render HyperFrames dijalankan di InstaBox, bukan di kontainer.**
  Mesin `muse-vm`: 4 vCPU, 8 GiB RAM, 20 GiB disk persisten
  `/data`, auto-suspend 30 menit, maksimal jalan 120 menit. Render
  panjang dipecah per chunk supaya tidak menabrak batas 120 menit.
  Akses InstaBox dipasang dari sisi GRIM; **tidak ada helper, kunci,
  atau kredensial InstaBox di kontainer**. RAEA tetap jalan di
  mesinnya sendiri (`tools/setup-raea.sh`).
- **Lisensi aset tercatat** per berkas di manifest sebelum aset
  dipakai, termasuk font, gambar, musik, dan SFX.
- **Gerbang Adryan**: vonis mata dan telinga Adryan untuk rasa dan
  gaya; persetujuan Adryan sebelum generate berbayar dan sebelum
  posting.
- **Gaya baru lewat pilot**: gaya masuk `styles/format-N/`
  (satu folder per format, README + BRAND + skills) hanya sesudah
  pilotnya lulus vonis mata Adryan. Sebelum pilot, format baru wajib
  menyatakan mesinnya (RAEA atau HyperFrames) beserta alasan RAEA
  tidak bisa, dibuktikan dengan uji.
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

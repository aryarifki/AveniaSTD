---
name: storyboard-adegan
description: Storyboard AveniaSTD yang sama persis dengan adegan yang dirender RAEA. Per beat frame kunci, teks layar persis, gerakan kamera bernama, prinsip gerak dan karakter bernama, timing frame, transisi, zona aman, aset dan lisensi. Storyboard adalah scene spec, bukan gambar janji. Dipakai workflow 03-04 sebelum preflight dan render.
---

# Storyboard Adegan

Storyboard di AveniaSTD bukan gambar janji yang nanti ditafsirkan
ulang saat render. Storyboard adalah scene spec itu sendiri:
apa yang tertulis dan tergambar di storyboard adalah apa yang
dirender RAEA, frame demi frame. Bila hasil render beda dari
storyboard, salah satunya salah dan harus dinyatakan, bukan
dibiarkan beda diam-diam.

Masukan: brief terukur dan naskah per beat (skill
perancang-vo-narasi), alignment kata sesudah jeda VO bila VO sudah
ada, gaya kanal di `channels/<kanal>/styles/`. Keluaran: scene spec
JSON di `00_plan/scene-spec.json` plus frame kunci per beat di
`04_qc/`, siap diaudit `tools/preflight.py` di workflow 04.

## Satu beat, satu baris storyboard

Tiap segmen brief terukur menjadi satu baris storyboard berisi:

- **Waktu dan frame.** Mulai dan akhir dalam detik dan nomor frame
  persis pada fps brief. Beat berasal dari alignment kata
  sebenarnya bila VO ada, bukan tebakan.
- **Frame kunci.** Sketsa atau frame hasil render sampel beat itu:
  komposisi, subjek, jangkar visual, dan keadaan akhir gerak.
  Frame kunci dibuat dengan kit dan aset yang sama dengan render
  final, bukan gambar contoh dari gaya lain.
- **Teks layar persis.** Kata demi kata sebagaimana tampil,
  termasuk kata kunci dan label konsep. Hanya teks penonton;
  label beat, nomor internal, dan istilah produksi dilarang di
  frame, termasuk di transisi.
- **Gerakan kamera bernama.** Satu gerakan dari skill
  prinsip-gerakan-kamera, atau diam yang dirancang, beserta
  tujuannya: mengikuti, mengungkapkan, menekankan, melepaskan.
- **Prinsip gerak dan karakter bernama.** Dari skill gerak-hemat
  dan animasi-karakter-bergerak, disebut bersama geraknya, maksimal
  dua prinsip menonjol per beat.
- **Transisi masuk dan keluar.** Cara beat ini datang dan pergi,
  elemen lama yang dibawa menjadi elemen baru, atau potong bersih
  yang disengaja. Tanpa kata "Selanjutnya" di transisi. Transisi
  animasi hanya bila tempat atau keadaan benar-benar berubah;
  latar sama tidak butuh transisi.
- **Zona aman.** Posisi teks dan subjek utama di dalam zona aman
  platform, diperiksa di frame awal, tengah, dan akhir gerakan.
- **Aset dan lisensi.** Berkas yang dipakai beat ini, sumber, dan
  lisensinya, sama dengan registri `assets[]` di manifest. Aset
  tanpa lisensi tercatat tidak masuk storyboard.

## Storyboard sama dengan scene spec

- Angka storyboard dan scene spec satu sumber: mengubah timing,
  teks, atau kamera di satu tempat wajib mengubah tempat lain pada
  perubahan yang sama. Dua versi kebenaran adalah cacat.
- Sidik jari tata letak per beat tidak berulang berurutan dan tidak
  dipakai lebih dari dua beat; storyboard adalah tempat pengulangan
  itu terlihat sebelum render, bukan sesudahnya.
- Daftar poin bukan panggung utama beat. Panggungnya ilustrasi
  atau animasi yang hidup; daftar hanya label pendukung.
- Stok bebas lisensi hanya untuk niche Sejarah; kanal lain
  storyboard-nya dibangun dari adegan RAEA sendiri, bukan slide
  statis dan bukan stok.
- Warisan aturan diperiksa di storyboard: intro hanya Vexy mulai
  episode kedua, watermark kanan atas, gaya kanal yang berlaku,
  pengecualian bernama per kanal tidak bocor ke kanal lain.

## Sampel frame kunci sebelum render penuh

- Render sampel frame kunci tiap beat, atau sampel 30 detik untuk
  episode panjang, dari scene spec yang sama persis dengan render
  penuh. Sampel dari adegan lain tidak membuktikan apa-apa.
- Periksa sampel sebagai penonton di ukuran ponsel: teks terbaca,
  kata kunci mendarat di beat-nya, subjek tidak keluar zona aman,
  tidak ada label internal bocor, anatomi dan tangan karakter
  masuk akal, transisi hanya di tempat yang berubah.
- Vonis sampel bukan persetujuan cacat: cacat yang terlihat di
  sampel diperbaiki di scene spec dan storyboard sekaligus, lalu
  sampel diulang untuk beat yang berubah.

## Pemeriksaan lawan brief dan preflight

- Segmen storyboard sama hitungan dan waktunya dengan segmen brief
  terukur; kalimat narasi, kata kunci, dan prinsip tiap segmen
  sama persis.
- `tools/preflight.py` lulus atas scene spec dan brief sebelum
  render penuh: zona aman, kata terlarang, nomor internal, sidik
  jari, kamera terdaftar, beat dari alignment, lisensi, panggung.
- Status tiap pemeriksaan LULUS, GAGAL, atau TIDAK BISA DIPERIKSA
  dengan alasan; tidak ada lulus diam-diam. Hasil disimpan di
  `04_qc/` dan qc_gates manifest.

## Vonis teknis dan kreatif terpisah

- **Vonis teknis** milik pemeriksaan terukur: preflight, frame dan
  sampel persis, zona aman, lisensi, alignment. Gagal teknis
  menghentikan render tanpa perlu menunggu selera.
- **Vonis kreatif** milik mata Adryan: gaya terasa hidup, kamera
  terasa sinematik, komposisi enak dilihat. Sampel frame kunci
  adalah bahan vonis kreatif sebelum render penuh membakar waktu.
- Lulus teknis tidak berarti lulus kreatif, dan vonis kreatif atas
  sampel tidak membatalkan kegagalan teknis. Keduanya dicatat
  terpisah di manifest.

## Masukan dan keluaran antar tahap

- Masukan workflow 03: brief terukur, naskah, alignment, gaya
  kanal, aset berlisensi.
- Keluaran workflow 04: scene spec dan frame kunci siap preflight.
- Keluaran ke workflow 05: scene spec yang lulus preflight dan
  sampel, tidak diubah diam-diam saat render; perubahan sesudah
  lulus mengulang preflight beat yang berubah.

## Larangan

- Storyboard gambar janji yang beda dari adegan render.
- Teks layar ditulis ulang dari ingatan; salin persis dari naskah
  dan brief.
- Gerakan kamera atau prinsip gerak tanpa nama di baris beat.
- Render penuh sebelum preflight lulus dan sampel diperiksa.
- Memakai gaya, aset, atau templat warisan Wealthnest/Vexy lama;
  gaya baru masuk hanya sesudah pilot lulus vonis mata Adryan.

## Pemeriksaan sebelum render penuh

- Tiap beat lengkap: frame, teks persis, kamera, prinsip, timing,
  transisi, zona aman, aset berlisensi.
- Storyboard, scene spec, dan brief terukur satu angka.
- Preflight lulus, sampel frame kunci diperiksa di ukuran ponsel.
- Vonis teknis dan kreatif tercatat terpisah.

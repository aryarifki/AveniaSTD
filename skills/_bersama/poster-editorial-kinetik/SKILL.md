---
name: poster-editorial-kinetik
description: Sistem visual poster editorial vertikal hasil bedah dua video @saungmedia (30 Des 2026) untuk rombak gaya AveniaSTD. Kanvas putih, satu lingkaran oranye sebagai jangkar, kolase foto hitam-putih, tipografi kinetik satu kata kunci besar per beat. Dipakai saat merancang adegan RAEA vertikal bergaya poster; geraknya diatur skill gerak-hemat.
---

# Poster Editorial Kinetik

Hasil analisis dua video referensi @saungmedia yang diberikan Adryan
30 Desember 2026: video 46 detik "rahasia motion graphics" dan video
27 detik "editan yang kelihatan mahal". Keduanya satu sistem visual yang
sama; skill ini menangkap sistemnya, bukan menyalin aset atau teksnya.
Implementasi mesin: RAEA murni (Solid, gerak bawaan `ramp`/`spring`/`mix`),
tanpa GSAP atau pustaka gerak luar, atas keputusan Adryan.

## Kanvas dan palet

- Vertikal 9:16. Latar poster putih tulang, hampir kosong. Ruang negatif
  adalah bahan utama, bukan sisa.
- Tiga warna saja: putih tulang, hitam, satu oranye jenuh sebagai aksen.
  Tidak ada warna keempat; foto dan ilustrasi selalu hitam-putih atau
  grayscale supaya oranye tetap satu-satunya warna yang berteriak.
- Oranye dipakai hemat: satu elemen oranye dominan per beat. Kalau semua
  oranye, tidak ada yang penting.

## Jangkar visual: lingkaran oranye

- Satu lingkaran oranye besar adalah jangkar komposisi dan benang merah
  antar-beat: ia jadi latar subjek, menyusut jadi titik, membesar jadi
  panggung kata kunci, berubah jadi ikon (pause, gelembung pesan).
- Lingkaran tidak hilang di transisi; ia berubah ukuran dan peran.
  Penonton mengikuti satu benda yang sama sepanjang video.
- Varian jangkar: deretan lingkaran garis (jejak gerak), grid sepertiga
  dengan titik oranye di titik potong, bola oranye kecil sebagai penanda
  posisi pada kurva.

## Tipografi kinetik

- Satu beat = satu kalimat pendek. Kalimat dipecah: frasa pengantar kecil
  di atas, lalu SATU kata kunci besar tebal yang jadi bintang beat itu
  (contoh pola: "bukan karena / banyaknya / efek", "kapan harus membuat
  sesuatu / bergerak", "dan kapan harus membiarkannya / diam.").
- Kata kunci boleh diwarnai oranye atau diberi blok highlight oranye
  dengan teks putih. Hanya satu kata per beat yang diperlakukan begitu.
- Kata muncul mengikuti ucapan VO, bukan sekaligus: pengantar dulu,
  kata kunci menyusul tepat saat diucapkan, sering dengan zoom atau
  geser masuk. Teks yang belum diucapkan belum tampil.
- Sans tebal untuk kata kunci, sans reguler kecil untuk pengantar.
  Sesekali satu kata aksen miring serif untuk kontras, sangat hemat.
- Teks rata kiri atau tengah mengikuti komposisi beat, tidak pernah
  memenuhi layar. Maksimal tiga baris teks per beat.

## Kolase dan subjek

- Satu subjek per beat: potongan foto/ilustrasi hitam-putih (orang
  berkepala kamera, otak, jam pasir, tangan-tangan terangkat, clapper,
  folder berkas) di atas atau di depan lingkaran oranye.
- Subjek adalah metafora harfiah kata kuncinya: otak untuk "editornya
  tahu", pause untuk "diam", tangan untuk "pesan". Bukan dekorasi.
- Subjek masuk dengan gerak sederhana (naik, membesar, berputar sedikit)
  lalu diam. Tidak ada subjek yang terus bergerak tanpa alasan.
- Aset subjek wajib berlisensi tercatat per berkas di manifest, sesuai
  kontrak artifact AveniaSTD. Jangan memakai aset dari video referensi.

## Motif tetap

- Barcode kecil di tengah atas poster, label vertikal kecil di tepi kiri
  dan kanan (nama kanal / kategori). Kecil, diam, tidak pernah berebut
  perhatian; fungsinya identitas, bukan informasi.
- Beat penutup: latar berubah tekstur blueprint/grid pudar, teks CTA
  pendek rata kiri, satu kata aksen oranye miring. Tanpa logo besar.

## Struktur beat

1. Hook: subjek paling aneh + lingkaran oranye + frasa pembuka, kata
   kunci besar menyusul. Tiga detik pertama sudah menunjukkan sistemnya.
2. Isi: satu gagasan per beat, beat berganti mengikuti kalimat VO.
   Beat diagram (kurva, deretan bentuk, grid) diselingi beat subjek
   kolase supaya ritme visual tidak monoton.
3. Beat diam: minimal satu beat yang sengaja hampir kosong, satu ikon
   dan kata kunci, ditahan lebih lama. Keheningan visual adalah bagian
   dari gaya, bukan kekosongan yang gagal diisi.
4. Penutup: simpulan satu kalimat dengan subjek terkuat, lalu CTA
   blueprint.

## Larangan

- Lebih dari satu elemen oranye dominan, lebih dari satu kata kunci
  besar, atau lebih dari satu subjek dalam satu beat.
- Foto berwarna, latar gelap penuh, gradien ramai, bayangan berlapis.
- Teks paragraf, daftar poin sebagai panggung, caption kata-per-kata
  yang meniru subtitle di atas poster (teks poster ADALAH caption-nya).
- Efek transisi yang tidak membawa elemen lama ke beat baru.
- Menyalin aset, teks, atau komposisi persis video referensi; yang
  diambil sistemnya, isinya milik kanal kita.

## Pemeriksaan sebelum render (masuk preflight)

- Tiap beat: tepat satu kata kunci besar, maksimal satu aksen oranye
  dominan, maksimal tiga baris teks, satu subjek atau satu diagram.
- Semua aset subjek grayscale dan berlisensi tercatat.
- Kata kunci beat muncul pada onset kata VO yang sebenarnya.
- Ada minimal satu beat diam yang ditahan.
- Motif barcode dan label tepi hadir, kecil, tidak menutupi teks.

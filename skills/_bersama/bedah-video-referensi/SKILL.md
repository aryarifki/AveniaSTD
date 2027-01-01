---
name: bedah-video-referensi
description: Metode membedah video referensi menjadi skill gaya, skill gerak, skill narasi, dan scene spec HyperFrames untuk AveniaSTD. Ukur dulu sebelum menafsir, pisahkan sistem visual, gerak, dan narasi, ambil sistemnya bukan isi dan asetnya. Dipakai saat Adryan mengirim video contoh dan meminta dianalisis atau dijadikan skill/gaya.
---

# Bedah Video Referensi

Metode mengubah video contoh menjadi bahan produksi kita sendiri:
skill gaya yang bisa dipakai ulang dan scene spec HyperFrames yang bisa
dirender. Lahir dari praktik membedah dua video @saungmedia pada
30 Desember 2026, yang menghasilkan skill poster-editorial-kinetik dan
gerak-hemat, digabung metode pengukuran
dan pemilihan representasi yang diadaptasi dari OpenMotion.

Aturan pokoknya satu: **sistemnya diambil, isinya tidak.** Palet,
komposisi, prinsip gerak, dan pola narasi boleh dipelajari dan
ditulis ulang dengan kata-kata sendiri. Teks, aset, logo, musik,
suara, dan komposisi persis video referensi tidak disalin ke kanal
kita. Aset pengganti wajib berlisensi tercatat per berkas di manifest.

## 1. Amankan dan ukur referensi dulu

Sebelum menafsir apa pun, pegang salinan lokal yang bisa dibaca
mesin dan catat sumbernya: tautan atau berkas asal, kreator, durasi,
rasio dan resolusi, fps, ada tidaknya audio. Bila video hanya bisa
dilihat sekilas dan tidak bisa diukur, katakan itu sebagai batas,
jangan mengarang angka.

Pengukuran baku:

- **Kontak sheet frame**: ekstrak frame berkala, misalnya tiap
  2–3 detik, susun jadi lembar kontak, baca urutan beat-nya dari
  sana. Tambahkan frame rapat di sekitar perubahan penting,
  transisi, dan momen kata kunci.
- **Transkrip narasi**: transkrip audio dengan ASR bahasa yang
  sesuai, lengkap tanda waktu per kalimat. Narasi video panduan
  adalah kurikulumnya; tanpa transkrip, bedah narasi hanya tebakan.
- **Palet dan tipografi**: warna dominan dan aksen, berapa warna
  yang benar-benar dipakai, hierarki ukuran teks, kata mana yang
  dibesarkan atau diwarnai, posisi teks terhadap subjek.
- **Gerak per beat**: apa yang bergerak, easing-nya terasa linear
  atau berakselerasi, jeda antar elemen, antisipasi, masa diam,
  cara beat berganti, elemen apa yang dibawa menyeberang transisi.
- **Suara**: hubungan VO, musik, dan SFX dengan beat; di mana jeda
  ditaruh; apakah suara memimpin atau mengikuti gambar.

Hasil ukur ditulis apa adanya, termasuk yang tidak terbaca. Angka
yang tidak terukur tidak diganti kesan.

## 2. Pisahkan tiga lapisan

Bedah selalu memisahkan tiga lapisan, karena masing-masing jadi
skill atau keputusan yang berbeda:

1. **Sistem visual**: kanvas, palet, jangkar komposisi, tipografi,
   motif tetap, perlakuan subjek, struktur beat. Keluarannya skill
   gaya atau catatan gaya kanal.
2. **Prinsip gerak**: easing, jeda, antisipasi, diam, konsistensi
   elemen lintas beat, relasi suara-gambar. Keluarannya aturan
   gerak yang bisa diperiksa di preflight, bukan daftar efek.
3. **Pola narasi**: bentuk hook, janji dan pembayaran isi, susunan
   poin, simpulan, CTA, ukuran kalimat dan tempo. Keluarannya pola
   naskah, bukan kalimat referensi.

Lapisan yang tidak ada di referensi dinyatakan tidak ada. Video
tanpa narasi tidak dipaksa punya pola narasi.

## 3. Pilih representasi sebelum membangun

Tentukan dulu tiap bagian akan diwakili bagaimana di HyperFrames, sebelum
menulis adegan:

- **Kode native HyperFrames** untuk semua yang bisa dibawa kode: teks,
  bentuk, diagram, grafik, caption, gerak kamera dan lapisan.
  Ini pilihan pertama, mengikuti tangga keputusan bahan di skill
  gerak-hemat.
- **Aset diam** untuk subjek yang kode tidak bisa buat, misalnya
  foto atau ilustrasi kolase, digerakkan kode native, berlisensi
  tercatat.
- **Klip generate** hanya untuk bagian yang dua cara di atas tidak
  sanggup, lewat gerbang persetujuan biaya Adryan, dan tidak pernah
  menggantikan struktur gerak yang sudah dirancang.
- Teks, logo, dan label kanal kita selalu lapisan native di atas,
  tidak dibakar ke dalam gambar generate.

Catat keputusan representasi dan celah yang diketahui di catatan
produksi episode, supaya pilihan itu bisa diaudit, bukan diingat.

## 4. Tulis keluarannya

Sesuai permintaan Adryan, keluaran bedah adalah satu atau beberapa
dari:

- **Skill baru atau tambahan skill** di `skills/_bersama/` AveniaSTD,
  atau `skills/<kanal>/` bila gayanya khas satu kanal. Skill ditulis
  sebagai aturan yang bisa diperiksa: prinsip, larangan, dan
  pemeriksaan preflight, bukan esai kesan. Salinan global dipasang
  hanya bila Adryan memerintahkan.
- **Scene spec HyperFrames** untuk pilot: beat per kalimat, kata kunci,
  elemen jangkar, gerak dan easing tercatat, onset menempel kata VO,
  mengikuti kontrak artifact dan preflight AveniaSTD.
- **Laporan bedah** singkat: yang terukur, sistem yang ditemukan,
  yang sengaja tidak diambil dan alasannya.
- **Panen ke katalog Director**: setiap metafora visual dan teknik ilustrasi terukur frame yang ditemukan dari referensi wajib ditambahkan ke `skills/_bersama/director/reference/metafora.md` dan `skills/_bersama/director/reference/teknik-ilustrasi.md` (hanya sistem dan polanya, tanpa video mentah atau aset referensi).

Nama skill menyebut sistemnya, bukan nama kreator referensi.
Atribusi sumber inspirasi ditulis di dalam skill, bukan jadi merek.

## 5. Bandingkan, perbaiki satu batch, vonis mata

Bila bedah diteruskan jadi pilot render:

- Bandingkan pratinjau pilot dengan referensi pada maksimal empat
  momen kunci yang mewakili: hook, beat tengah terkuat, beat diam,
  penutup. Bandingkan sistemnya, kepadatan visual, skala teks,
  ritme, kontras, bukan kemiripan piksel.
- Perbaiki cacat yang jelas dalam satu batch perbaikan, lalu
  periksa ulang momen yang terdampak. Jangan berputar tanpa henti
  mengejar skor kemiripan; vonis akhir adalah mata dan telinga
  Adryan.
- Pisahkan dua vonis dalam laporan: vonis teknis, berkas utuh,
  spesifikasi, preflight dan QC terukur, dan vonis kreatif, apakah
  gayanya terasa benar. Render yang lulus teknis belum tentu lulus
  kreatif, dan sebaliknya.

## Larangan

- Menyalin teks, aset, logo, musik, suara, atau komposisi persis
  referensi; mempertahankan brand dan kata referensi apa adanya.
- Membangun sebelum mengukur, atau memilih representasi sebelum
  melihat referensi utuh.
- Mengisi bagian yang tidak terbaca dengan karangan; nyatakan
  celahnya dan dampaknya.
- Memasang alat atau mesin dari ekosistem referensi hanya karena
  referensinya memakainya. Implementasi AveniaSTD tetap HyperFrames murni.
- Generate berbayar tanpa persetujuan Adryan, termasuk untuk
  menambal bagian yang sebenarnya bisa dibawa kode native.

## Pemeriksaan hasil bedah

- Sumber, durasi, rasio, dan cara ukur tercatat; transkrip ada bila
  referensi bernarasi.
- Tiga lapisan terpisah jelas, atau dinyatakan tidak ada.
- Tiap aturan yang ditulis bisa diperiksa, ada larangan dan
  pemeriksaan preflight-nya.
- Tidak ada isi dan aset referensi yang tersalin; aset pengganti
  berlisensi tercatat.
- Keputusan representasi dan celah yang diketahui tertulis.

---

Metode pengukuran, pemilihan representasi, dan perbandingan momen
kunci di skill ini diadaptasi dengan parafrase dari skill
openmotion-recreate dan openmotion-video-to-template, proyek
OpenMotion (github.com/nexu-io/openmotion), lisensi Apache 2.0.
Mesin, templat, dan alat OpenMotion tidak dipakai; keluaran bedah
adalah skill dan scene spec HyperFrames AveniaSTD.

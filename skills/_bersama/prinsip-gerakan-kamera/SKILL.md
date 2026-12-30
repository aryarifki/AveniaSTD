---
name: prinsip-gerakan-kamera
description: Dua belas gerakan kamera hasil bedah video TikTok @digify.product (30 Des 2026) untuk AveniaSTD. Pan, tilt, dolly in/out, truck, pedestal, crane, orbit, whip pan, rack focus, dolly zoom, drone reveal, masing-masing dengan arti, rasa, pemakaian per beat, dan implementasi RAEA (2D dan 3D). Dipakai saat merancang kamera adegan; pasangan gerak-hemat dan animasi-karakter-bergerak.
---

# Prinsip Gerakan Kamera

Hasil bedah video TikTok @digify.product yang diberikan Adryan
30 Desember 2026: 41 detik, satu karakter 3D di satu lanskap,
dua belas gerakan kamera ditunjukkan berurutan dengan daftar
bernomor di layar yang terisi satu per satu. Kalimat kuncinya:
angle itu posisi kamera, yang membuat video terasa hidup adalah
gerakannya. Yang diambil daftar gerakannya dan cara menunjukkannya,
bukan karakter, aset, atau teks kreatornya.

Kamera terdaftar di scene spec dan brief terukur per beat, nama
gerakannya disebut bersama tujuannya, sama seperti prinsip karakter
di skill animasi-karakter-bergerak. Preflight memeriksa kamera
terdaftar; gerak kamera tanpa nama tidak bisa diaudit.

## Dua belas gerakan

### 1. Pan, kamera menoleh ke samping

Kamera diam di tempat, arah pandang berputar horizontal mengikuti
subjek atau menyapu pemandangan. Rasa: mengikuti, membuka ruang.
RAEA 3D: titik pandang `lookAt` bergerak horizontal, posisi kamera
tetap. RAEA 2D: seluruh lapisan latar bergeser berlawanan arah
dengan parallax antar lapisan.

### 2. Tilt, mendongak dari bawah ke atas

Arah pandang berputar vertikal, biasanya dari kaki ke wajah atau
dari tanah ke langit. Rasa: mengungkapkan tinggi, kagum, subjek
terasa besar.
RAEA 3D: `lookAt` bergerak vertikal. RAEA 2D: lapisan bergeser
vertikal, subjek masuk frame dari bawah.

### 3. Dolly in, kamera maju mendekat

Kamera bergerak fisik mendekati subjek, latar ikut membesar dengan
parallax nyata. Rasa: masuk ke momen, penekanan, ketegangan naik.
RAEA 3D: posisi kamera bergerak ke subjek sepanjang sumbu pandang.
RAEA 2D: skala adegan naik dari titik fokus, lapisan depan membesar
lebih cepat dari lapisan belakang. Beda dari zoom: dolly mengubah
perspektif, zoom hanya memperbesar gambar.

### 4. Dolly out, kamera mundur menjauh

Kebalikan dolly in: subjek mengecil, konteks terbuka. Rasa:
melepas, menyadari skala, penutup bab.
RAEA: sama seperti dolly in, arah berlawanan. Cocok mengakhiri beat
sebelum transisi atau membuka beat berikutnya.

### 5. Truck, bergeser menyamping

Kamera bergeser lateral sejajar subjek, arah pandang tetap. Rasa:
mengiringi perjalanan, dunia lewat di belakang subjek.
RAEA 3D: posisi kamera bergeser menyamping, `lookAt` mengikuti
subjek. RAEA 2D: latar bergeser, subjek tetap di tempat, parallax
lapisan menentukan kedalaman.

### 6. Pedestal, naik lurus ke atas

Kamera naik vertikal tanpa menoleh, sejajar subjek. Rasa: naik
kelas, dari detail ke keseluruhan, atau sebaliknya turun ke detail.
RAEA 3D: posisi kamera naik, `lookAt` tetap pada subjek. RAEA 2D:
lapisan turun dengan kecepatan berbeda per kedalaman.

### 7. Crane, terangkat tinggi dan melayang

Kamera terangkat jauh ke atas sambil bergerak, seperti derek film.
Rasa: megah, bebas, akhir yang membuka. Versi besar pedestal.
RAEA: posisi kamera naik jauh dan menjauh dengan kurva halus,
`lookAt` mengunci subjek sampai subjek jadi kecil di lanskap.

### 8. Orbit, memutari subjek

Kamera mengelilingi subjek yang diam, subjek tetap di tengah.
Rasa: memamerkan, memeriksa dari segala sisi, momen penting.
RAEA 3D: posisi kamera di lingkaran mengelilingi subjek, sudut dari
`ramp` ber-easing, `lookAt` mengunci subjek. RAEA 2D tidak punya
orbit sejati; ganti dengan subjek berputar atau latar berputar
berlawanan, dan akui bedanya di brief.

### 9. Whip pan, menoleh super cepat

Pan sangat cepat sampai gambar blur, dipakai sebagai transisi antar
adegan atau antar waktu. Rasa: energi, lompatan, komedi.
RAEA: pan 4–8 frame dengan smear atau blur arah pada puncaknya,
adegan baru masuk dari arah yang sama. Sepasang dengan smear frame
animasi-karakter-bergerak. Jangan dipakai dua kali berurutan.

### 10. Rack focus, fokus pindah dari depan ke belakang

Kamera diam, bidang fokus berpindah dari subjek depan ke subjek
belakang atau sebaliknya. Rasa: perhatian berpindah tanpa kamera
bergerak, dua hal terhubung dalam satu frame.
RAEA 3D: jarak fokus berubah halus, depth of field mengaburkan yang
tidak fokus. RAEA 2D: blur lapisan yang tidak fokus naik sementara
lapisan fokus menajam, tukar dalam 12–20 frame. Ini staging versi
kamera: satu fokus jelas, sisanya mengalah.

### 11. Dolly zoom, latar seolah membesar

Kamera dolly menjauh sambil zoom mendekat, atau sebaliknya: subjek
tetap sama besar, latar membesar atau menyusut aneh. Rasa: kaget,
dunia berubah, realisasi.
RAEA 3D: posisi kamera dan FOV bergerak berlawanan terkoordinasi,
ukuran subjek di frame dijaga tetap. RAEA 2D: skala subjek tetap,
skala latar berubah. Gerak khusus, satu kali per video maksimal,
untuk momen realisasi saja.

### 12. Drone reveal, terbang tinggi membuka pemandangan

Kamera naik dan mundur jauh sampai lanskap penuh terbuka, subjek
jadi titik kecil. Rasa: skala dunia, penutup besar, janji seri.
RAEA: crane yang diteruskan sampai frame penuh lanskap, subjek
tetap terbaca sebagai titik fokus. Cocok penutup episode panjang
dan pembuka yang langsung menunjukkan dunia.

## Aturan memakai

- Satu gerakan kamera per beat. Dua gerakan sekaligus hanya bila
  memang satu gerakan gabungan bernama, misalnya crane yang
  diteruskan jadi drone reveal.
- Gerakan kamera harus bermotif: mengikuti, mengungkapkan,
  menekankan, atau melepaskan. Kamera bergerak karena bosan adalah
  kebisingan; kamera diam yang dirancang adalah pilihan, sejalan
  beat diam gerak-hemat dan moving hold karakter.
- Semua gerakan ber-easing masuk dan keluar, tidak mulai dan
  berhenti mendadak, kecuali whip pan yang memang meledak.
- Kecepatan kamera mengikuti tempo narasi beat itu: beat tenang
  kamera pelan atau diam, beat tegang kamera mendekat atau
  memutari. Kamera tidak bergerak melawan kata yang sedang diucap.
- Subjek utama tidak keluar zona aman selama gerakan; periksa frame
  awal, tengah, dan akhir gerakan di pratinjau.
- Di brief, sebut nama gerakan dan tujuannya: "dolly in pelan ke
  wajah saat kata kunci diucap", bukan "kamera bergerak".

## Pasangan dengan skill lain

- Staging karakter dan rack focus kamera adalah prinsip yang sama
  di dua lapisan; pakai satu, jangan dua-duanya berebut fokus.
- Whip pan dan smear frame pasangan transisi cepat.
- Dolly in adalah exaggeration versi kamera: penekanan yang
  dilebihkan supaya terbaca.
- Drone reveal dan crane menutup episode seperti simpulan narasi
  menutup janji hook: membuka skala sesudah isi dibayar.

## Larangan

- Gerakan kamera tanpa nama dan motif di brief.
- Orbit dan dolly zoom dipaksakan di adegan 2D tanpa mengakui
  penggantinya.
- Kamera bergerak terus-menerus di semua beat sampai tidak ada
  beat diam; gerak tanpa diam tidak terasa bergerak.
- Menyalin karakter, lanskap, atau teks video referensi. Daftar
  gerakannya milik bersama, dunianya milik kanal kita.

## Pemeriksaan sebelum render (masuk preflight)

- Tiap beat menyebut gerakan kamera atau diam yang dirancang.
- Satu gerakan per beat, whip pan dan dolly zoom maksimal satu
  kali per video.
- Frame awal, tengah, akhir tiap gerakan diperiksa zona amannya.
- Gerakan 3D di adegan 2D punya pengganti yang diakui di brief.

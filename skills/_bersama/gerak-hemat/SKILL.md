---
name: gerak-hemat
description: Prinsip gerak hemat hasil bedah dua video @saungmedia (30 Des 2026) untuk rombak gaya AveniaSTD. Easing bukan linear, jeda antar elemen, antisipasi arah sebaliknya, dan keberanian membiarkan diam. Diimplementasikan dengan gerak bawaan RAEA (ramp, spring, mix), tanpa GSAP atau pustaka luar.
---

# Gerak Hemat

Hasil analisis dua video referensi @saungmedia yang diberikan Adryan
30 Desember 2026. Pesan kedua video itu sendiri adalah prinsipnya:
editan terlihat mahal bukan karena banyaknya efek, tetapi karena
editor tahu kapan membuat sesuatu bergerak dan kapan membiarkannya diam.
Skill ini mengubah pesan itu jadi aturan gerak yang bisa diperiksa.
Pasangan wajib skill poster-editorial-kinetik; berlaku juga untuk gaya
lain hasil rombakan selama Adryan tidak memutuskan lain.

Implementasi: RAEA murni. `ramp` untuk masuk/keluar ber-easing,
`spring` untuk membesar dan menetap, `mix` untuk interpolasi nilai.
Tanpa GSAP, ScrollTrigger, atau pustaka gerak luar, atas keputusan
Adryan 30 Desember 2026: RAEA berjalan sendiri dulu.

## Empat prinsip dari video referensi

### 1. Easing, jangan kecepatan yang sama

- Tidak ada objek bergerak dengan kecepatan konstan dari awal sampai
  akhir. Setiap gerak punya percepatan dan perlambatan: mulai pelan,
  cepat di tengah, menetap pelan, atau varian spring yang sedikit
  melewati lalu kembali.
- Linear hanya boleh untuk gerak latar yang memang mekanis dan
  dinyatakan sebagai pengecualian di scene spec.
- Jejak gerak (deretan lingkaran garis) boleh ditampilkan sebagai
  diagram saat beat-nya memang mengajarkan gerak; di beat biasa jejak
  tidak digambar.

### 2. Jeda antar elemen (stagger)

- Elemen yang muncul berkelompok tidak muncul serentak. Beri jeda
  kecil berurutan, elemen pertama memimpin, berikutnya menyusul
  beberapa frame kemudian, seperti deretan bentuk yang bangkit
  bergelombang.
- Jeda cukup terasa sebagai gelombang, tidak cukup lama untuk terasa
  menunggu. Urutan jeda mengikuti arah baca atau arah gerak beat.
- Kata dalam satu frasa juga berjenjang: pengantar dulu, kata kunci
  terakhir dan paling besar geraknya.

### 3. Antisipasi: gerakan awal ke arah sebaliknya

- Sebelum objek bergerak ke tujuannya, beri gerakan awal kecil ke arah
  sebaliknya: mundur sedikit sebelum meluncur, menyusut sebelum
  membesar, menunduk sebelum melompat.
- Antisipasi kecil dan cepat; fungsinya memberi tahu mata arah yang
  akan diambil, bukan jadi gerak kedua yang berebut perhatian.
- Berlaku juga untuk teks kata kunci: skala turun sedikit, lalu
  membesar menetap, bukan membesar monoton.

### 4. Diam adalah keputusan

- Setiap beat punya masa diam yang disengaja sesudah gerak selesai,
  cukup lama untuk membaca kata kunci dan mendengar kalimatnya habis.
- Minimal satu beat per video hampir sepenuhnya diam: satu ikon, satu
  kata kunci, ditahan. Diam di tengah video yang bergerak terasa mahal;
  gerak tanpa henti terasa murah.
- Diam visual sejalan dengan jeda narasi yang dirancang per episode:
  jeda suara dan jeda gerak dirancang bersama, bukan saling menimpa.

## Isi poin dari video referensi

Narasi video pertama adalah daftar tips agar motion graphic tidak kaku,
dan tiap poinnya adalah satu prinsip di atas. Urutan dan isi poinnya:

1. **Easing**: jangan biarkan objek bergerak dengan kecepatan yang
   sama. Atur percepatan dan perlambatannya supaya gerak terasa lebih
   smooth.
2. **Stagger**: jangan munculkan semua elemen secara bersamaan.
   Berikan sedikit jeda antar elemen supaya animasi terasa lebih
   dinamis.
3. **Anticipation**: sebelum objek bergerak ke arah tujuan, berikan
   sedikit gerakan awal ke arah sebaliknya.

Penutup video pertama: teknik sederhana ini membuat animasi terasa
lebih hidup; motion graphic yang bagus bukan soal banyaknya efek,
tetapi seberapa natural mengatur setiap gerakannya.

Narasi video kedua adalah tesis pendampingnya, bukan daftar poin:

- Editan terlihat mahal bukan karena banyaknya efek, tetapi karena
  editor tahu kapan membuat sesuatu bergerak dan kapan membiarkannya
  diam.
- Visual sederhana dengan komposisi tepat bisa lebih menarik daripada
  puluhan animasi berlebihan.
- Editing bukan soal banyaknya efek, tetapi seberapa kuat pesan yang
  disampaikan.

Daftar ini adalah contoh isi yang membayar janji hook-nya, sekaligus
kurikulum gerak baku gaya ini: easing, stagger, anticipation, lalu
diam. Video panduan kita boleh memakai kurikulum yang sama untuk
topik gerak, dan pola poinnya, label, larangan, perintah, rasa,
dipakai untuk topik lain.

## Aturan turunan

- Satu gerak utama per beat. Elemen lain diam atau bergerak sangat
  kecil sebagai pendukung. Kalau dua hal bergerak besar bersamaan,
  penonton tidak tahu harus melihat yang mana.
- Gerak mengikuti ucapan: elemen masuk pada onset kata yang
  menyebutnya, selesai sebelum kalimat berikutnya mulai.
- Transisi antar-beat membawa satu elemen lama menjadi elemen baru
  (lingkaran menyusut jadi titik, titik membesar jadi panggung),
  bukan potong kasar ke komposisi yang tidak berhubungan, kecuali
  potongan itu sendiri adalah punchline beat-nya.
- Zoom hanya untuk menekankan kata kunci atau masuk ke subjek;
  kamera tidak melayang tanpa alasan sepanjang beat.
- Durasi gerak masuk singkat dan tegas; yang lama adalah diamnya,
  bukan geraknya.

## Prinsip pengarahan gerak

- **Konsistensi lintas beat**: subjek, benda jangkar, dan elemen yang
  muncul di beberapa beat mempertahankan identitasnya, bentuk, warna,
  skala relatif, dan arah cahaya yang sama. Beat baru meneruskan
  keadaan akhir beat sebelumnya atau memutusnya dengan sengaja dan
  terbaca sebagai keputusan, bukan lompatan yang membingungkan.
  Elemen yang berubah peran, misalnya lingkaran menyusut jadi titik,
  berubah di depan mata penonton, tidak berganti diam-diam.
- **Tangga keputusan bahan**: urutkan cara membuat tiap elemen dari
  yang paling bisa dikendalikan. Pertama pakai ulang aset kita yang
  sudah berlisensi tercatat. Kedua gambar dengan kode native RAEA,
  teks, bentuk, diagram, kamera, dan gerak lapisan selalu kode.
  Ketiga gambar diam hasil generate yang digerakkan kode native.
  Terakhir, hanya bila tiga cara di atas tidak sanggup, klip generate,
  dan itu pun lewat gerbang persetujuan biaya Adryan. Generate tidak
  pernah menggantikan struktur gerak yang sudah dirancang; ia hanya
  mengisi bagian yang kode tidak bisa buat, misalnya foto subjek.
- **Relasi suara dan gambar**: suara ikut bercerita, bukan tempelan.
  Titik jangkar suara, onset kata kunci, jeda VO, bunyi masuk elemen,
  dirancang bersama beat-nya dan diperiksa dari dua arah, dari gambar
  ke suara dan suara ke gambar. Backsound mengikuti bab dan emosi
  beat; SFX menandai peristiwa gerak yang benar terjadi di layar.
- **Perubahan yang terbaca**: tiap beat penting dirumuskan sebagai
  perubahan keadaan yang menghasilkan pemahaman atau rasa tertentu.
  Kalau beat hanya memindah, memperbesar, dan memudarkan elemen tanpa
  menunjukkan hubungan baru, beat itu penataan ulang, bukan gerak
  yang bercerita, dan harus dirancang ulang.
- **Uji risiko terbesar dulu**: sebelum render penuh, buat sampel
  pendek yang memuat gerak paling berisiko beserta konteks beat
  sebelum dan sesudahnya, termasuk serah terima antar-beat. Sampel
  yang membongkar masalah struktur diperbaiki di susunannya, bukan
  dipoles easing-nya. Sesudah render, periksa dari yang besar ke
  kecil: ungkapan dan struktur, lalu ritme, terakhir detail gerak.
  Berhenti saat sudah memenuhi brief, jangan menambah efek tanpa
  henti.
- **Jangan dipaksa templat**: tidak ada kuota jumlah beat, durasi per
  beat, atau kewajiban transisi. Diam, potong keras, dan perubahan
  bentuk menerus semuanya sah bila isinya menuntut. Keseragaman yang
  dijaga adalah identitas kanal dan logika geraknya, bukan kecepatan
  dan easing yang sama untuk semua benda.

## Larangan

- Gerak linear monoton, gerak serentak berkelompok tanpa jeda,
  objek masuk tanpa antisipasi padahal arahnya penting.
- Semua elemen bergerak terus-menerus (melayang, berdenyut, berputar)
  sebagai pengisi kekosongan.
- Efek yang tidak melayani kata kunci beat: kilau, partikel, guncangan
  layar, putaran penuh, kecuali beat-nya memang tentang itu.
- Menambah pustaka gerak luar untuk mengejar efek; bila gerak bawaan
  RAEA tidak sanggup, catat sebagai temuan pilot, jangan diam-diam
  memasang alat lain.

## Pemeriksaan sebelum render (masuk preflight)

- Tiap gerak utama tercatat easing-nya di scene spec; tidak ada linear
  tanpa pengecualian tertulis.
- Kelompok elemen punya jeda berurutan tercatat, bukan onset sama.
- Gerak arah penting punya antisipasi tercatat.
- Tiap beat punya masa diam sesudah gerak, dan ada minimal satu beat
  diam yang ditahan.
- Tepat satu gerak utama per beat; onset gerak menempel onset kata VO.
- Subjek dan elemen jangkar konsisten identitasnya lintas beat;
  bahan tiap elemen mengikuti tangga keputusan, kode native dulu.
- Titik jangkar suara dan gambar dirancang bersama dan diperiksa
  dua arah.

---

Sebagian prinsip pengarahan di skill ini diadaptasi dengan parafrase
dari skill openmotion-director, proyek OpenMotion
(github.com/nexu-io/openmotion), lisensi Apache 2.0. Mesin dan alat
OpenMotion tidak dipakai; implementasi tetap RAEA murni.

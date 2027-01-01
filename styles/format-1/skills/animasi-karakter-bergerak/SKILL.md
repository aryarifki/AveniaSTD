---
name: animasi-karakter-bergerak
description: Delapan prinsip animasi karakter bergerak hasil bedah video TikTok @nard.journal (30 Des 2026) untuk AveniaSTD. Anticipation, arcs, secondary action, timing, exaggeration, staging, smear frame, moving hold, masing-masing dengan cara implementasi HyperFrames + GSAP. Dipakai saat karakter atau maskot bergerak di adegan; pasangan skill gerak-hemat.
---

# Animasi Karakter Bergerak

**Cakupan: Format 1 `karakter`, dan karakter/maskot di format lain bila ada.** Skill ini tinggal di folder gaya `karakter` karena mengatur tubuh karakter, pose, dan reaksi — bukan aturan poster atau data. Aturan mekanis lintas format (angka gerak, rig kamera, kontrak storyboard, SFX) tetap di `skills/_bersama/`.

Hasil bedah video TikTok @nard.journal yang diberikan Adryan
30 Desember 2026: panduan 58 detik, satu maskot yang sama ditunjukkan
tanpa dan memakai delapan prinsip animasi karakter, narasi per prinsip
label, contoh gerak, lalu rasa hasilnya. Delapan prinsip ini turunan
prinsip animasi klasik; yang diambil isinya dan cara menunjukkannya,
bukan aset, karakter, atau teks kreatornya. Implementasi **HyperFrames
native (SVG/DOM + GSAP timeline ter-seek deterministik lewat `hf-seek`)**.

Dua prinsip sudah hidup di skill gerak-hemat dan tidak diduplikasi di
sini: easing (slow in/out) dan stagger. Skill ini khusus tubuh
karakter: pose, lintasan, berat, dan reaksi.

## Delapan prinsip

### 1. Anticipation, ancang-ancang sebelum gerak utama

Karakter jongkok dulu baru lompat, menarik tangan ke belakang dulu
baru melempar. Tanpa ancang-ancang gerak terasa lemah dan mengejutkan
tanpa tenaga; dengan ancang-ancang penonton membaca niat dan tenaga.
Cocok buat lompat, lempar, pukul, lari mulai.
HyperFrames/GSAP: pose ancang-ancang 4–8 frame, skala Y menyusut 0,85–0,92 dengan
`spring`, lalu lepas ke gerak utama. Arah ancang-ancang berlawanan
arah tujuan, sejalan prinsip antisipasi gerak-hemat.

### 2. Arcs, lintasan melengkung

Gerak alami mengikuti lengkung, bukan garis lurus robotik: lompatan
membentuk parabola, lemparan melengkung, kepala menoleh lewat busur.
Garis lurus hanya untuk benda mekanis.
HyperFrames/GSAP: posisi dihitung dari kurva kuadratik dua titik ujung dan satu
titik kontrol, parameter dari `ramp` ber-easing. Titik kontrol
menentukan tinggi lengkung; jangan menginterpolasi X dan Y lurus
secara terpisah tanpa lengkung.

### 3. Secondary action, gerak kecil pendukung

Karakter jalan sambil bersiul, rambut atau antena bergoyang mengikuti
langkah, tangan berayun kecil. Gerak utama tetap jalan; gerak kedua
memberi karakter dan kehidupan, tidak berebut perhatian.
HyperFrames/GSAP: elemen pendukung bergerak dengan fase bergeser 2–4 frame dari
gerak utama dan amplitudo jauh lebih kecil. Bila gerak kedua lebih
menarik dari gerak utama, kecilkan atau buang.

### 4. Timing, jumlah frame menentukan berat

Benda sama, frame sedikit terasa ringan dan cepat, frame banyak
terasa berat dan lambat. Di video referensi perbandingannya ekstrem,
hitungan frame satu digit lawan puluhan frame untuk jarak yang sama.
HyperFrames/GSAP: tentukan durasi gerak dalam frame pada 30fps sebelum render,
catat di scene spec. Patokan awal: reaksi ringan 6–10 frame, gerak
biasa 12–20 frame, benda berat atau sedih 24–40 frame. Timing salah
tidak bisa diperbaiki easing.

### 5. Exaggeration, reaksi dilebihkan supaya terbaca

Kaget, senang, dan kecewa dilebihkan dari realistis: mata membesar,
badan melompat kecil, pose ekstrem ditahan sesaat. Di layar ponsel,
reaksi realistis tidak terbaca; reaksi berlebihan terbaca dari jauh.
HyperFrames/GSAP: skala dan pose reaksi 1,3–1,8 kali gerak wajar, overshoot
`spring` melewati pose akhir lalu menetap, tahan pose ekstrem
3–6 frame sebelum kembali. Berlebihan di reaksi, bukan di semua gerak.

### 6. Staging, satu fokus jelas, sisanya mengalah

Di adegan ramai, satu karakter jadi fokus: yang lain diredupkan,
dijauhkan, atau dibekukan, mata penonton langsung ke yang penting.
Cocok buat adegan ramai dan iklan.
HyperFrames/GSAP: elemen non-fokus turun opacity dan saturasi, fokus naik skala
atau kena sorotan cahaya. Satu fokus per beat, sejalan aturan satu
gerak utama gerak-hemat dan satu kata kunci poster-editorial-kinetik.

### 7. Smear frame, badan ditarik di frame tercepat

Saat gerak paling cepat, badan karakter ditarik memanjang searah
gerak selama 1–2 frame saja, lalu kembali normal. Memberi rasa
kecepatan tanpa blur yang mahal.
HyperFrames/GSAP: skala searah gerak 1,5–2,5 kali selama 1–2 frame pada puncak
kecepatan, boleh ditambah satu-dua salinan hantu ber-opacity rendah
di belakangnya. Lebih dari 2 frame terasa cacat, bukan cepat.

### 8. Moving hold, pose ditahan tapi tetap hidup

Pose akhir ditahan, tetapi karakter masih bergerak sedikit: napas
naik-turun, mata berkedip, antena bergoyang pelan. Tanpa itu karakter
terasa patung; dengan itu diam pun hidup. Cocok buat karakter yang
sedang menunggu atau mendengarkan.
HyperFrames/GSAP: osilasi kecil amplitudo 1–3 piksel skala 1080, periode
1,5–2,5 detik, kedip tiap 2–4 detik. Moving hold adalah bentuk
karakter dari beat diam gerak-hemat: diam yang dirancang, bukan
frame yang lupa digerakkan.

## Cara menunjukkan dan menyebut prinsip

- Di brief dan scene spec, sebut nama prinsipnya bersama geraknya,
  bukan hanya geraknya: "karakter lompat, anticipation sebelum
  loncat, lintasan arc, mendarat ke moving hold". Nama prinsip adalah
  kontrak yang bisa diperiksa preflight, gerak tanpa nama tidak bisa
  diaudit.
- Saat membuktikan gaya baru, tunjukkan tanpa dan pakai dalam satu
  adegan atau dua beat berurutan, karakter sama, gerak sama, satu
  prinsip beda. Perbandingan itu yang membuat vonis mata Adryan
  cepat dan adil.
- Satu beat karakter maksimal dua prinsip menonjol. Delapan prinsip
  sekaligus dalam satu gerak menghasilkan kekacauan, bukan kehidupan.

## Konsistensi karakter

- Karakter yang sama di semua beat: bentuk, warna, proporsi, dan
  aksesoris tidak berubah antar pose. Yang berubah pose dan ekspresi.
- Pose kunci digambar atau dibangun dulu (ancang-ancang, puncak,
  mendarat, reaksi), gerak di antaranya diinterpolasi mesin.
  Pose kunci yang lemah tidak diselamatkan interpolasi yang halus.
- Ekspresi dibaca dari mata dan mulut dulu; badan mengikuti.

## Adaptasi transisi & properti Format 1 (merujuk `katalog-transisi` & `gerak-hemat`)

Delapan transisi bersama (`liquid_wave_flood`, `spill_wipe`, `split_curtain`, `ring_iris`, `slash_wipe`, `zoom_portal`, `contrast_cut`, `flash_blur`) dan aturan transisi bersih merujuk langsung ke **`skills/_bersama/katalog-transisi/SKILL.md`**. Warna, karakter, syal teal, dan latar navy tetap milik Format 1 (tidak naik ke skill bersama).

- **Iris panggung navy & *carry-over horizon***: lingkaran sorot atau tanah navy menyusut lalu iris navy dalam mengembang (`14–17 frame`), atau garis tanah navy bertahan sebagai lapisan terpisah melintasi cut membentuk panggung baru. Saat iris menutup/selesai membuka, beat lama **wajib** di-`set` ke `autoAlpha: 0, visibility: "hidden"` (tidak ada sisa karakter/properti beat lama di frame beat baru).
- **Properti *swap* / *flip* berpasangan reaksi**: saat properti (dompet/slip) bertukar posisi (`Card Priority Swap 12f`) atau membalik status (`ScaleX/3D Flip 10–14f`), karakter memberi *secondary action* (`2–4 frame` tertunda) dan *exaggeration* (`1.3–1.8x`); kartu/properti yang tertutup di balik flip memakai `backface-visibility: hidden` dan `z-index` eksplisit.
- **Swarm koin & *threshold spark***: koin-koin primitif navy/krem berkumpul atau mengalir (`16–24 frame`, seed deterministik) lalu berhenti total saat hold; percikan radial krem koin (`6–8 frame`) hanya muncul saat melewati ambang batas, lalu di-`set` `autoAlpha: 0` tanpa gelembung/partikel bergerak di masa hold.

## Larangan

- Gerak lurus tanpa lengkung untuk makhluk hidup, lompat tanpa
  ancang-ancang, reaksi realistis yang tidak terbaca di ponsel.
- Smear lebih dari 2 frame, moving hold beramplitudo besar sampai
  terasa gelisah, secondary action yang mengalahkan gerak utama.
- Menyalin karakter, aset, atau teks video referensi. Prinsipnya
  milik bersama, karakternya milik kanal kita.
- Menambah pustaka gerak luar di luar GSAP; semua prinsip di atas bisa dibangun
  dari timeline GSAP dan primitif HyperFrames.

## Pemeriksaan sebelum render (masuk preflight)

- Tiap gerak karakter di scene spec menyebut prinsip yang dipakai.
- Lompat/lempar/pukul punya anticipation tercatat; lintasan makhluk
  hidup melengkung tercatat titik kontrolnya.
- Timing tiap gerak tercatat dalam frame dan sesuai berat yang
  dimaksud.
- Pose ditahan memakai moving hold, bukan frame beku, kecuali beat
  diam memang dirancang beku.
- Satu fokus staging per beat; smear maksimal 2 frame.

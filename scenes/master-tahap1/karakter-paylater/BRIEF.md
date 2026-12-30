# Brief — Master Tahap 1 Karakter: Paylater Bukan Uang Tambahan

- Kanal: jaritangan · Akun: instagram-jaritangan.studio · Gaya: karakter
  (gaya resmi hasil pilot tahap 1, templat `scenes/pilot-tahap1/karakter/`)
- Profil narasi: psikologi uang, orang kedua, hangat dan menusuk pelan,
  contoh dompet sehari-hari
- Janji hook: paylater terasa seperti uang tambahan, padahal itu gaji
  bulan depan; cek total bayarnya dan tunda sampai besok pagi bila ragu.
- Perubahan penonton: dari menganggap paylater uang tambahan menjadi
  melihatnya sebagai gaji bulan depan, lalu mengecek total dan menunda
  keputusan saat ragu.

## Spesifikasi persis

- Resolusi: 1080x1920 · fps: 30
- Durasi target: 30 detik = tepat 900 frame
- Audio: sample rate 48000 Hz, tepat 1440000 sampel per kanal pada
  spesifikasi. VO Orus generate ditangani induk; master render ini
  TANPA audio, jadi QC audio diperkirakan gagal dan dilaporkan apa
  adanya; tidak ditambah trek diam. Kontrak berkas VO di
  `00_plan/naskah-beat.json`, `teks-ucap.txt`, `catatan-pengarahan.md`;
  `01_audio/vo-mentah.wav`, `vo-final.wav`, `alignment.json` TIDAK
  dibuat di pekerjaan ini.
- Suara VO: Orus (Gemini TTS) · Backsound: tidak ada pada master ini

## Karakter dan props

Karakter gaya resmi pilot: badan bulat krem/kuning koin, mata besar,
pipi, antena berujung bintang kecil, lengan/kaki kapsul, syal teal.
Latar navy dalam, tanah, koin-koin. Props paylater primitif RAEA baru:
kartu tanpa merek, kalender, tagihan kertas, kursor klik, kaca
pembesar, matahari pagi. Teks aman x 86-994, y 288-1536.
Contoh angka di layar berlabel "Contoh": Rp600rb, 3 x Rp210rb =
Rp630rb (contoh ilustrasi, bukan tarif produk; hitungan di kartu ide).

## Segmen

| Mulai | Akhir | Teks layar / narasi | Kata kunci | Prinsip gerak/karakter |
|---|---|---|---|---|
| 0 | 5 | Paylater terasa seperti uang tambahan. | tambahan | anticipation, staging, arcs, exaggeration: karakter jongkok (anticipation) lalu lompat masuk parabola (arcs), mata membesar senang (exaggeration); kartu paylater primitif melayang kanan, tiga koin stagger di atasnya |
| 5 | 10 | Padahal itu gajimu bulan depan. | depan | arcs, secondary-action, timing: kalender primitif kanan; koin gaji melengkung (arcs titik kontrol atas) masuk kalender, tanda tanggal membesar spring; antena/syal secondary action fase bergeser |
| 10 | 15 | Sekali klik, tagihannya datang belakangan. | belakangan | timing, smear-frame, exaggeration: kursor primitif menekan kartu (ring klik), jeda, lalu tagihan kertas meluncur masuk lambat berat 27 frame (timing), smear frame 367-368; mata kaget exaggeration |
| 15 | 20 | Cek dulu total bayarnya, bukan cicilannya. | total | staging, moving-hold, timing: tagihan besar kanan jadi satu fokus (staging), kaca pembesar primitif menyapu pelan, contoh ilustrasi berjenjang stagger: Contoh Rp600rb, 3 x Rp210rb, = Rp630rb; karakter menunjuk, moving hold napas/kedip |
| 20 | 25 | Kalau ragu, tunda sampai besok pagi. | besok | moving-hold, secondary-action, arcs: kalender kanan, matahari primitif naik melengkung (arcs) jadi pagi, tanda tanggal membesar; karakter tangan terangkat menahan, moving hold napas/kedip, dolly in skala panggung naik halus |
| 25 | 30 | Utang yang sadar lebih ringan dijaga. | sadar | anticipation, arcs, exaggeration: karakter jongkok anticipation lalu lompat menangkap koin lewat arcs, senang exaggeration; kartu rapi di tanah kanan dengan tanda centang teal, dolly out |

Segmen berurutan tanpa celah, menutup 0-30 detik; interval frame
setengah terbuka [0,150) sampai [750,900) di scene-spec.json.
Kamera: diam terancang beat 1-4, dolly in beat 5, dolly out beat 6.

## Larangan eksplisit

- label internal, nomor segmen, nama prinsip, atau istilah produksi di teks layar.
- janji kaya, rekomendasi produk/layanan paylater tertentu, atau sinyal beli/jual.
- nama merek paylater dan tarif produk nyata; angka hanya contoh ilustrasi berlabel.
- maskot atau aset kanal lama di luar karakter gaya resmi hasil pilot; props wajib primitif RAEA.
- publish ke platform mana pun sebelum persetujuan Adryan.
- catatan pengarahan ikut terkirim sebagai teks ucap VO.

## Aset dan lisensi

| Berkas | Sumber | Lisensi |
|---|---|---|
| dibuat-di-raea (karakter, kartu, kalender, tagihan, kursor, kaca pembesar, matahari, koin primitif) | dibuat-sendiri | milik sendiri |
| scenes/master-tahap1/karakter-paylater/adegan.tsx | dibuat-sendiri | milik sendiri |

## Kriteria verifikasi akhir

- Jumlah frame persis 900; resolusi 1080x1920; 30fps; durasi 30 detik.
- Peak/RMS audio sesuai brief.json bila ada audio; master tanpa audio
  dilaporkan gagal pada QC audio, bukan ditambal trek diam.
- Keyframe tiap segmen diperiksa mata, teks layar bersih label internal,
  teks di zona aman x 86-994, y 288-1536.
- Freezedetect: moving hold mencegah beku total; durasi beku terpanjang
  dilaporkan.
- Status mesin (preflight/QC) terpisah dari persetujuan Adryan: PENDING.

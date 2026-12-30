# Brief — Pilot Format 1: Gaji Masuk, Kok Cepat Habis?

- Kanal: jaritangan · Akun: instagram-jaritangan.studio · Gaya: pilot-format1-karakter
- Janji hook: gaji cepat habis bukan karena kecil, tapi bocor dari jajan
  kecil yang sering, dan bisa dijaga dengan mencatat serta menunda.
- Perubahan penonton: dari menyalahkan besar gaji menjadi melihat bocor
  kecilnya dan punya dua langkah menjaga uang.

## Spesifikasi persis

- Resolusi: 1080x1920 · fps: 30
- Durasi target: 30 detik = tepat 900 frame
- Audio: sample rate 48000 Hz, tepat 1440000 sampel per kanal pada
  spesifikasi. Pilot ini TANPA VO/audio, jadi QC audio diperkirakan
  gagal dan dilaporkan apa adanya; tidak ditambah trek diam.
- Suara VO: tidak ada pada pilot ini · Backsound: tidak ada

## Karakter

Karakter baru dari primitif RAEA (div/bentuk), bukan maskot/aset lama:
badan bulat krem/kuning koin, mata besar, pipi, antena berujung bintang
kecil, lengan/kaki kapsul, syal teal. Latar navy dalam, tanah, koin-koin.
Konsisten di semua segmen. Teks aman x 80-1000, y 140-1650.

## Segmen

| Mulai | Akhir | Teks layar | Kata kunci | Prinsip gerak/karakter |
|---|---|---|---|---|
| 0 | 5 | Gaji masuk, kok cepat habis? | habis | anticipation jongkok sebelum lompat masuk, arcs parabola, staging satu fokus, exaggeration kaget |
| 5 | 10 | Bukan gajinya yang kecil. | kecil | koin menetes bocor, secondary action antena bergoyang fase bergeser, timing tetes |
| 10 | 15 | Bocornya dari jajan kecil yang sering. | sering | arcs koin melengkung keluar ke gelas/tas belanja primitif, smear frame 1-2 frame pada satu koin |
| 15 | 20 | Catat dulu sebelum bayar. | bayar | buku catatan+pensil primitif, timing koin berat lambat 36 frame, moving hold |
| 20 | 25 | Tunda 10 menit: butuh atau ingin? | ingin | moving hold napas+kedip, gelembung pikiran, kamera dolly in skala panggung naik halus |
| 25 | 30 | Uang aman karena dijaga. | dijaga | anticipation, arcs menangkap koin, exaggeration senang, kamera dolly out membuka; teks kecil "Simpan buat akhir bulan." |

Segmen berurutan tanpa celah, menutup 0-30 detik.

## Larangan eksplisit

- Label internal, nomor segmen, nama prinsip, atau istilah produksi di layar.
- Janji kaya, rekomendasi produk, atau sinyal beli/jual.
- Maskot/aset kanal lama; karakter wajib baru dari primitif RAEA.
- VO/trek audio dan publish pada pilot ini.

## Aset dan lisensi

| Berkas | Sumber | Lisensi |
|---|---|---|
| dibuat-di-raea (karakter, koin, gelas, tas, buku, pensil primitif) | dibuat-sendiri | milik sendiri |
| scenes/pilot-tahap1/format1/adegan.tsx | dibuat-sendiri | milik sendiri |

## Kriteria verifikasi akhir

- Jumlah frame persis 900; resolusi 1080x1920; 30fps; durasi 30 detik.
- Peak/RMS audio sesuai brief.json bila ada audio; pilot tanpa audio
  dilaporkan gagal pada QC audio, bukan ditambal trek diam.
- Keyframe tiap segmen diperiksa mata, teks layar bersih label internal,
  teks di zona aman.
- Freezedetect: moving hold mencegah beku total; durasi beku terpanjang
  dilaporkan.

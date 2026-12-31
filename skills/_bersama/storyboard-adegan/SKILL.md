---
name: storyboard-adegan
description: Storyboard adegan RAEA dua kanal AveniaSTD yang sama persis dengan yang dirender. Skema beat terstruktur rentang frame setengah terbuka, jangkar kata, teks layar persis, kamera dan prinsip gerak bernama, zona aman berangka, sampel sebelum render penuh, status mesin terpisah dari vonis mata Adryan. Dipakai di workflow 03-05 sesudah brief terukur lulus.
---

# Storyboard Adegan

Basis rancangan: struktur agent lain yang dibandingkan 30 Desember
2026, dibersihkan atas keputusan Adryan 31 Desember 2026 menjadi dua
kanal dan tanpa aturan produksi lama. Storyboard adalah scene spec
yang dirender, bukan gambar janji yang berbeda dari hasil.

Masukan: brief terukur lulus preflight, naskah beat, alignment kata
bila ada VO. Keluaran: `00_plan/scene-spec.json` dan adegan RAEA di
artifact episode, workflow 03-05, kontrak artifact `00_plan` sampai
`05_publish` sesuai docs/ARTIFACT.md.

## Skema beat terstruktur

Tiap beat di scene spec field minimal:

```json
{
  "id": "b1", "in_frame": 0, "out_frame": 150,
  "in_sample": 0, "out_sample": 240000,
  "word_anchor": {"first": "", "last": ""},
  "screen_text": "", "keyword": "",
  "layout": "", "camera": {"move": "", "purpose": ""},
  "motion_principles": [""], "transition": "",
  "safe_zone": {"x_min": 0, "x_max": 0, "y_min": 0, "y_max": 0},
  "audio_cue": "", "assets": [{"path": "", "source": "", "license": ""}],
  "fact_refs": [""], "verify": [""]
}
```

- Rentang frame interval setengah terbuka `[in_frame, out_frame)`:
  beat berikutnya mulai tepat di `out_frame` beat ini, tanpa celah
  dan tanpa tumpang tindih. Beat terakhir berakhir tepat di frames
  brief.
- Rentang sampel mengikuti brief persis: frames tepat durasi kali
  fps dan audio_samples tepat durasi kali sample rate. Konversi
  sampel ke frame dinyatakan, tidak dibulatkan untuk menoleransi
  audio tidak pas; selisih adalah GAGAL.
- `word_anchor` mengikat beat ke kata pertama dan terakhir alignment
  sebenarnya bila ada VO; tanpa VO, jangkar ke segmen brief.
- `screen_text` persis yang tampil. Label beat, segmen, nomor
  internal, nama prinsip, dan istilah produksi dilarang tampil.
- `fact_refs` menunjuk jangkar fakta kartu ide; klaim
  `PERLU VERIFIKASI` tidak tampil sebagai teks atau angka.
- `verify` kriteria per beat yang bisa diperiksa pada keyframe dan
  sampel.

Parameter primitif dan shader hidup di adegan RAEA, bukan disalin
ke storyboard; storyboard menyebut gerak dan maksudnya, scene spec
tetap sumber yang dirender.

## Gerak dan kamera bernama

- Gerakan kamera disebut namanya dan motifnya mengikuti skill
  prinsip-gerakan-kamera: mengikuti, mengungkapkan, menekankan,
  atau melepaskan. Diam yang dirancang dinyatakan sebagai diam.
- Prinsip gerak dan karakter disebut namanya mengikuti gerak-hemat
  dan animasi-karakter-bergerak; maksimal dua prinsip menonjol per
  beat, satu gerak utama.
- Transisi antar beat dirancang sebagai perpindahan elemen, bukan
  potongan tanpa alasan; whip pan dan efek khusus seperlunya,
  tercatat di beat.
- Isyarat audio per beat wajib terisi dari rancangan narasi skill
  perancang-vo-narasi: mood dan dinamika backsound bab itu, titik
  SFX pada kata/ilustrasi beat itu, level relatif terhadap VO.
  Beat tanpa isyarat audio dinyatakan hening yang dirancang, bukan
  kosong karena lupa.
- Variasi gerak wajib dirancang di storyboard, bukan seragam satu
  video: mode masuk kata dan elemen dirotasi antar beat, jurus
  keluar beat dirotasi (susut naik/jatuh/dasar/hilang, geser
  kiri/kanan) dengan desaturasi dan blur ringan di jeda akhir beat,
  dua beat berurutan tidak berbagi arah masuk dominan atau jurus
  keluar yang sama. Penempatan teks dan visual bervariasi antar
  beat mengikuti ruang negatif, tidak monoton satu titik. Lapisan
  pendukung keluar sekeluarga arah dengan blok beat-nya, dan elemen
  lama boleh berlanjut menjadi elemen beat berikutnya supaya
  transisi cair. Aturan rinci per gaya hidup di
  `channels/<kanal>/styles/`.
- Gaya visual mengikuti gaya resmi kanal di
  `channels/<kanal>/styles/`; gaya yang belum lulus pilot bervonis
  mata Adryan dinyatakan pilot, bukan dianggap resmi.

## Zona aman berangka

Teks dan subjek utama di dalam zona aman platform tujuan, dinyatakan
berangka di scene spec, bukan perkiraan. Patokan awal vertikal
1080x1920: margin samping 8% lebar, atas 15% tinggi, bawah 20%
tinggi, disesuaikan dan dicatat bila platform atau gaya menuntut
lain. Preflight memeriksa elemen terhadap angka itu.

## Sampel sebelum render penuh

Sampel dipilih ditentukan, bukan acak: beat hook, beat terpadat,
beat penutup, dan klip gerak terkompleks. Sampel diperiksa sebagai
penonton pada ukuran ponsel: teks terbaca, anatomi dan konsistensi
karakter, zona aman, transisi. Vonis sampel bukan persetujuan
cacat di bagian lain.

Dua keluarga status tidak dicampur: status mesin preflight
`LULUS` / `GAGAL` / `TIDAK BISA DIPERIKSA`, dan vonis mata Adryan
`PENDING` / `APPROVED` / `REJECTED`. Render penuh menunggu preflight
lulus dan sampel APPROVED.

## Sampul dan metadata

Slot sampul dan draf metadata ditentukan sejak storyboard: frame
atau adegan sampul, judul, dan teks sampul persis, supaya tidak
dikejar sesudah render. Metadata final dan posting menunggu
persetujuan Adryan di workflow 07.

## Aset dan larangan

- Setiap aset, termasuk font, lisensinya tercatat per berkas sebelum
  render; aset berbayar butuh persetujuan Adryan.
- Dilarang storyboard yang berbeda dari adegan render, beat tanpa
  rentang frame, teks layar berisi label internal, daftar poin
  sebagai panggung utama, klaim belum terverifikasi tampil, dan
  mengubah `05_publish` yang sudah terbit.
- Pemeriksaan sebelum render: skema beat lengkap, rentang menutup
  frames brief persis, kamera dan prinsip bernama, zona aman
  berangka lulus, aset berlisensi, sampel APPROVED.

## Durasi menyesuaikan isi

Keputusan Adryan 31 Desember 2026: durasi tidak ditetapkan angka
tetap. Jumlah beat storyboard mengikuti isi: satu beat per gagasan
yang benar-benar ada di naskah, hook, tiap poin dan contohnya,
simpulan, CTA. Beat tidak ditambah untuk memanjangkan dan tidak
digabung untuk memendekkan mengejar angka. Rentang frame brief
diturunkan dari durasi isi itu dan alignment VO final. Storyboard
konten master siap unggah wajib menunjukkan keutuhan isi pada
daftar beat-nya sebelum render; daftar beat yang lebih miskin dari
pilot tanpa alasan isi dinyatakan di storyboard adalah tanda isi
belum utuh.

## Koreografi morph poster-kinetik

Untuk gaya poster-kinetik, storyboard wajib merancang koreografi
morph, bukan hanya mode masuk/keluar: subjek visual berbeda dan
bermakna tiap beat, elemen lama berubah bentuk/posisi/skala menjadi
elemen baru, lingkaran jangkar bertransformasi fungsi antar beat,
teks berpindah posisi dan ukuran mengikuti ucapan, garis lengkung
penghubung antar subjek dan kata kunci. Transisi pudar grup sebagai
perpindahan utama dilarang untuk gaya ini. Rincian mengikat ada di
`channels/jaritangan/styles/poster-kinetik/README.md`.

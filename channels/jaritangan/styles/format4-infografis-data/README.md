# Gaya Format 4 Infografis Data — jaritangan

**Vonis: LULUS**, Adryan, 30 Desember 2026 23.44 WIB. Pengganti resmi
Format 4 infografis Wealthnest. Pilot tahap 1 tanpa VO; perkaya menyusul.

## Rujukan pilot

- Scene: `scenes/pilot-tahap1/format4/` (BRIEF.md, brief.json, adegan.tsx)
- Pilot: jajan kecil jadi dana darurat, 1080x1920, 30fps, 30 detik,
  tepat 900 frame, tanpa VO.
- Skill dipakai: `gerak-hemat`, `narasi-panduan-singkat`,
  `animasi-karakter-bergerak` (moving hold, anticipation).

## Ciri gaya (dari brief pilot)

- Latar hijau tua dalam #0c2b26, aksen kuning koin, krem, satu aksen
  coral. Angka besar format Indonesia titik ribuan. Teks aman
  x80-1000, y140-1650.
- Data digambar sebagai adegan dinamis, bukan PPT statis: batang hari dan
  bulan stagger, garis akumulasi naik, toples terisi 12 lapisan,
  penghitung angka bergerak, beat diam singkat sesudah angka final.
- Angka konsisten dan bisa diaudit: Rp20.000/hari x 20 hari =
  Rp400.000/bulan x 12 = Rp4.800.000/tahun.
- Label "Contoh ilustrasi, bukan data survei" tampil di segmen data.

## Aturan terkunci dari pilot

- Data contoh ilustrasi dilarang diklaim sebagai data survei atau fakta
  lapangan; label sumber wajib tampil.
- Infografis statis gaya presentasi tanpa gerak data dilarang.
- Label beat, segmen, nomor internal dilarang di teks layar.
- Janji kaya atau rekomendasi produk dilarang.
- Brief terukur lulus preflight sebelum render; QC angka sesudah render.

## Antrean perkaya (vonis Adryan 30 Des 2026)

- Custom font: belum dipilih. Font masuk hanya dengan lisensi tercatat
  per berkas di registri aset, vonis mata Adryan pada sampel.
- Animasi transisi antar beat: belum dirancang. Dirancang memakai
  `prinsip-gerakan-kamera` dan `gerak-hemat`, elemen data lama menjadi
  elemen data baru, sampel sebelum render penuh.

# Gaya Infografis Data — jaritangan

> **Format 4** · kanal `jaritangan` · gaya `infografis-data`
> Folder `styles/format-4/` · skill gaya `skills/infografis-data-kinetik/` · brand `BRAND.md`

**Vonis: LULUS**, Adryan, 30 Desember 2026 23.44 WIB.

## Rujukan pilot

- Scene contoh tidak disimpan di repo (keputusan Adryan 31 Des 2026).
- Pilot: jajan kecil jadi dana darurat, 1080x1920, 30fps, 30 detik,
  tepat 900 frame, tanpa VO.
- Skill dipakai: `infografis-data-kinetik`
  (`skills/infografis-data-kinetik/SKILL.md` di folder gaya ini),
  `gerak-hemat`, `narasi-panduan-singkat`, dan
  `styles/format-1/skills/animasi-karakter-bergerak`
  untuk moving hold/anticipation karakter.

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

## Variasi background (keputusan Adryan 31 Des 2026)

Variasi background disamakan dengan Format 4 Wealthnest. Audit
pustaka dan kit-nya menemukan:

- Pustaka latar abstrak v2: 40 aset, `bg-terang-01..20` dan
  `bg-gelap-01..20`, 20 motif (titik grid, garis diagonal, busur
  konsentris, gelombang, blob, siluet batang, kontur topografi,
  kotak catur, cincin, tanda tambah, segitiga, heksagon, lengkung
  bebas, cincin putus, arsir silang, tangga, lingkaran tumpang,
  pita diagonal, grid perspektif, percikan titik). Mode gelap
  berkonsep blur/liquid glass buatan tools sendiri.
- Pemilihan acak ter-seed per konten, seed dan berkas dicatat di
  manifest, mode mengikuti storyboard, tidak sama dengan konten
  sebelumnya, dua adegan berurutan tidak memakai berkas sama.
- Background berganti per beat/adegan dengan crossfade, drift
  lambat skala 1,06, diredam scrim dan vignette supaya teks tetap
  kontras tinggi; pola tidak merebut fokus.
- Latar ambien hidup: blob gradasi radial bernapas dan dua lapis
  titik paralaks berdrift lambat, fungsi periodik loop mulus,
  latar tidak ikut lapisan kamera.
- Palet terang/gelap berlapis lapis1-lapis4 untuk kartu dan blob.

Penerapan di gaya ini: background berganti per beat dari pustaka
gelap v2 (aset prosedural milik sendiri, tercatat per berkas di
manifest), crossfade 0,7 detik mendahului beat, drift lambat,
scrim hijau tua gaya ini dan vignette, blob ambien dan titik
paralaks di atasnya. Satu background polos sepanjang video dilarang
untuk master siap unggah.

## Koreksi background: yang benar Format 4 (audit bukti terbit 31 Des 2026)

Seksi variasi background di atas SALAH dan dibatalkan. Teguran
Adryan: background infografis kemarin bukan background Wealthnest.
Audit master dan kode episode Format 4 terbit (Foreign Flow pilot,
FTSE, Rony, Dividen, Dana Pinjol) membuktikan background Format 4
yang benar-benar dipakai bukan pustaka foto per beat:
`bg-abstrak-v2` dipakai format lain (maskot/kinetik/Format 3) dan
array BG di VideoForeignFlow bahkan tidak pernah dirender.
Background Format 4 terbit adalah biru dongker gradient
data-science `linear-gradient(160deg,#0D2142,#0A1834/#0A1628,#06101F)`
tetap sepanjang video, grid data halus 90px rgba(56,189,248,0.10)
bergeser pelan, glow radial biru bernapas, titik data paralaks,
teks terang kontras tinggi, kartu #12233F. Variasi antar beat
datang dari infografis hidupnya, bukan pergantian background.
Aturan gaya ini mengikuti bukti itu; satu background dongker
gradient sepanjang video adalah ciri Format 4, bukan kekurangan.

## Pembaruan identitas visual & Liquid Glass UI (keputusan Adryan 1 Jan 2027)

Identitas visual Format 4 diperbaiki menggantikan tema biru dongker sebelumnya, dengan rujukan resmi di `styles/format-4/assets/format4-brand-sheet.html` dan token reusable di `styles/format-4/kit/format4-theme.css`:

- **Palet resmi**: `#1A0C12` (Obsidian Base), `#6D261F` (Burnt Crimson), `#F15A3A` (Signal Coral), `#FF9B77` (Warm Peach), `#FFE2D2` (Cream Highlight) di atas latar mesh radial glow hangat `.f4-bg-mesh` + grid `90px` halus beraksen liquid glass.
- **Tipografi 3 font**:
  - Utama: `Helvetica Neue` (Regular 400, Medium 500, Semibold 600) — catatan lisensi komersial; fallback sistem aman tersedia.
  - Pendamping 01: `Instrument Serif` (italic, SIL OFL 1.1) untuk aksen editorial/penekanan kata kunci.
  - Pendamping 02: `JetBrains Mono` (`tabular-nums`, SIL OFL 1.1) untuk angka Rupiah, kode hex, metrik, dan label sumber.
- **Aturan wajib Liquid Glass UI**: setiap **grid** dan **ilustrasi/diagram** yang muncul di Format 4 wajib memiliki aksen **liquid glass** berbasis 6 prinsip (`Transparency`, `Blur`, `Depth`, `Light`, `Layering`, `Motion`).


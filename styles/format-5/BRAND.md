# BRAND — Format 5 `dunia-3d-realistis` (kandidat)

Panduan ini **hanya memuat fakta** dari
`styles/format-5/README.md` (bedah terukur) dan
`styles/format-5/skills/dunia-3d-realistis/SKILL.md`, ditambah
keputusan Adryan yang sudah ada. Tidak ada identitas baru yang
dikarang di sini.

## Identitas

- **Nomor format**: 5
- **Nama gaya**: `dunia-3d-realistis` (calon, belum resmi)
- **Kanal**: **belum ditentukan Adryan**. Tidak ada akun, handle,
  atau `config/<kanal>/` untuk format ini.
- **Vonis**: **belum ada**. Gaya resmi hanya sesudah pilot lulus
  vonis mata Adryan (`docs/ATURAN-TERKUNCI.md`).
- **Sumber bedah**: video referensi `byyuhwa`, reel 720x1280,
  30 fps, 3092 frame, 103,07 dtk, dibedah 31 Desember 2026.
- **Janji visual**: satu dunia 3D yang dibangun bertahap di depan
  penonton — dari kotak abu-abu tanpa satu pun teknik, sampai hasil
  akhir bercahaya, bertekstur, berkabut, dan berwarna; setiap
  teknik dibuktikan satu per satu, bukan diklaim.
- **Pengganti kandidat lama**: folder ini dulu kandidat "tema gelap
  berkartu" (`@aksara.motion`). Diganti atas brief Adryan
  31 Desember 2026. Kandidat lama tidak dipakai sebagian.

## Palet dan peran

Nilai dari pengukuran frame (modal piksel), bukan dari kira-kira.

| Hex | Peran | Larangan |
|---|---|---|
| `#121418` | latar kanvas, mode daftar dan penutup | bukan warna dunia 3D |
| `#191b1f` | permukaan kartu perintah | bukan warna latar penuh |
| `#c6f367` | aksen tunggal: indeks segmen, satu frasa judul, kursor, pil ajakan | lebih dari satu blok lime dominan per beat |
| `#ffffff` | teks judul dan baris perintah | bukan warna aksen |
| `#cfd1d3` | sub-judul dan baris penjelas | tidak dipakai untuk judul |
| `#2b2e33` | garis pemisah tipis 1 px | bukan warna teks |
| `#9a9a9a` | material blok abu-abu sebelum teknik apa pun | bukan warna hasil akhir |

Dunia 3D **tidak punya palet tetap**: warnanya muncul dari material
dan grading. Yang tetap hanya dunia UI di atasnya.

## Tipografi

| Font | Berkas | Lisensi | Peran |
|---|---|---|---|
| Plus Jakarta Sans 700 | `../../assets/fonts/jakarta-700.woff2` | SIL OFL 1.1, Copyright 2020 The Plus Jakarta Sans Project Authors | sub-judul, teks perintah, baris rekap |
| Plus Jakarta Sans 800 | `../../assets/fonts/jakarta-800.woff2` | SIL OFL 1.1, Copyright 2020 The Plus Jakarta Sans Project Authors | judul dan nama teknik |

Ukuran di kanvas `1080x1920`: judul 96 px, sub 48 px, indeks 36 px,
baris perintah 30 px, footer 24 px, jarak baris rekap 108 px.
Font khas gaya **belum diputuskan**; masuk antrean hanya dengan
lisensi tercatat per berkas. Fallback Arial/Georgia dilarang.

## Sistem visual

- Kanvas `1080x1920` @ `30fps`, RAEA murni (`film`, `mix`,
  `useFrame`), modul `three/webgpu` + `three/tsl`.
- **Satu dunia, satu kamera, satu arah cahaya utama**, tanpa cut
  keras. Pergantian beat lewat sapuan garis dan perubahan isi dunia.
- Urutan membangun tidak boleh dibalik: bentuk abu-abu → bayangan →
  motif → normal → kotor → isi sekitar → fog → warna → pantulan.
- Zona aman teks: `x = 75..1005`, `y = 200..1500`.
- HUD di lapisan page, tidak ikut kamera, fog, atau grading.

## HUD dan elemen jangkar

- **Indeks segmen** kiri atas `x 75`, `y 204`, lime, format `n/9`.
- **Kartu perintah** `x 332..927`, `y 1263..1499`, latar `#191b1f`:
  label lime, teks perintah putih, kursor lime, footer nama alat.
- **Thumbnail** persegi di kiri kartu, latar hitam, hanya bila
  memang ada gambar rujukan.
- **Garis pemisah** rekap: 1 px `#2b2e33`, lebar `x 75..1005`.
- Dilarang: watermark kanal, nomor internal, label beat produksi.

## Kamera

- Satu kamera, satu tarikan lambat per segmen (`easeInOut`, 20–40
  frame), tanpa potong. Rig dan angka gerak mengikuti
  `skills/_bersama/prinsip-gerakan-kamera`; arah tarikan khas gaya
  ini ditulis di skill gaya.

## Suara

- Referensi memakai VO dengan jeda teratur dan musik latar penuh.
  **Format 5 belum punya suara VO**: kanal belum ditentukan, jadi
  profil narasi dan suara belum bisa dipilih. Keputusan suara
  menunggu Adryan.
- Backsound dan SFX dirancang sejak naskah, bukan ditempel sesudah
  render (`docs/ATURAN-TERKUNCI.md`).
- Caption karaoke **dilarang** kecuali Adryan memintanya untuk
  episode itu.

## Larangan bocor dari format lain

- Palet `#f7f3ea` + oranye `#ff5a00` + barcode (Format 2): bukan
  gaya ini.
- Dongker `#0D2142` gradient + grid 90px + kartu `#12233F`
  (Format 4): bukan gaya ini.
- Karakter krem/teal Format 1: bukan gaya ini.
- Tema gelap berkartu kandidat lama: sudah diganti, tidak dipakai.
- Aset, teks, kalimat, watermark, thumbnail, musik referensi: tidak
  pernah dipakai.

## Skill yang mengikat format ini

- Skill gaya:
  `styles/format-5/skills/dunia-3d-realistis/SKILL.md`
- Skill bersama: `skills/_bersama/storyboard-adegan`,
  `skills/_bersama/gerak-hemat`,
  `skills/_bersama/prinsip-gerakan-kamera`,
  `skills/_bersama/bedah-video-referensi`,
  `skills/_bersama/narasi-panduan-singkat`,
  `skills/_bersama/perancang-vo-narasi`,
  `skills/_bersama/pencari-perancang-konten`

## Pohon keputusan penempatan skill

Tiga pertanyaan, dijawab berurutan; satu "ya" cukup menahan skill di
level format.

1. Menyebut warna, font, HUD, atau jangkar khas satu format? Ya →
   skill per format.
2. Format lain rusak kalau aturan ini diterapkan padanya? Ya → skill
   per format.
3. Tetap masuk akal tanpa menyebut nama format? Tidak → skill per
   format. Ya → skill bersama.

Contoh dari format ini: `#c6f367`, kartu perintah, indeks segmen,
urutan sembilan teknik 3D → per format. Angka frame gerak, rig
kamera, kontrak SFX, alignment VO → bersama. Gaya baru lahir lewat
pilot dan vonis mata Adryan.

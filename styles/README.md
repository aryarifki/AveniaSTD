# Styles — Satu Folder per Format

Tiap format punya satu folder bernomor di sini. Isinya gaya, skill
gaya, brand, aset, kit, alat, dan artifact format itu.

```
styles/format-N/
├── README.md      # keterangan gaya format ini
├── BRAND.md       # panduan brand, hanya bila format sudah bergaya
├── skills/        # skill milik format ini saja
├── artifacts/     # kerja episode format ini (gitignored kecuali README)
├── assets/        # aset khusus format ini (kosong bila memakai aset bersama)
├── kit/           # primitif adegan khusus format ini
└── tools/         # alat khusus format ini (kosong bila memakai tools/ akar)
```

## Peta format

| Folder | Kanal | Gaya | Status |
|---|---|---|---|
| `format-1` | jaritangan | karakter (koin krem, syal teal, latar navy) | LULUS 30 Des 2026, ada `BRAND.md` |
| `format-2` | jaritangan | poster-kinetik (putih tulang, satu oranye, lingkaran jangkar) | LULUS 30 Des 2026, ada `BRAND.md` |
| `format-3` | format3 (@suararumput.bergoyang) | belum dipilih | kanal ada, gaya belum |
| `format-4` | jaritangan | infografis-data (dongker gradient, grid 90px, kartu `#12233F`) | LULUS 30 Des 2026, ada `BRAND.md` |
| `format-5` | belum ditentukan | cara membangun dunia 3D realistis (bedah `byyuhwa`) | kandidat, ada skill, mesin terkunci HyperFrames (1 Jan 2027), belum ada pilot penuh |

Format 6 dan seterusnya dibuat dengan cara yang sama: satu folder
bernomor, satu gaya, satu `BRAND.md` sesudah pilot lulus vonis mata
Adryan.

## Aturan penempatan

- **Skill bersama** tinggal di `skills/_bersama/` hanya bila mekanis
  lintas format. Uji tiga pertanyaan (lihat `BRAND.md` format mana pun,
  seksi "Pohon keputusan penempatan skill").
- **Skill per format** tinggal di `styles/format-N/skills/`.
- **Alat bersama** (preflight, manifest, gabung, QC angka, setup RAEA,
  setup HyperFrames, VO) tetap di `tools/` akar. Alat yang menyebut
  palet/HUD/angka khas satu format tinggal di `styles/format-N/tools/`.
- **Panduan mesin** (keputusan Adryan 31 Des 2026, dua kompor,
  pilihan teknik per format): RAEA untuk format yang tekniknya
  ditulis langsung (contoh Format 1, 2, 4) — RAEA tetap kompor format
  lain; HyperFrames untuk yang tekniknya ditulis WebGL 2 + GLSL apa
  adanya. RAEA jalan di semua mesin kita yang `x86_64`; yang tidak
  didukung hanya ARM64. Dua kompor tetap panduan pilihan untuk format
  berikutnya, bukan ikatan: pengguna bebas memilih mesin render dan
  mengkustomisasi. **Format 5 sudah diputuskan (keputusan Adryan 1 Jan
  2027): HyperFrames, terkunci** — pilot dua mesin adegan sama: RAEA
  36,6 dtk motif bata hilang, HyperFrames 34,8 dtk motif bata
  terlihat warna lebih pucat. Gerbang cek versi sebelum render
  penuh (`tools/cek-versi.py`) ada di skill storyboard-adegan dan
  skill gaya. Mesin dipilih per
  produksi dan dicatat di brief serta manifest episode. Aturan
  terikat hanya isi skill (teknik, angka gerak, gerbang kualitas,
  metode bedah); dokumen di luar skill bersifat panduan.
- **Aset bersama** (font, SFX, bg) tetap di `assets/` akar dengan
  alasan tertulis; aset yang hanya dipakai satu format disalin ke
  `styles/format-N/assets/`.
- **Konfigurasi kanal** (channel.yaml, akun) tinggal di `config/<kanal>/`
  karena satu kanal bisa memakai beberapa format.

## Larangan

- Mencampur gaya dua format dalam satu folder.
- Menaruh aturan visual satu format di `skills/_bersama/`.
- Menempelkan gaya format lain ke format yang sudah lulus pilot tanpa
  vonis mata Adryan.

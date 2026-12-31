# AveniaSTD

Workflow produksi video vertikal dua kanal. Dua kompor sebagai
panduan pilihan teknik per format: RAEA untuk yang tekniknya ditulis
langsung, HyperFrames untuk yang ditulis WebGL 2 + GLSL apa adanya;
RAEA jalan di semua mesin kita yang `x86_64`, yang tidak didukung
hanya ARM64 (keputusan Adryan 31 Des 2026, lihat
`docs/ATURAN-TERKUNCI.md`). Pengguna bebas memilih mesin render
dan mengkustomisasi; mesin dipilih per produksi.
Gaya tidak diikat ke kanal: satu kanal bisa
memakai beberapa format, satu format bisa lahir tanpa kanal.

## Peta repo

```
AveniaSTD/
├── styles/              # satu folder per format
│   ├── README.md        # peta format + aturan penempatan
│   ├── format-1/        # karakter (jaritangan)
│   ├── format-2/        # poster-kinetik (jaritangan)
│   ├── format-3/        # kanal @suararumput.bergoyang, gaya belum dipilih
│   ├── format-4/        # infografis-data (jaritangan)
│   ├── format-5/        # kandidat dunia-3d-realistis, mesin HyperFrames terkunci, belum ada pilot penuh
│   └── format-N/        # README.md, BRAND.md, skills/, artifacts/,
│                        # assets/, kit/, tools/
├── config/              # konfigurasi kanal + akun (bukan gaya)
│   ├── jaritangan/      # channel.yaml + accounts/ (format 1, 2, 4)
│   └── format3/         # channel.yaml + accounts/
├── skills/_bersama/     # tujuh skill lintas format
├── tools/               # alat bersama lintas format
├── workflow/            # pipa 01-07, satu README per tahap
├── docs/                # ATURAN, ARTIFACT, PREFLIGHT
├── assets/              # aset bersama (font, sfx, bg) + registri Drive
├── artifacts/           # hanya penunjuk + cache lintas format
├── styles/*/artifacts/  # kerja episode per format (gitignored)
└── scenes/              # dihapus: contoh gaya tidak disimpan di repo
```

## Tujuh skill lintas format

`skills/_bersama/`: gerak-hemat, narasi-panduan-singkat,
bedah-video-referensi, prinsip-gerakan-kamera,
pencari-perancang-konten, perancang-vo-narasi, storyboard-adegan.

Skill yang menyebut warna, font, HUD, atau jangkar khas satu format
tinggal di format itu: `styles/format-N/skills/`. Uji penempatannya
tiga pertanyaan di `BRAND.md` tiap format.

## Gaya resmi

Tiga gaya pilot tahap 1 tanpa VO lulus vonis mata Adryan 30 Desember
2026: Format 1 `karakter`, Format 2 `poster-kinetik`, Format 4
`infografis-data`. Tiap gaya punya `README.md`, `BRAND.md`, dan skill
gayanya sendiri.

Format 3 belum punya gaya resmi; Format 5 kandidat dunia 3D
realistis dari bedah video referensi `byyuhwa`, lahir lewat pilot
dan vonis mata Adryan, mesin HyperFrames dikunci 1 Jan 2027 (pilot
dua mesin: RAEA 36,6 dtk motif bata hilang, HyperFrames 34,8 dtk
motif bata terlihat). Antrean
perkaya ketiga gaya resmi: custom font berlisensi tercatat dan animasi
transisi antar beat.

## Cara kerja singkat

1. Episode lahir di `styles/format-N/artifacts/<ep-id>_<slug>/`
   (docs/ARTIFACT.md); brief terukur di `00_plan/`.
2. Workflow 01-07 berjalan berurutan, manifest diperbarui tiap tahap.
3. Tidak ada render penuh sebelum `tools/preflight.py` lulus
   (docs/PREFLIGHT.md) dan `tools/cek-versi.py` dijalankan; hasil cek
   versi dicatat di brief dan manifest. Alat cek versi hanya melapor,
   pin versi dihormati, update keputusan pengguna.
4. Render RAEA di mesin yang terbukti menjalankan build-nya; chunk dan
   hash tercatat di manifest.
5. QC angka dan QC pasca-render terukur, lalu paket terbit sesudah
   persetujuan Adryan. URL terbit dicatat per permukaan di manifest.

Suara VO jaritangan: Orus (Gemini TTS). Suara Format 3 belum dipilih,
menunggu vonis Adryan.

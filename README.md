# AveniaSTD

Repo tunggal workflow produksi video Adryan, dibangun dari awal
30 Desember 2026. Mesin render **RAEA** terpin 0.3.0, murni tanpa
mesin atau pustaka gerak kedua.

Dua kanal:

- **Jaritangan** (`jaritangan.studio`), psikologi uang.
- **Format 3** (Suararumput Bergoyang), satir orang pertama.

Dari sistem produksi sebelumnya hanya dua hal yang diterapkan:
**penanganan artifact** dan **QC preflight**. Aturan produksi lama
tidak dibawa. Keputusan pembersihan Adryan 31 Desember 2026
menegaskan: tinggal Jaritangan dan Format 3, aturan lama dibuang.

## Peta folder

```
AveniaSTD/
├── channels/            # dua kanal, dipisah rapi
│   └── <kanal>/
│       ├── channel.yaml # identitas dan profil narasi kanal
│       ├── accounts/    # per akun platform, hanya config terbit
│       ├── styles/      # gaya resmi hasil pilot bervonis mata
│       └── episodes/    # penunjuk ke artifacts/<kanal>/
├── skills/_bersama/     # sembilan skill lintas kanal
├── kit/                 # primitif adegan RAEA bersama
├── scenes/              # contoh dan pilot tahap 1
├── workflow/            # pipa 01-07, satu README per tahap
├── tools/               # preflight, manifest, gabung, QC angka, setup RAEA
├── docs/                # ATURAN, ARTIFACT, PREFLIGHT
├── assets/              # hanya aset berlisensi tercatat per berkas
└── artifacts/           # gitignored kecuali README
    └── <kanal>/<ep-id>_<slug>/  manifest.json + 00_plan..05_publish
```

Tujuh skill lintas format di `skills/_bersama/`: gerak-hemat,
narasi-panduan-singkat, bedah-video-referensi,
prinsip-gerakan-kamera, pencari-perancang-konten,
perancang-vo-narasi, storyboard-adegan.
Skill milik satu gaya tinggal di folder gayanya:
`channels/<kanal>/styles/<gaya>/skills/<nama-skill>/SKILL.md`.
Yang ada sekarang: `poster-kinetik` → `poster-editorial-kinetik`,
`karakter` → `animasi-karakter-bergerak`,
`infografis-data` → `infografis-data-kinetik`.

## Gaya resmi Jaritangan

Tiga gaya pilot tahap 1 tanpa VO lulus vonis mata Adryan
30 Desember 2026: `karakter`, `poster-kinetik`, dan
`infografis-data` di `channels/jaritangan/styles/`. Antrean perkaya:
custom font berlisensi tercatat dan animasi transisi antar beat.
Gaya baru hanya masuk sesudah pilot lulus vonis mata Adryan.
Format 3 belum punya gaya resmi; gayanya lahir lewat pilot juga.

## Cara kerja singkat

1. Episode lahir di `artifacts/<kanal>/<ep-id>_<slug>/`
   (docs/ARTIFACT.md), brief terukur di `00_plan/`.
2. Workflow 01-07 berjalan berurutan, manifest diperbarui tiap tahap.
3. Tidak ada render penuh sebelum `tools/preflight.py` lulus
   (docs/PREFLIGHT.md).
4. Render RAEA di mesin yang terbukti menjalankan build-nya;
   chunk dan hash tercatat di manifest.
5. QC angka dan QC pasca-render terukur, lalu paket terbit sesudah
   persetujuan Adryan. URL terbit dicatat per permukaan di manifest.

Suara VO kedua kanal belum dipilih, menunggu vonis Adryan.

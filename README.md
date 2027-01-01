# AveniaSTD

Workflow produksi video vertikal dua kanal dengan **satu mesin render: HyperFrames** (keputusan Adryan 1 Januari 2027, lihat `docs/ATURAN-TERKUNCI.md`). HyperFrames matang untuk DOM, GSAP, GPU raster, dan WebGL bila tersedia, serta jauh lebih cepat di mesin harian kita tanpa GPU (VM CPU / SwiftShader).

Gaya tidak diikat ke kanal: satu kanal bisa memakai beberapa format, satu format bisa lahir tanpa kanal.

## Peta repo

```
AveniaSTD/
├── styles/              # satu folder per format (native HyperFrames)
│   ├── README.md        # peta format + aturan penempatan
│   ├── format-1/        # karakter (jaritangan)
│   ├── format-2/        # poster-kinetik (jaritangan)
│   ├── format-3/        # kanal @suararumput.bergoyang, gaya belum dipilih
│   ├── format-4/        # infografis-data (jaritangan)
│   ├── format-5/        # kandidat dunia-3d-realistis, belum ada pilot penuh
│   └── format-N/        # README.md, BRAND.md, skills/, artifacts/,
│                        # assets/, kit/, tools/
├── config/              # konfigurasi kanal + akun (bukan gaya)
│   ├── jaritangan/      # channel.yaml + accounts/ (format 1, 2, 4)
│   └── format3/         # channel.yaml + accounts/
├── skills/_bersama/     # delapan skill lintas format (HyperFrames + GSAP)
├── tools/               # alat bersama lintas format
├── workflow/            # pipa 01-07, satu README per tahap
├── docs/                # ATURAN, ARTIFACT, PREFLIGHT
├── assets/              # aset bersama (font, sfx, bg) + registri Drive
├── artifacts/           # hanya penunjuk + cache lintas format
├── styles/*/artifacts/  # kerja episode per format (gitignored)
└── scenes/              # dihapus: contoh gaya tidak disimpan di repo
```

## Delapan skill lintas format

`skills/_bersama/`: katalog-transisi, gerak-hemat, narasi-panduan-singkat,
bedah-video-referensi, prinsip-gerakan-kamera,
pencari-perancang-konten, perancang-vo-narasi, storyboard-adegan.

## Lima skill resmi GSAP (`skills/_bersama/gsap-*`)

Sumber resmi GreenSock (`https://github.com/greensock/gsap-skills`, lisensi MIT,
commit `aed9cfd3277740755f6bfc1155c7aa645403b760`), salinan verbatim:

- `gsap-core`: `to`, `from`, `fromTo`, easing, stagger, defaults
- `gsap-timeline`: sequencing, position parameter, labels, nesting
- `gsap-plugins`: `Flip`, `SplitText`, `MorphSVG`, `CustomEase`, plugin SVG
- `gsap-utils`: `clamp`, `mapRange`, `interpolate`, `snap`, `wrap`
- `gsap-performance`: transforms di atas layout, `will-change`, batching

**Kapan dibaca agent**: **sebelum menyusun adegan format mana pun**, wajib
bersama berkas jembatan `skills/_bersama/GSAP-AVENIASTD.md`. Indeks lengkap
ada di `skills/README.md`.

**Update berkala**: kelima skill GSAP dicek tengah malam bersama cek versi
HyperFrames (`tools/cek-versi.py`); tidak ada update diam-diam, setiap
perubahan dicatat.

Skill yang menyebut warna, font, HUD, atau jangkar khas satu format
tinggal di format itu: `styles/format-N/skills/`. Uji penempatannya
tiga pertanyaan di `BRAND.md` tiap format.

## Gaya resmi

Tiga gaya pilot tahap 1 tanpa VO lulus vonis mata Adryan 30 Desember
2026: Format 1 `karakter`, Format 2 `poster-kinetik`, Format 4
`infografis-data`. Tiap gaya punya `README.md`, `BRAND.md`, dan skill
gayanya sendiri — seluruhnya native HyperFrames (DOM/SVG/Canvas/WebGL + GSAP).

Format 3 belum punya gaya resmi; Format 5 kandidat dunia 3D
realistis dari bedah video referensi `byyuhwa`, lahir lewat pilot
dan vonis mata Adryan, mesin HyperFrames terkunci sejak 1 Jan 2027.

## Cara kerja singkat

1. Episode lahir di `styles/format-N/artifacts/<ep-id>_<slug>/`
   (`docs/ARTIFACT.md`); brief terukur di `00_plan/` wajib memuat daftar transisi dan detail satu-satu.
2. Workflow 01-07 berjalan berurutan, manifest diperbarui tiap tahap.
3. Tidak ada render penuh sebelum `tools/preflight.py` lulus
   (`docs/PREFLIGHT.md`) dan `tools/cek-versi.py` dijalankan; hasil cek
   versi dicatat di brief dan manifest. Alat cek versi hanya melapor,
   pin versi dihormati, update keputusan pengguna.
4. Render HyperFrames di mesin produksi (CPU SwiftShader atau GPU bila tersedia); chunk dan
   hash tercatat di manifest.
5. QC angka dan QC pasca-render terukur (termasuk bukti gerak frame demi frame tiap transisi),
   lalu paket terbit sesudah persetujuan Adryan. URL terbit dicatat per permukaan di manifest.

Suara VO jaritangan: Orus (`gemini-3.8-flash-tts`), jeda 0,90–0,93 detik. Suara Format 3 belum dipilih, menunggu vonis Adryan.

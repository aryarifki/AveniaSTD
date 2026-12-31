# Kontrak Artifact

Kontrak artifact AveniaSTD, dua mesin sebagai panduan: `raea` dan
`hyperframes` (lihat `docs/ATURAN-TERKUNCI.md`). Mesin render dipilih
per produksi; pengguna bebas memakai dan mengkustomisasi.

## Struktur

```
styles/format-N/artifacts/
├── _shared/                  # cache lintas-episode, TIDAK di-commit
└── <ep-id>_<slug>/
    ├── manifest.json         # pusat kebenaran episode
    ├── 00_plan/              # RESEARCH.md, SCRIPT.md, TIMELINE.json, scene-spec.json
    ├── 01_audio/             # takes/, VO.wav, WORDS.tsv, mix.wav
    ├── 02_assets/            # gambar/video, STYLE_LOCK
    ├── 03_chunks/            # chunk render (raea | hyperframes) + json per chunk
    ├── 04_qc/                # contact sheet, QC_REPORT.md, hasil preflight
    └── 05_publish/           # master final, thumbnail, metadata, signoff.json
```
## Aturan

- Tahap N hanya membaca tahap < N dan menulis ke foldernya sendiri.
- Penulisan atomik (tulis temp, rename). `05_publish` immutable,
  revisi membuat sub-versi (v2/, v3/), tidak menimpa.
- Artifacts di-gitignore kecuali README; `_shared/` tidak di-commit.
- Prune intermediate episode yang sudah terbit minimal 14 hari;
  master, aset, dan arsip tidak pernah auto-hapus.
- Sesudah terbit: master, VO, mix, gambar, manifest arsip dingin ke Drive.

## Kontrak manifest.json

- `format` (nomor format, mis. `format-2`), `channel`, `episode`,
  `slug`, `title`. Jalur artifact ikut format, bukan ikut kanal.
- `master_spec`: width/height/fps/codec/profile/audio_sr. `timescale`
  hanya catatan profil (`timescale_note`), bukan gerbang gabung.
- `timeline`: `{path, sha256}` menunjuk `00_plan/TIMELINE.json`;
  isi timeline tidak disalin ke manifest.
- `scene_spec`: `{path, sha256}` menunjuk scene spec yang lulus preflight.
- `audio`: path VO/mix + sha256 + durasi.
- `chunks[]`: id, engine (`raea` | `hyperframes`), start/end,
  expected_frames, path,
  input_hash, output_sha256, status. `tools/gabung.py` membaca urutan
  dari manifest, bukan glob, dan memverifikasi output_sha256 sebelum
  stream-copy.
- `qc_gates`: status tiap gerbang + nilai ukur; tanpa lulus diam-diam
  (lulus terukur / gagal dengan pengecualian tertulis / tidak terbukti /
  N/A tertulis).
- `assets[]`: registri lisensi per berkas: path, source, license.
- `beban_biaya`: waktu mulai-selesai per tahap dicatat saat tahap
  berjalan, biaya per video (kredit, jumlah generate, lisensi aset).
  Wajib juga: `mesin` (mis. `instabox-muse-vm` / `vm-antigravity`),
  `renderer` (mis. `swiftshader`), dan `biaya_per_frame` detik per
  frame; belum diukur ditulis `UNVERIFIED`. Mesin dipilih per
  produksi, tidak ada mesin wajib.
- `cek_versi`: hasil `tools/cek-versi.py` sebelum render penuh:
  `{waktu, tabel: [{alat, terpasang, terbaru, status}], status, catatan}`.
  Status `SAMA` / `TERTINGGAL` / `TIDAK DIKETAHUI` / `DI BAWAH
  MINIMUM`. Versi tertinggal hanya dilaporkan; update keputusan
  pengguna, pin versi dihormati. Nilai sama juga dicatat di
  `00_plan/brief.json`.
- `publish`: URL per permukaan (IG, FB, YouTube, TikTok) sesudah terbit.

Buat dan validasi dengan `tools/manifest.py`.

## Penyimpanan aset dan master (keputusan Adryan 31 Des 2026)

Semua aset biner dan master disimpan ke Google Drive folder BARU
bernama `AveniaSTD` (dibuat bila belum ada), bukan ke repo GitHub.
Folder Vexy dan Wealthnest yang sudah ada tidak disentuh, tidak
ditimpa, dan tidak digabung untuk unggahan AveniaSTD; berkas
AveniaSTD tidak pernah ditaruh di dalam folder Vexy atau Wealthnest.
Repo hanya teks/kode/dokumen dan
registri teks aset berisi nama, lisensi, sha256, dan lokasi Drive.
Aset bersama (font, background, SFX) dan master siap unggah
diarsipkan ke Drive; artifact lokal tetap gitignore. Berkas biner
baru tidak di-commit ke GitHub; yang di-commit registri teksnya.

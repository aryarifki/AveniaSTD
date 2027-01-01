---
name: bedah-video-referensi
description: Jembatan AveniaSTD ke REA Video untuk membedah video referensi dan memanen sistem metafora, teknik ilustrasi terukur, serta pola SFX ke katalog Director tanpa menyalin isi, aset, merek, atau audio mentah referensi. Dipakai saat Adryan mengirim video contoh untuk dianalisis, dijadikan gaya/gerak, atau dipanen ke katalog Director.
---

# Bedah Video Referensi (Jembatan REA Video)

Metode baku AveniaSTD untuk membedah video contoh menggunakan **REA Video** (`https://github.com/JuneYaooo/rea-video`, lisensi Apache 2.0) sebagai mesin bedah di luar repo, lalu memanen **sistemnya** ke katalog Director.

Aturan pokok: **sistemnya dipanen, isinya tidak.** Metafora fisik, teknik ilustrasi terukur, pola gerak, dan pola SFX boleh dipelajari dan ditulis ulang dengan bahasa sendiri. Aset, teks, angka, merek, kalimat, audio mentah, dan video mentah referensi tidak disalin dan tidak masuk repo AveniaSTD.

> **REA Video berada di luar repo.** Repo AveniaSTD hanya merujuk cara memasang dan memakainya; kode sumber, skill, dan berkas keluaran mentah REA tidak disimpan di dalam repo ini.

## 0. Pastikan REA Video Terpasang (di luar repo)

Kebutuhan: `ffmpeg` dan Python 3.10+.

```bash
# 1. Pasang skill Antigravity (sekali per mesin)
npx skills add JuneYaooo/rea-video -g -a antigravity -y

# 2. Pasang CLI (dengan dukungan OCR; jika Python <= 3.12 rapikan opencv-python-headless)
pip install "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video"
pip uninstall -y opencv-python && pip install --force-reinstall --no-deps "opencv-python-headless>=4.8,<5"

# 3. Verifikasi
rea-video --help
```

Untuk lingkungan Python yang berstatus *externally-managed*, gunakan `pipx install` atau venv khusus di luar repo.

## 1. Jalankan REA Video pada Video Referensi

Simpan video referensi dan hasil bedah di direktori kerja sementara **di luar repo** (misalnya `/tmp/rea-out/<kode>`). Jangan menaruh video mentah atau hasil `decompose` ke dalam folder AveniaSTD.

```bash
# Jalankan bedah utama (bahasa laporan: en atau zh; opsional --ocr-lang / --vlm sesuai kebutuhan)
rea-video decompose /path/ke/referensi.mp4 -o /tmp/rea-out/<kode> --lang en

# Lihat ringkasan cepat (pastikan status VLM/ASR tertulis apa adanya)
rea-video summary /tmp/rea-out/<kode>/breakdown.json
```

Bila perlu verifikasi potongan gerak/transisi tertentu, gunakan perintah bantu REA seperti `rea-video tiles` atau `rea-video review` → `rea-video apply-review`. Keluaran wajib yang dicek sebelum memanen:
- `/tmp/rea-out/<kode>/VIDEO.md` (indeks berlapis untuk dibaca agent),
- `/tmp/rea-out/<kode>/report.html` (laporan visual untuk ditinjau manusia),
- `/tmp/rea-out/<kode>/stems/` (trek `vocals.wav`, `music.wav`, `effects.wav`, dan `original.wav`).

**Selesai jika:** `VIDEO.md` dan `report.html` terbit tanpa galat, dan keterbatasan alat (mis. tanpa VLM, tanpa ASR, atau kandidat SFX berkepercayaan rendah) dicatat apa adanya.

## 2. Baca `VIDEO.md` Secara Berlapis

Hemat konteks dengan membaca berlapis sesuai peta file di `VIDEO.md`:

1. Baca **`VIDEO.md`** lebih dulu (kartu ringkas, komposisi shot, peta file).
2. Buka **`video/timeline.md`** untuk urutan shot, durasi, ritme cut, dan transisi.
3. Buka **`video/rhythm.md`**, **`video/sound.md`**, dan (bila tersedia) **`video/packaging.md`** untuk pola tempo, pemisahan trek audio, overlay teks, dan kandidat SFX.
4. Buka **`video/shots/<nomor>.md`** hanya untuk shot yang benar-benar mengandung metafora atau perilaku ilustrasi yang akan dipanen.
5. Hindari membaca `breakdown.json` penuh atau menyalin `report.md` mentah ke dalam repo.

Pisahkan selalu tiga lapisan hasil baca:
- **Sistem visual & metafora**: benda konkret, kata kerja fisik, struktur beat.
- **Prinsip gerak & transisi**: durasi terukur (konversi ke `30 fps` bila sumber berbeda), easing, jeda/hold, mode estafet lintas beat.
- **Pola audio & SFX**: hubungan trek suara (VO), musik latar, dan efek suara terhadap peristiwa gerak.

## 3. Panen ke Katalog Director

Salin **hanya pola dan angka sistem** dengan tag sumber `panen:<kode-rujukan>` (tanpa merek atau nama kreator referensi):

1. **Metafora → [`skills/_bersama/director/reference/metafora.md`](../director/reference/metafora.md)**
   - Tambah baris baru berurutan (`M25`, `M26`, ...) mengikuti templat di Bagian 2 `metafora.md`.
   - Tulis pasangan **benda konkret + kata kerja fisik**, teknik pasangan, transisi & kamera alami, isyarat SFX, dan rentang frame terukur.
2. **Teknik ilustrasi → [`skills/_bersama/director/reference/teknik-ilustrasi.md`](../director/reference/teknik-ilustrasi.md)**
   - **Perkaya, jangan duplikat:** bila teknik sudah ada di Keluarga A–F, perbarui/tambahkan angka durasi frame, stagger, atau catatan mekanik pada entri yang ada.
   - Tambah ID baru hanya untuk perilaku gerak yang benar-benar belum ada, lengkap dengan mekanik GSAP deterministik (`paused: true`, `hf-seek`, `immediateRender: false`), syarat pakai, mode estafet alami, dan pantangan.
3. **Pola SFX wajib → [`skills/_bersama/director/reference/sfx.md`](../director/reference/sfx.md) dan [`assets/sfx/README.md`](../../../assets/sfx/README.md)**
   - Manfaatkan hasil pemisahan trek REA (**suara / VO**, **musik**, dan **efek** di `stems/vocals.wav`, `stems/music.wav`, `stems/effects.wav`, serta `video/sound.md`).
   - Catat **bunyi apa di gerak apa**, durasi terukur (`ms` / `frame`), dan level relatif terhadap puncak VO.
   - Petakan seluruh temuan ke **katalog aktif 20 berkas (`free-sfx-vol1-*.wav` dan `free-sfx-vol2-*.wav`)** di `assets/sfx/README.md` dan `skills/_bersama/director/reference/sfx.md` (tabel di bawah adalah rujukan cepat `vol1`; padanan `vol2` dan `bentur` peristiwa besar ada di `reference/sfx.md`):

| Jenis SFX | Status | Berkas Utama (`assets/sfx/`) | Pemicu Utama |
| :--- | :---: | :--- | :--- |
| **`tick`** | Lama | `free-sfx-vol1-iphone-notification.wav` | Onset kata kunci, notifikasi, percikan ambang |
| **`whoosh`** | Lama | `free-sfx-vol1-flash-whoosh.wav` | Awal `transition_out`, sapuan bersih, `zoom_portal` |
| **`pop`** | Lama | `free-sfx-vol1-button-scrolling.wav` | Kemunculan elemen utama, papan panah, tukar kartu |
| **`naik`** | Lama | `free-sfx-vol1-riser-metallic.wav` | Grafik naik, akumulasi titik, *build-up* puncak bab |
| **`koin`** | Lama | `free-sfx-vol1-digital-counting.wav` | Angka uang, `digit_morph`, 7-segment roll |
| **`klik CTA`** | Lama | `free-sfx-vol1-mouse-click.wav` | Ajakan penutup, saklar/toggle, kunci `slot_reel_lock` |
| **`isi`** | Baru | `free-sfx-vol1-camera-charging.wav` | *Build-up* energi pendek sebelum pivot lampu menyala, pra-portal `zoom_portal`, *charge* sebelum retak |
| **`ketik`** | Baru | `free-sfx-vol1-mechanical-keyboard.wav` | Baris keluar `receipt_feed`, sapuan kisi `calendar_range_sweep`, putaran awal `slot_reel_lock`, flip `split_flap_countdown` |
| **`regang`** | Baru | `free-sfx-vol1-latex-glove-stretch.wav` | Tegangan tali `fraying_thread_hang`, celah `spread_gap_widen`, retak `lightning_crack_split`, tekanan beban `weight_crush_tilt` / `card_drop_to_stage` |
| **`fokus`** | Baru | `free-sfx-vol1-lens-adjustment.wav` | Lirikan `eye_gaze_shift`, sapuan `highlighter_sweep`, sinar `card_flip_3d` / `scanner_bar_reveal`, bingkai `perimeter_draw` |

   - Untuk temuan yang masih berupa kandidat sinyal otomatis REA tanpa verifikasi VLM/telinga, tandai sebagai kandidat/perlu verifikasi — jangan dipresentasikan sebagai kepastian.
   - Produksi AveniaSTD tetap menjaga seluruh level SFX di bawah puncak VO (`-18..-6 dB`: `whoosh` & `thump`/bentur titik data `-9..-6 dB`; `tick`/`pop`/`klik CTA` tetap `-18..-12 dB` per `reference/sfx.md`).

## 4. Kurasi: Yang Ditolak Masuk Katalog

Tolak dan **catat penolakannya** di Bagian 8 (`Kurasi: Pola Referensi yang Sengaja Ditolak`) pada [`skills/_bersama/director/reference/teknik-ilustrasi.md`](../director/reference/teknik-ilustrasi.md):

- Pola khas **sponsor**, **kupon / *gift code***, **kotak komentar ketik**, dan identitas penutup satu kreator.
- **Caption kalimat penuh / karaoke yang dibakar** mengikuti seluruh VO (yang boleh dipanen hanya perlakuan *blur-to-sharp* pendek khusus frasa pengantar & kata kunci).
- Animasi *idle* / loop latar terus-menerus yang merusak aturan `hold_ratio >= 55%` dan nol *idle* saat hold.
- Logo, palet merek eksklusif, HUD kreator, serta aset 3D/foto pihak ketiga di luar jalur HyperFrames native.

## 5. Otonomi Kreatif & Implementasi

- **Variasi animasi, transisi, metafora, dan penempatan gerak bebas dilakukan tanpa menunggu persetujuan Adryan.** Yang tetap melalui gerbang Adryan hanya generate berbayar, vonis mata/telinga (sampel & gaya baru), dan publikasi.
- Semua hasil panen yang dipakai dalam episode diimplementasikan murni di **HyperFrames native** (`DOM/SVG/Canvas/WebGL 2` + GSAP `paused: true` + `hf-seek`). Jangan memasang mesin render dari ekosistem referensi.
- Jika bedah diteruskan ke pilot render, susun `00_plan/scene-spec.json` dan `00_plan/brief.json` lewat skill `director`, lalu uji `python3 tools/preflight.py`.

## Larangan

- Memasukkan berkas REA Video, video mentah, screenshot berhak cipta, atau audio mentah referensi ke dalam repo AveniaSTD.
- Menyalin teks, angka konten, kalimat VO, merek, logo, atau palet kreator referensi ke katalog maupun episode.
- Menduplikasi entri teknik yang sudah ada di `teknik-ilustrasi.md` alih-alih memperkaya angkanya.
- Meloloskan pola sponsor, kupon, kotak komentar, atau caption kalimat penuh bakar ke katalog Director.
- Mengarang angka ukur yang tidak dihasilkan REA; jika tidak terbaca atau tidak terdeteksi, tulis celahnya apa adanya.

## Pemeriksaan Hasil Bedah

- `VIDEO.md` dan `report.html` dihasilkan REA di luar repo; keterbatasan VLM/ASR/SFX tertulis jujur.
- Metafora baru tercatat di `metafora.md` dengan tag `panen:<kode-rujukan>`.
- Teknik di `teknik-ilustrasi.md` diperkaya angkanya (tanpa duplikasi), atau ditambah ID baru bila memang belum ada.
- Pola SFX dipetakan ke katalog aktif `free-sfx-vol1-*` dan `free-sfx-vol2-*` (termasuk `isi`, `ketik`, `regang`, `fokus`, `bentur`) di `sfx.md` dan `assets/sfx/README.md`.
- Pola yang ditolak (sponsor, kupon, komentar, caption penuh bakar) dicatat di Bagian 8 `teknik-ilustrasi.md`.
- Grep kebocoran nama merek/kreator referensi di file yang diubah menghasilkan **nol** temuan.
- Repo bersih dari video mentah, audio mentah, maupun kode REA Video.

---

Alur bedah video berlapis dan pemisahan trek audio di skill ini merujuk ke **REA Video** (`github.com/JuneYaooo/rea-video`, lisensi Apache 2.0), dipasang terpisah di luar repository AveniaSTD.

# Format 5 — Dunia 3D Realistis, Belum Ada Pilot

> **Format 5** · kanal **belum ditentukan Adryan** · gaya calon
> `dunia-3d-realistis` · folder `styles/format-5/` ·
> skill gaya `skills/dunia-3d-realistis/` · brand `BRAND.md`

**Status: kandidat berdasar bedah, belum ada pilot, belum ada vonis.**
Gaya masuk resmi hanya sesudah pilotnya lulus vonis mata Adryan
(`docs/ATURAN-TERKUNCI.md`, "Gaya baru lewat pilot").

## Penggantian kandidat lama

Folder ini sebelumnya berisi kandidat **tema gelap berkartu** hasil
bedah `@aksara.motion`. Kandidat itu **diganti** atas brief Adryan
31 Desember 2026: Format 5 sekarang kandidat **dunia 3D realistis**
hasil bedah video referensi `byyuhwa` (reel, 103 detik). Kandidat
lama tidak digabung, tidak dipakai sebagian, dan tidak disimpan
sebagai cadangan. `BRAND.md` baru ada karena bedah ini, bukan karena
kandidat lama lulus.

## Sumber bedah (terukur)

| Ukuran | Nilai |
|---|---|
| Berkas | `byyuhwa_reel_4061941230890447667_80771461452_custom.mp4` |
| Resolusi / rasio | 720x1280 (9:16) |
| fps | 30 |
| Frame | 3092 |
| Durasi | 103,07 dtk (audio 103,06 dtk) |
| Video | h264 High, yuv420p, bt709, 1,96 Mbps |
| Audio | AAC HE-AAC 48000 Hz stereo, ~48 kbps, mean -17,7 dB, max -1,4 dB |
| Cut keras | **tidak ada** (`scdet` kosong); satu garis waktu bersambung |
| Perubahan besar (frame-diff) | 8,5 dtk; 24 dtk; 29,5 dtk; 31,5–32 dtk; 49,5 dtk; 55,5 dtk; 71 dtk; 77,5 dtk; 81 dtk; 87,5 dtk |

Metode: `skills/_bersama/bedah-video-referensi` (ukur dulu, tiga
lapisan, sistem diambil isinya tidak). Transkrip ASR bertanda waktu
(faster-whisper small, Bahasa Indonesia, word timestamps).

## Bedah per segmen

Waktu di bawah dari ASR + perubahan frame-diff; isi layar dari frame
kunci. Kolom "teks layar" mencatat **jenis** teks yang tampil, bukan
kalimat referensi (kalimat referensi tidak disalin).

| Waktu | Beat | Teks layar | Isi gambar | Teknik yang dinyalakan |
|---|---|---|---|---|
| 0,00–8,4 | Hook | judul 1 baris + sub 1 baris | rumah 3D realistis penuh, kamera turun perlahan | semua aktif (hasil akhir) |
| 8,4–23,6 | Janji + clay | judul, sub, indeks segmen | **seluruh tekstur dan warna dicopot**: rumah jadi bentuk abu-abu polos (mean RGB `(123,124,125)`), latar abu-abu `#969696` | 0 dari 9 |
| 23,6–29,3 | 1 | judul lime `1` + nama teknik, sub putih, kartu "contoh perintah" + thumbnail | genteng tersusun satu per satu dari kode | Procedural geometry |
| 31,4–35,2 | 2 | idem, indeks `2` | bayangan jatuh dari satu arah cahaya | Shadow mapping |
| 38,1–43,2 | 3 | idem, indeks `3` | motif batu dan kayu muncul, bukan foto | Procedural texture |
| 44,9–49,2 | 4 | idem, indeks `4` | siluet tidak berubah, pantulan cahaya berubah | Normal mapping |
| 51,0–55,4 | 5 | idem, indeks `5` | lumut, noda, genteng belang | Weathering |
| 57,3–61,1 | 6 | idem, indeks `6` | rerumput/ranting memenuhi lereng | Instancing |
| 63,3–68,8 | 7 | idem, indeks `7` | latar belakang memudar per jarak | Atmospheric fog |
| 70,5–74,1 | 8 | idem, indeks `8` | warna akhir dipoles | Color grading |
| 74,3–82,8 | Bonus | judul "bonus" + nama teknik | kolam memantulkan rumah | Planar reflection |
| 83,1–89,8 | Simpulan | judul + sub | daftar 8 teknik + 1 bonus, baris `1`–`8` dan `+` | rekap |
| 90,0–97,5 | Jeda | — (latar gelap, tanpa teks) | kosong `#121418`, jeda audio -25,7 dB | — |
| 97,5–103,1 | CTA | pil lime + teks ajakan | latar gelap + pil lime | — |

## Tiga lapisan (dipisah)

### 1. Sistem visual (terukur)

- **Palet UI**: latar `#121418`, kartu `#191b1f` (modal `(25,27,31)`),
  lime aksen `#c6f367` (modal `(198,243,103)`), putih `#ffffff`,
  teks redup `#cfd1d3`, thumbnail hitam `#060606`.
- **Palet dunia**: sebelum teknik 1 → abu-abu tanpa saturasi
  (mean saturasi 4,6/255 di detik 33). Saturasi naik bertahap per
  teknik: 28,1 (3) → 26,8 (4) → 36,1 (5) → 38,6 (7) → 34,3 (8).
  Warna muncul **karena teknik**, bukan karena beat berganti.
- **Tipografi**: judul lime ~64 px di kanvas 720 (baris 136–237);
  sub putih ~32 px (baris 255–286); indeks segmen ~24 px kiri atas
  (baris 136–159); daftar rekap jarak baris 72 px, garis pemisah
  tipis selebar `x 50–670`. Di master 1080x1920 semua dikali 1,5:
  judul 96 px, sub 48 px, indeks 36 px, jarak baris 108 px,
  pemisah `x 75–1005`.
- **HUD tetap**: kartu "contoh perintah" `x 221–618`, `y 842–999`
  (master: `x 332–927`, `y 1263–1499`) berisi label lime, teks
  perintah putih, kursor lime, dan footer alat. Thumbnail persegi
  `x 49–246` di kiri kartu. Watermark kanal kanan atas — **tidak
  ditiru**.
- **Motif tetap**: satu dunia 3D, satu kamera, satu arah cahaya;
  tiap teknik menambah satu lapisan di dunia yang sama, tidak
  mengganti dunia.

### 2. Prinsip gerak

- Tanpa cut keras. Pergantian beat lewat **sapuan garis** (terukur
  di 23,4–24,1 dtk: kolom terang bergerak `x 0 → 717` dalam ~0,7
  detik ≈ 21 frame) dan lewat perubahan isi dunia.
- Kamera bergerak lambat menerus (satu tarikan per segmen), tidak
  memotong; elemen HUD diam.
- Perubahan besar bertahan lama: wilayah diff tinggi 49,27–50,23 dtk
  (~1 detik) adalah pembangunan tekstur lumut/noda, bukan transisi.
- Beat diam: 90,0–97,5 dtk latar kosong tanpa teks sebelum CTA.

### 3. Pola narasi

Bentuk: **hook hasil** → janji ("bongkar semua tekniknya") →
**demonstrasi 8+1 teknik satu per satu** → rekap daftar → simpulan
"sistemnya yang bikin hasil" → CTA simpan/ikuti. Tiap segmen
teknik: nama teknik diucap, satu kalimat penjelas, satu kalimat
"klaim + bukti di layar". Tempo ~2,5–5 dtk per teknik.

Jumlah kata per segmen (dihitung dari ASR, bukan dikutip): hook 4,
janji 15, tiap teknik 4–9, rekap 8, CTA 11.

### 4. Lapisan render

Video referensi dibuat dengan **WebGL 2 / GLSL / Three.js** (tertulis
di kartu alatnya sendiri: "Alat WebGL 2, GLSL", "Alat Three.js,
JavaScript"). RAEA murni memakai **Three.js WebGPU + TSL** (modul
`three/webgpu`, `three/tsl`), bukan WebGL 2 dan bukan GLSL mentah.
Karena itu tiap teknik dipetakan ulang di skill gaya, dan yang tidak
bisa dipetakan dinyatakan apa adanya — lihat
`skills/dunia-3d-realistis/SKILL.md`.

## Yang diambil dan yang tidak

- **Diambil (sistem)**: urutan membangun dunia dari bentuk abu-abu
  ke hasil akhir, daftar teknik dan urutannya, pola HUD indeks
  segmen, disiplin "satu teknik satu bukti di layar", palet gelap +
  satu aksen lime, tipografi besar satu baris, jeda sebelum CTA.
- **Tidak diambil (isi)**: kalimat narasi, nama kanal dan watermark,
  teks ajakan, angka klaim, thumbnail, komposisi rumah persis,
  musik dan SFX referensi.

## Kartu pilot (belum dijadwalkan)

Satu episode pendek tanpa VO untuk membuktikan gaya. Belum dirender:
menunggu skill ini ter-push dan jadwal dari Adryan.

| Isi | Nilai |
|---|---|
| Judul kerja | "Kotak abu-abu jadi rumah" |
| Kanvas | 1080x1920, 30 fps, 360 frame (12,0 dtk) |
| VO | tidak ada (pilot teknik, bukan pilot narasi) |
| Audio | tanpa musik; SFX hanya `whoosh` di sapuan garis, tercatat di manifest |
| Beat | 4 |
| Adegan | satu rumah kecil di lereng, satu kamera, satu directional light. Empat fase: bentuk abu-abu → bahan dan bayangan → kotor dan tumbuh → warna dan pantulan |

| Beat | Frame | Yang terjadi | Teknik berurutan |
|---|---|---|---|
| b1 | 0–90 | bentuk rumah dari kotak abu-abu tanpa tekstur, latar `#969696`, kamera turun pelan | procedural geometry |
| b2 | 90–180 | satu arah cahaya masuk, bayangan jatuh; motif batu dan kayu muncul; siluet tetap, pantulan berubah | shadow mapping → procedural texture → normal mapping |
| b3 | 180–270 | lumut dan noda naik dari bawah, genteng belang; lereng dipenuhi ranting | weathering → instancing |
| b4 | 270–360 | latar memudar per jarak, warna dipoles, kolam memantulkan rumah; judul + indeks + kartu perintah tampil | atmospheric fog → color grading → planar reflection |

- **Perkiraan frame**: 360 frame, tepat 12,0 dtk. Tidak ada render
  bertahap per teknik; satu render, tiap teknik menyala pada frame
  yang tertulis di scene spec.
- **Biaya render**: `UNVERIFIED`. RAEA tidak terpasang di mesin ini
  (aarch64, tidak ada build Linux ARM64), jadi waktu render GPU
  belum terukur. Biaya bangun di CPU sudah terukur dan ada di skill
  gaya; itu bukan biaya render.
- **Risiko terbesar**: (1) bayangan + fog + pantulan sekaligus di
  WebGPU tanpa GPU nyata bisa melambat drastis; (2) normal map hasil
  hitungan bisa terlihat "kinclong" palsu kalau kekasaran material
  tidak ikut dikoreksi; (3) pantulan planar tidak punya padanan
  bawaan di RAEA sehingga harus digambar ulang manual atau memakai
  ray tracing yang jauh lebih mahal.
- **Vonis**: mata Adryan. Lulus → skill gaya mengikat; tidak lulus →
  folder ini tetap kandidat.

## Menunggu Adryan

1. **Kanal Format 5** — belum ditentukan. Tidak ada akun, handle,
   atau `config/<kanal>/` yang dibuat untuk format ini.
2. **Jadwal pilot** — kapan dirender dan siapa yang menjalankan.
3. **Font** — belum diputuskan. Sementara memakai yang sudah
   berlisensi di `assets/fonts/` (Plus Jakarta Sans 700/800);
   font khas gaya masuk antrean setelah lisensinya tercatat.
4. **Pilot berbayar** — bila nanti memakai generate berbayar, perlu
   persetujuan biaya lebih dulu.

## Yang tidak boleh

- Ditempelkan ke Format 2 (`poster-kinetik`): palet putih tulang +
  barcode bertabrakan dengan latar gelap `#121418` gaya ini.
- Ditempelkan ke Format 4 (`infografis-data`): dongker gradient
  data-science + kartu `#12233F` bukan dunia 3D.
- Memakai nama, watermark, kalimat, thumbnail, atau aset kanal
  referensi.
- Menyebut mesin kedua: RAEA murni, tanpa WebGL 2 mentah, tanpa
  pustaka gerak tambahan.

---
name: infografis-data-kinetik
description: Skill gaya Format 4 infografis-data (jaritangan). Background mesh radial hangat #1A0C12→#6D261F→#F15A3A→#FF9B77 tetap sepanjang video, grid data 90px liquid glass bergeser pelan, kartu/ilustrasi wajib beraksen liquid glass, 3 font (Helvetica Neue, Instrument Serif, JetBrains Mono), angka format Indonesia berlabel sumber, diagram hidup per beat. Cakupan satu gaya: Format 4 saja.
---
# Infografis Data Kinetik

**Cakupan: satu gaya, Format 4 `infografis-data` kanal jaritangan.** Skill ini tinggal di folder gayanya dan tidak berlaku untuk Format 1 `karakter`, Format 2 `poster-kinetik`, maupun gaya lain. Aturan mekanis lintas format (angka gerak, rig kamera, kontrak storyboard, SFX) tetap di `skills/_bersama/`; skill ini hanya menambah yang khas gaya.

Sumber aturan: `styles/format-4/README.md`, `styles/format-4/BRAND.md`, brand sheet `styles/format-4/assets/format4-brand-sheet.html`, dan token CSS `styles/format-4/kit/format4-theme.css` (pembaruan resmi 1 Jan 2027).

---

## 1. Background: Satu Mesh Hangat Tetap + Grid Liquid Glass

Background gaya ini **tetap sepanjang video**, bukan pustaka latar yang berganti per beat.

- **Isi**: `.f4-bg-mesh` — radial glow hangat dari palet `#1A0C12` (Obsidian Base), `#6D261F` (Burnt Crimson), `#F15A3A` (Signal Coral), dan `#FF9B77` (Warm Peach).
- **Grid data**: halus `90px`, `rgba(255,226,210,0.085)` dengan titik sudut spekular (`.f4-bg-grid`), bergeser pelan.
- **Glow radial hangat**: bernapas (fungsi periodik loop mulus, bukan denyut acak).
- **Orb kaca & titik data paralaks**: berdrift lambat di atas mesh, tidak ikut lapisan kamera.
- **Larangan**: satu background pustaka foto per beat, crossfade background antar beat, atau kembali ke tema biru dongker lama untuk master baru. Variasi antar beat datang dari infografis hidupnya, bukan pergantian background.

---

## 2. Kartu, Palet, Liquid Glass UI (Wajib), dan Tipografi

- **Palet resmi**: `#1A0C12`, `#6D261F`, `#F15A3A`, `#FF9B77`, `#FFE2D2` (maksimal satu elemen coral `#F15A3A` dominan per beat).
- **Aturan kontras wajib (WCAG: teks kecil `>= 4,5:1`, teks besar `>= 3,0:1`)**:
  - Teks utama dan nilai memakai **cream (`#FFE2D2`)** di atas obsidian/crimson atau kartu kaca gelap (lapisan obsidian **minimal 70%**, `--f4-glass-surface`: `0.78–0.88`).
  - Kicker/eyebrow dan label **peach (`#FF9B77`)** hanya di atas obsidian/crimson/kaca gelap; **dilarang** peach di atas coral, peach, atau sheen terang.
  - **Coral (`#F15A3A`)** hanya untuk **teks besar** (`>= 24px`) di atas obsidian/kaca gelap atau warna border/bar, **dilarang** untuk font kecil.
  - **Stempel**: teks cream border coral di kaca gelap (`.f4-stamp--dark`), **atau** teks obsidian di isian coral/peach (`.f4-stamp--coral` / `.f4-stamp--peach`).
  - Glow mesh terang digeser keluar dari zona teks atau blok teks diberi scrim obsidian (`.f4-text-scrim`).
  - Watermark kanal: **`24px`**, cream **`opacity: 0,72`** (`.f4-watermark`).
- **Liquid Glass UI (wajib pada setiap grid dan ilustrasi)**:
  - **Transparency & Blur**: permukaan kaca gelap berlapis obsidian `>= 70%` (`.f4-glass-card`, `.f4-glass-grid`, `.f4-glass-illus`) dengan `backdrop-filter: blur(22px) saturate(145%)` dan tepi tipis `rgba(255,226,210,0.34)`.
  - **Depth & Light**: inset highlight spekular, bayangan hangat, kilau diagonal tipis (`<= 0,05` di area teks), serta orb kaca (`.f4-glass-orb`) dengan kaustik coral.
  - **Layering & Motion**: plat kaca berlapis (`.f4-glass-plate`), badge nomor bulat (`.f4-glass-badge-num`), batang kaca (`.f4-glass-bar`), dan easing liquid halus.
- **Tipografi (3 font)**:
  - **Utama**: `Helvetica Neue` (`400/500/600`) untuk headline, subjudul, dan teks badan (*lisensi komersial; gunakan fallback sistem aman bila `.woff2` belum tersedia*).
  - **Pendamping 01**: `Instrument Serif` (*italic*, SIL OFL 1.1) untuk aksen editorial/penekanan kata kunci.
  - **Pendamping 02**: `JetBrains Mono` (`tabular-nums`, SIL OFL 1.1) untuk angka Rupiah (`Rp4.800.000`), kode warna, metrik, dan label sumber.
- **Label sumber wajib**: setiap segmen data menampilkan label sumber di dalam `.f4-glass-pill`; data contoh ilustrasi berlabel `Contoh ilustrasi, bukan data survei`.
- **Zona aman**: `x = 80..1000`, `y = 140..1650`.
- **Larangan**: grid atau ilustrasi flat tanpa aksen liquid glass; infografis statis gaya presentasi tanpa gerak data; angka tanpa label sumber; klaim data survei/lapangan untuk data contoh.

---

## 3. Diagram Hidup per Beat

Data digambar sebagai adegan dinamis mengikuti `gerak-hemat` (stagger `2–4 frame`, hold `>= 45 frame` sesudah angka final):

- **Batang**: batang hari/bulan masuk stagger mengikuti arah baca.
- **Garis akumulasi**: naik mengikuti nilai, titik ujung ditandai.
- **Wadah terisi**: toples/lapis terisi bertahap (contoh pilot: 12 lapisan).
- **Penghitung angka**: mengikuti mekanisme angka `gerak-hemat` (*count-up*, *digit morph*, *7-segment roll* `8–14 frame`), berhenti tepat di nilai final lalu ditahan.
- **Threshold spark & *dot-matrix swarm***: garis batas coral `#F15A3A` di dalam kartu liquid glass `.f4-glass-card` memicu percikan coral (`6–8 frame`) saat angka menembus batas; *swarm* titik (`16–24 frame`, seed deterministik, wajib legenda skala mis. `1 titik = 100 orang`) dan *pictogram grid* 2x5 coral berhenti total saat hold (`>= 55%`).
- **Wadah terisi & *card swap/flip***: gelombang 2 lapis coral/peach **hanya di dalam batas kartu `.f4-glass-card` atau wadah `.f4-glass-illus`** (`overflow: hidden`), dilarang membanjiri seluruh latar mesh `#1A0C12→#6D261F`; kartu `.f4-glass-card` boleh memakai *3D flip* (`10–14 frame`) atau *card priority swap* (`12 frame`) dengan garis tepi coral.
- **Beat diam**: minimal 1 beat diam sesudah angka final, hanya angka + label sumber.
- **Larangan**: diagram yang bergerak terus-menerus tanpa henti; angka berubah tanpa perubahan data; animasi data yang tidak berasal dari nilai di brief.

---

## 4. Anchor Element dan Transisi (nama generik di `scene-spec.json`)

- `anchor_element` gaya ini bukan lingkaran oranye Format 2: wujudnya **kartu data liquid glass (`.f4-glass-card`) atau glow radial hangat** yang menandai panggung beat. Wajib mengisi `wujud` dengan salah satu dari keduanya.
- `composition_zone` gaya ini: `kartu_atas_teks_bawah`, `teks_atas_kartu_bawah`, `angka_tengah`, `split_data_teks` — bergantian, tidak sama 2 beat berurutan.
- **Katalog Transisi Bersama (`skills/_bersama/katalog-transisi/SKILL.md`)**: Format 4 **boleh langsung memakai** seluruh delapan transisi katalog bersama (`liquid_wave_flood`, `spill_wipe`, `split_curtain`, `ring_iris`, `slash_wipe`, `zoom_portal`, `contrast_cut`, `flash_blur`) dengan warna palet Format 4 (`#1A0C12`, `#6D261F`, `#F15A3A`, `#FF9B77`, `#FFE2D2`) — tanpa membawa HUD barcode atau palet putih tulang Format 2.
- `transition_out.type` khas Format 4 (selain 8 transisi katalog bersama di atas, `duration_frames: 14–21`):
  - **`geser_kartu`** (sekuensial bersih, default): kartu & teks beat lama (`z-index: 20`) keluar penuh (`x: 0 -> -1120` atau `y: 0 -> -140`, `autoAlpha: 1 -> 0`, `power3.in`) pada paruh pertama, **di-`set` `autoAlpha: 0, visibility: "hidden"`**, baru kartu beat berikutnya (`z-index: 30`) masuk bersih (`x: 1120 -> 0`, `autoAlpha: 0 -> 1`, `power4.out`) pada paruh kedua.
  - **`grid_wipe`** (masker bersih): beat baru (`z-index: 30`) membuka penuh memakai `gsap.fromTo()` `clip-path: inset(0% 100% 0% 0%) -> inset(0% 0% 0% 0%)` bersama garis aksen sapuan (`z-index: 40`). Tepat di akhir wipe: `set` beat lama (`z-index: 20`) dan garis sapuan ke `autoAlpha: 0, visibility: "hidden"`.
  - **`glow_iris`** (masker iris): beat baru (`z-index: 30`) membuka memakai `gsap.fromTo()` `clip-path: circle(0% at 50% 50%) -> circle(150% at 50% 50%)` bersama cincin glow (`z-index: 40`). Tepat di akhir iris: `set` beat lama (`z-index: 20`) dan cincin glow ke `autoAlpha: 0, visibility: "hidden"`.
  - **`crossfade_lembut`** (**satu-satunya izin crossfade di repo**, karena data berganti nilai bukan berganti panggung): overlap eksplisit hanya di dalam jendela `14–21 frame` (beat lama `z-index: 20` `autoAlpha: 1 -> 0`, beat baru `z-index: 30` `autoAlpha: 0 -> 1`). **Tepat di akhir frame**: beat lama wajib `autoAlpha: 0, visibility: "hidden"` tanpa sisa angka/label lama.
- Semua beat selain beat aktif awal wajib diinisialisasi `{ autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }`. Tidak ada tween keluar yang melewati batas `out_frame` beat lama.
- `keyword_accent` gaya ini: `angka_besar_coral`, `label_sumber_pil`, `garis_naik_coral`, `sorotan_kartu`.

---

## 5. Kamera dan Lapisan

Mengikuti `prinsip-gerakan-kamera` dengan peran lapisan versi gaya ini:

| Lapisan | Isi gaya ini | Faktor |
|---|---|---|
| `bg_far` | mesh hangat `.f4-bg-mesh`, grid 90px liquid glass, glow radial | `0.35x` |
| `anchor_mid` | kartu kaca `.f4-glass-card`, orb kaca `.f4-glass-orb` | `0.75x` |
| `subject_fg` | angka (`JetBrains Mono`), diagram kaca, teks (`Helvetica Neue` + `Instrument Serif`) | `1.00x` |
| `hud_fixed` | label sumber (`.f4-glass-pill`) dan label kanal bila ada | `0.00x` |

Gerak kamera: `dolly_in` halus, `truck` mengikuti arah data naik, `hold` hanya pada beat diam. Tanpa HUD barcode/label tepi Format 2 — itu bukan ciri gaya ini.

---

## 6. Pemeriksaan Preflight Gaya Ini

- Background: satu mesh hangat `.f4-bg-mesh` (`#1A0C12`, `#6D261F`, `#F15A3A`, `#FF9B77`), grid `90px` liquid glass, glow radial; tidak ada berkas `bg-*` pustaka per beat.
- Setiap grid (`.f4-glass-grid`) dan ilustrasi (`.f4-glass-illus`) wajib memakai aksen liquid glass (`format4-theme.css`).
- Tipografi 3 font: `Helvetica Neue` (utama), `Instrument Serif` (aksen italic), `JetBrains Mono` (`tabular-nums` untuk angka/kode/sumber).
- Label sumber tampil di setiap segmen data; data contoh berlabel "bukan data survei".
- `composition_zone` bergantian dari 4 nilai gaya ini; `transition_out.type` dari 4 nilai gaya ini dengan `duration_frames` `14–21`; `keyword_accent` dari 4 nilai gaya ini.
- Minimal 1 beat diam `>= 45 frame` sesudah angka final; angka final konsisten dengan `brief.json` (QC angka).
- Teks dan kartu di dalam `x = 80..1000`, `y = 140..1650`.

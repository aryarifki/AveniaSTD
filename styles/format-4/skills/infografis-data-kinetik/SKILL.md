---
name: infografis-data-kinetik
description: Skill gaya Format 4 infografis-data (jaritangan). Background dongker gradient data-science tetap sepanjang video, grid data 90px bergeser pelan, glow radial biru bernapas, titik data paralaks, kartu #12233F, angka format Indonesia berlabel sumber, diagram hidup per beat. Cakupan satu gaya: Format 4 saja.
---
# Infografis Data Kinetik

**Cakupan: satu gaya, Format 4 `infografis-data` kanal jaritangan.** Skill ini tinggal di folder gayanya dan tidak berlaku untuk Format 1 `karakter`, Format 2 `poster-kinetik`, maupun gaya lain. Aturan mekanis lintas format (angka gerak, rig kamera, kontrak storyboard, SFX) tetap di `skills/_bersama/`; skill ini hanya menambah yang khas gaya.

Sumber aturan: `styles/format-4/README.md`, ditambah bukti master Format 4 terbit (Foreign Flow pilot, FTSE, Rony, Dividen, Dana Pinjol). Tidak ada aturan visual baru di luar berkas itu; yang ditulis di sini adalah penegasan aturan yang sudah ada supaya bisa dieksekusi dan diperiksa.

---

## 1. Background: Satu Dongker Gradient Tetap

Background gaya ini **tetap sepanjang video**, bukan pustaka latar yang berganti per beat. Bukti master terbit membatalkan pemakaian `bg-abstrak-v2` untuk Format 4.

- **Isi**: `linear-gradient(160deg,#0D2142,#0A1834 / #0A1628,#06101F)` — biru dongker gradient data-science.
- **Grid data**: halus `90px`, `rgba(56,189,248,0.10)`, bergeser pelan.
- **Glow radial biru**: bernapas (fungsi periodik loop mulus, bukan denyut acak).
- **Titik data paralaks**: berdrift lambat di atas gradient, tidak ikut lapisan kamera.
- **Larangan**: satu background pustaka foto per beat, crossfade background antar beat, atau background polos tanpa grid/glow untuk master siap unggah. Variasi antar beat datang dari infografis hidupnya, bukan pergantian background.

---

## 2. Kartu, Palet, dan Tipografi Angka

- **Kartu**: `#12233F`, sudut membulat, garis tepi tipis terang, dipakai sebagai panggung angka/diagram.
- **Palet**: teks terang kontras tinggi di atas dongker; satu aksen coral per beat; aksen kuning koin untuk nilai uang.
- **Angka**: format Indonesia dengan titik ribuan (`Rp4.800.000`), ukuran besar, satu angka utama per beat.
- **Label sumber wajib**: setiap segmen data menampilkan label sumber; data contoh ilustrasi berlabel `Contoh ilustrasi, bukan data survei`.
- **Zona aman**: `x = 80..1000`, `y = 140..1650` (angka gaya ini, bukan angka Format 2).
- **Larangan**: infografis statis gaya presentasi tanpa gerak data; angka tanpa label sumber; klaim data survei/lapangan untuk data contoh.

---

## 3. Diagram Hidup per Beat

Data digambar sebagai adegan dinamis mengikuti `gerak-hemat` (stagger `2–4 frame`, hold `>= 45 frame` sesudah angka final):

- **Batang**: batang hari/bulan masuk stagger mengikuti arah baca.
- **Garis akumulasi**: naik mengikuti nilai, titik ujung ditandai.
- **Wadah terisi**: toples/lapis terisi bertahap (contoh pilot: 12 lapisan).
- **Penghitung angka**: mengikuti mekanisme angka `gerak-hemat` (*count-up*, *digit morph*, *7-segment roll* `8–14 frame`), berhenti tepat di nilai final lalu ditahan.
- **Threshold spark & *dot-matrix swarm***: garis batas coral di dalam kartu `#12233F` memicu percikan coral (`6–8 frame`) saat angka menembus batas; *swarm* titik (`16–24 frame`, seed deterministik, wajib legenda skala mis. `1 titik = 100 orang`) dan *pictogram grid* 2x5 coral berhenti total saat hold (`>= 55%`).
- **Wadah terisi & *card swap/flip***: gelombang 2 lapis coral/biru **hanya di dalam batas kartu `#12233F` atau wadah** (`overflow: hidden`), dilarang membanjiri seluruh latar dongker `#0D2142→#06101F`; kartu `#12233F` boleh memakai *3D flip* (`10–14 frame`) atau *card priority swap* (`12 frame`) dengan garis tepi coral.
- **Beat diam**: minimal 1 beat diam sesudah angka final, hanya angka + label sumber.
- **Larangan**: diagram yang bergerak terus-menerus tanpa henti; angka berubah tanpa perubahan data; animasi data yang tidak berasal dari nilai di brief.

---

## 4. Anchor Element dan Transisi (nama generik di `scene-spec.json`)

- `anchor_element` gaya ini bukan lingkaran oranye Format 2: wujudnya **kartu data `#12233F` atau glow radial** yang menandai panggung beat. Wajib mengisi `wujud` dengan salah satu dari keduanya.
- `composition_zone` gaya ini: `kartu_atas_teks_bawah`, `teks_atas_kartu_bawah`, `angka_tengah`, `split_data_teks` — bergantian, tidak sama 2 beat berurutan.
- **Katalog Transisi Bersama (`skills/_bersama/katalog-transisi/SKILL.md`)**: Format 4 **boleh langsung memakai** seluruh delapan transisi katalog bersama (`liquid_wave_flood`, `spill_wipe`, `split_curtain`, `ring_iris`, `slash_wipe`, `zoom_portal`, `contrast_cut`, `flash_blur`) dengan warna palet Format 4 (dongker `#0D2142→#06101F`, biru data `#38BDF8`, coral `#FF6B57`, kuning koin `#FACC15`) — tanpa membawa HUD barcode atau palet putih tulang Format 2.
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
| `bg_far` | gradient dongker, grid 90px, glow radial | `0.35x` |
| `anchor_mid` | kartu data, titik data paralaks | `0.75x` |
| `subject_fg` | angka, diagram, teks beat | `1.00x` |
| `hud_fixed` | label sumber dan label kanal bila ada | `0.00x` |

Gerak kamera: `dolly_in` halus, `truck` mengikuti arah data naik, `hold` hanya pada beat diam. Tanpa HUD barcode/label tepi Format 2 — itu bukan ciri gaya ini.

---

## 6. Pemeriksaan Preflight Gaya Ini

- Background: satu gradient dongker `#0D2142→#06101F`, grid `90px`, glow radial; tidak ada berkas `bg-*` pustaka per beat.
- Kartu `#12233F`; satu angka utama per beat; format titik ribuan.
- Label sumber tampil di setiap segmen data; data contoh berlabel "bukan data survei".
- `composition_zone` bergantian dari 4 nilai gaya ini; `transition_out.type` dari 4 nilai gaya ini dengan `duration_frames` `14–21`; `keyword_accent` dari 4 nilai gaya ini.
- Minimal 1 beat diam `>= 45 frame` sesudah angka final; angka final konsisten dengan `brief.json` (QC angka).
- Teks dan kartu di dalam `x = 80..1000`, `y = 140..1650`.

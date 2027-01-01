---
name: poster-editorial-kinetik
description: Skill gaya Format 2 poster-kinetik (jaritangan). Sistem visual dan koreografi poster editorial vertikal 1080x1920 30fps untuk HyperFrames + GSAP, kanvas putih tulang, jangkar lingkaran oranye, tipografi Anton/Playfair/Plus Jakarta Sans, 4 zona tata letak, 8 transisi mekanis, 5 aksen kata kunci. Cakupan satu gaya: Format 2 saja.
---
# Poster Editorial Kinetik

**Cakupan: satu gaya, Format 2 `poster-kinetik` kanal jaritangan.** Skill ini tinggal di folder gayanya dan tidak berlaku untuk Format 1 `karakter`, Format 4 `infografis-data`, maupun gaya lain. Aturan mekanis lintas format (angka gerak, rig kamera, kontrak storyboard, SFX) tetap di `skills/_bersama/`; skill ini hanya menambah yang khas gaya.

Sistem desain dan koreografi gerak untuk video vertikal `1080x1920` @ `30fps` di **HyperFrames native (DOM/SVG + GSAP timeline ter-seek deterministik lewat `hf-seek`)**. Mengambil mekanika visual & ritme koreografi dari video referensi `@saungmedia_` (46,37s, 1391 frame @ 30fps) tanpa menyalin aset, teks, atau brand referensi.

---

## 1. Kanvas, Palet, dan Font Terkunci

- **Kanvas**: `1080x1920`, `30fps`. Latar utama putih tulang `#f7f3ea`, ruang negatif dominan (`>= 45%` luas kanvas kosong).
- **Palet 3 warna**:
  - Latar: `#f7f3ea` (kecuali **maksimal 1 beat kontras penuh** menjelang penutup: latar `#111111`–`#1a1a1a` dengan foto/ilustrasi grayscale atmosferik).
  - Tinta: `#141414`.
  - Aksen: `#ff5a00` (tepat 1 elemen oranye dominan per beat).
- **Font (wajib dimuat via `@font-face` lokal `.woff2` di komposisi HyperFrames, dilarang fallback Arial/Georgia)**:
  - **Kata kunci utama**: `Anton` (tebal, uppercase/tegas, `letter-spacing: -1px..0px`, `line-height: 0.96..1.02`).
  - **Aksen kontras**: `Playfair Display` italic (hanya untuk 1 kata penekanan emosional/kontras, maksimal 2–3 beat per video).
  - **Frasa pengantar & sub-teks**: `Plus Jakarta Sans` (`fontWeight: 500..700`, lega, `letter-spacing: -0.3px..0px`).
- **Zona Aman Vertikal (`1080x1920`)**:
  - Horizontal: `x = 86..994` (margin kiri-kanan `8%` = `86px`).
  - Vertikal konten: `y = 260..1536` (atas bebas HUD/TikTok `>= 260px`, bawah bebas caption `<= 1536px`).

---

## 2. Motif Tetap (Fixed HUD — Tidak Ikut Kamera)

Motif berikut dirender di **lapisan HUD teratas (`parallax = 0.0`)** agar menjadi bingkai poster editorial yang stabil saat kanvas di dalamnya bergerak:

1. **Barcode atas**: di tengah atas, `x = 460..620` (`cx = 0.50`, `w = 0.15`), `y = 64..104`, `opacity: 0.85`.
2. **Label kanal di bawah barcode**: `JARITANGAN STUDIO`, horizontal, rata tengah (`cx = 0.50`), `y = 112..136` (tepat di bawah barcode), `18–22px`, `letter-spacing: 6px`, `opacity: 0.7`. Satu-satunya teks identitas kanal di HUD.
3. **Label tepi vertikal dihapus**: label tepi kiri (`PSIKOLOGI UANG`) dan label tepi kanan lama (`JARITANGAN STUDIO`) tidak dipakai lagi; teks nama kanal pindah ke bawah barcode, teks kategori kanal dihilangkan dari frame.
4. **Orbital Bezier Hairline Arcs (Lapisan Latar `parallax = 0.35`)**:
   - 1–2 garis lengkung tipis (`stroke: rgba(20,20,20,0.12)`, `strokeWidth: 2px`, tanpa isi) menyapu diagonal/orbital melintasi kanvas di belakang subjek.
   - Berfungsi mengikat ruang negatif dan menjadi penunjuk arah gerak mata.

---

## 3. Tata Letak Dinamis Antar-Beat (Anti-Monoton)

**LARANGAN KERAS**: Menaruh frasa pengantar dan kata kunci di koordinat `y` yang sama pada 2 beat berturut-turut. Setiap beat wajib memilih salah satu dari **4 pola zona** dan berganti pola antar-beat:

| Pola Zona | Posisi Teks (`y_norm`) | Posisi Subjek & Jangkar (`y_norm`) | Kapan Dipakai |
| :--- | :--- | :--- | :--- |
| **A — Teks Atas, Subjek Bawah** | `y = 0.16..0.30` (`310..575px`), rata kiri/tengah | `y = 0.44..0.72` (`845..1380px`) | Beat penjelasan konsep, perbandingan, atau daftar poin |
| **B — Subjek Atas, Teks Bawah** | `y = 0.56..0.74` (`1075..1420px`), rata kiri/tengah | `y = 0.24..0.52` (`460..1000px`) | Hook, metafora benda besar, atau konklusi angka |
| **C — Teks Tengah sebagai Panggung** | `y = 0.34..0.52` (`650..1000px`), rata tengah, angka/kata raksasa (`180–260px`) | Melingkari/menyatu dengan teks (`r = 0.12..0.28`) | Beat angka tunggal, punchline 1 kata, atau *beat diam* |
| **D — Split Kiri-Kanan / Diagonal** | Teks di `x = 0.10..0.48`, subjek di `x = 0.50..0.88` (atau jalur diagonal `0.25 -> 0.78`) | Jalur diagonal / horizontal penuh `y = 0.42..0.60` | Beat proses bertahap, kurva, atau aliran uang |

- **Tampilan teks lega**: Maksimal **1 kata kunci besar** per beat, maksimal **3 baris** total (pengantar + kata kunci + sub), ruang negatif di sekitar teks minimal `80px`.
- **Nilai sah `composition_zone` di scene spec**: `A_teks_atas`, `B_teks_bawah`, `C_teks_tengah`, `D_split_diagonal` (empat nilai ini wajib dipakai bergantian, tidak boleh sama 2 beat berurutan).

---

## 4. Jangkar Visual: Lingkaran Oranye & Transformasinya

`anchor_element` di scene spec untuk gaya ini selalu **lingkaran oranye** (`#ff5a00`, `wujud: "lingkaran"`). Ia bukan sekadar hiasan statis di belakang objek; ia bertransformasi di depan mata penonton:

1. **Latar Subjek (`r = 220..300px`)**: Berada di belakang potongan subjek B&W/monokrom (`z-index` di bawah subjek, sedikit off-center `±30..60px`).
2. **Cincin Iris / Transisi (`stroke: 6..12px`, tanpa isi)**: Lingkaran terisi menyusut/mengosong jadi cincin garis yang membesar keluar layar (`scale 1.0 -> 3.8` dalam `6–8 frame`) untuk membuka beat baru.
3. **Bola Penanda / Kurva (`r = 38..65px`)**: Menyusut jadi bola oranye yang bergerak di sepanjang lintasan kurva/garis, meninggalkan jejak lingkaran garis (*ghost trail*).
4. **Geometri Aksen (`diamond` / `bar` / `pill`)**: Berubah bentuk menjadi kotak miring (`45deg`), batang pemisah, atau pil highlight di bawah kata kunci.

---

## 5. Lima Teknik Aksen Kata Kunci (Pilih Variasi, Jangan Monoton)

Nilai sah `keyword_accent` di scene spec gaya ini:

1. **`orange_text` — Teks Oranye Kontras**: Kata kunci diwarnai `#ff5a00` dengan `scale 0.86 -> 1.0` (`easeOutBack`, `8–10 frame`).
2. **`caret_wipe` — Caret Typewriter Reveal**: Garis vertikal oranye (`width: 5px`, tinggi = tinggi baris) menyapu dari kiri ke kanan membuka teks secara horizontal (`clip-path: inset(0 X% 0 0)`), durasi `6–10 frame`. Dipakai untuk kata kunci teknis/langkah.
3. **`selection_box` — Selection-Box Highlight**: Kotak garis putus-putus (`2px dashed #141414`) dengan 4 titik sudut kotak oranye (`10x10px` `#ff5a00`) muncul mengelilingi kata kunci tepat pada onset kata VO.
4. **`tilted_pill` — Tilted Orange Pill**: Blok `#ff5a00` miring `-3deg..-5deg` dengan teks putih `#f7f3ea` di dalamnya.
5. **`strikethrough_slash` — Diagonal Strikethrough Slash**: Garis oranye miring `-8deg`, tebal `8–10px`, menyapu dari kiri ke kanan mencoret kata kunci yang disangkal (`width: 0% -> 105%` dalam `6 frame`).

Kelimanya dipakai bergantian; aksen yang sama tidak dipakai lebih dari 2 beat berturut-turut.

---

## 6. Katalog 8 Transisi Elemen-ke-Elemen (5–24 Frame, Tanpa Crossfade)

**DILARANG** memudarkan beat lama dan memunculkan beat baru di tempat yang sama (`opacity 1->0` + `0->1` di posisi statis). Setiap perpindahan beat wajib memakai salah satu dari 8 transisi mekanis (`5–12 frame` standar, `20–24 frame` khusus `liquid_wave_flood`). Nilai sah `transition_out.type` di scene spec gaya ini:

| Nama Transisi (nilai `transition_out.type`) | Durasi | Mekanik Eksekusi di HyperFrames + GSAP | Kapan Dipakai |
| :--- | :--- | :--- | :--- |
| **1. `zoom_portal` (Zoom-Through-Portal)** | `10–12 frame` | Kamera/wrapper beat lama zoom ekstrem (`scale 1.0 -> 6.5`, `easeInCubic`) ke titik fokus rongga huruf (`o`/`0`) atau tengah objek; beat baru sudah berada di dalam portal pada `scale 0.25 -> 1.0` (`easeOutCubic`). | Hook -> Beat 2, atau masuk ke detail contoh |
| **2. `split_curtain` (Center-Split Curtain)** | `7–10 frame` | Beat lama dirender dalam 2 belahan (`clip-path: inset(0 50% 0 0)` dan `inset(0 0 0 50%)`) yang bergeser berlawanan arah (`translateX(0 -> -560px)` dan `0 -> +560px`, `easeInOutCubic`), menyingkap beat baru di belakangnya. | Pergantian topik utama / kontras antar poin |
| **3. `ring_iris` (Expanding Ring Iris)** | `5–8 frame` | Cincin oranye (`border: 10px solid #ff5a00`) membesar dari `r=120px` ke `r=1400px` (`easeOutCubic`) sementara subjek baru `scale(0.65 -> 1.0)` di pusat cincin (dapat didahului *orbital collapse* `6–7 frame`). | Transisi antar metafora subjek atau antar angka |
| **4. `slash_wipe` (Slash / Parallel Line Wipe)** | `6–8 frame` | 1 batang oranye diagonal (`-32deg`, tebal `28px`) ATAU 2 garis horizontal oranye paralel menyapu menembus frame (`0 -> 100%` lebar kanvas) sambil memotong lapisan beat lama. | Transisi cepat antar langkah/poin berurutan |
| **5. `contrast_cut` (Full-Bleed Contrast Cut + Blueprint Out)** | `8 frame` | Potongan tegas ke 1 beat latar gelap (`#141414`) dengan foto/siluet grayscale + push-in lambat; HUD barcode & label berinterpolasi `#141414 <-> #f7f3ea` (`6–8 frame`); lalu wipe putih ke grid blueprint tipis (`90px x 90px`, `rgba(20,20,20,0.10)`) untuk CTA. | Puncak emosi sebelum kesimpulan & CTA |
| **6. `flash_blur` (White Flash + Zoom Blur)** | `6–8 frame` | Layar memutih `opacity 0 -> 1 -> 0` (`easeOutCubic`) sambil beat lama zoom `1.0 -> 1.35` ber-motion blur; beat baru muncul dari `scale 0.9 -> 1.0` saat putih meredup. | Potong bab / pergantian topik keras |
| **7. `spill_wipe` (Color Spill from Bottom)** | `8–12 frame` | Satu bidang warna `#ff5a00` naik dari tepi bawah dengan tepi bergelombang (`clip-path`), **menutup beat lama lalu menyusut ke atas membuka beat baru**. | Pergantian bab terang ↔ gelap / klimaks angka |
| **8. `liquid_wave_flood` (2-Layer Liquid Wave Flood)** | `20–24 frame` | Dua lapisan gelombang sinus `#ff5a00` (lapisan belakang lebih cepat `2–3 frame` & transparan) naik dari bawah; **bedanya dari `spill_wipe`**: kata kunci `Anton` `#f7f3ea` sudah terpasang di dalam masker cairan sehingga langsung tersingkap mulus saat gelombang naik (tanpa menyusut ke atas lagi). | Klimaks angka / perubahan status besar |

Transisi yang sama tidak dipakai lebih dari 2 kali berturut-turut. Transisi `contrast_cut` adalah satu-satunya beat kontras penuh gaya ini (maksimal 1 per video) dan menutup ke penutup blueprint. Untuk mekanik *Card Priority Swap* (`12 frame` dari `gerak-hemat`) di gaya ini, pil pemenang memakai `tilted_pill` `#ff5a00` agar tetap tepat 1 elemen oranye dominan per beat.

---

## 7. Koreografi Morph Antar-Beat (Benang Merah Gaya Ini)

Transisi dan penempatan gaya ini bukan potong-tempel, tapi morph. Aturan mengikat:

- **Subjek visual berbeda tiap beat** dan bermakna dari kalimatnya (kolase/metafora primitif kode sendiri), bukan satu keluarga elemen diulang. Subjek berganti tiap beat.
- **Transisi antar beat adalah morph**: elemen lama bergerak, berputar, dan berubah skala/bentuk menuju posisi dan wujud elemen baru; elemen baru lahir dari keadaan akhir elemen lama. Pudar grup sebagai transisi utama dilarang.
- **Lingkaran oranye bertransformasi fungsi antar beat**: jangkar latar, bola kecil penunjuk, diagram lingkaran/pie, cincin, pegas/jejak gerak, sorotan. Ia benang merah yang berubah peran, bukan dekorasi yang hanya bergeser.
- **Teks dinamis per kata**: frasa pengantar dan kata kunci berpindah posisi, ukuran, dan arah masuk antar beat mengikuti ucapan dan ruang negatif; font display/aksen/badan dipakai bergantian peran.
- **Garis lengkung penghubung tipis** menghubungkan subjek, lingkaran, dan kata kunci, digambar mengikuti gerak beat.
- **Barcode dan label kanal di bawah barcode tetap** sebagai penanda seri; penutup blueprint. Tanpa caption karaoke.

---

## 8. Larangan Mutlak

- **TIDAK ADA** crossfade `beatOp` lambat di tempat yang sama.
- **TIDAK ADA** posisi `keyword` dan `intro` yang identik di 2 beat berturut-turut.
- **TIDAK ADA** font sistem default (`Arial`, `Georgia`); wajib `Anton`, `Playfair Display`, `Plus Jakarta Sans`.
- **TIDAK ADA** caption karaoke bakar, label internal (`b1`, `segmen`), atau lebih dari 1 elemen oranye dominan per beat.
- **TIDAK ADA** penyalinan aset, teks, atau brand video referensi.
- **TIDAK ADA** pemakaian HUD barcode, palet putih tulang, atau 7 transisi di atas pada gaya lain; itu milik Format 2.

---

## 9. Pemeriksaan Preflight Gaya Ini

- `composition_zone` bergantian dari 4 nilai; tidak ada 2 beat berurutan sama.
- `transition_out.type` dari 8 nilai di atas; tidak > 2 kali berturut-turut; `duration_frames` `5–12` (`20–24` untuk `liquid_wave_flood`).
- `clipPath` pada transisi (`split_curtain`, `ring_iris`, `slash_wipe`, `spill_wipe`, `liquid_wave_flood`) wajib memakai `gsap.fromTo()` dengan bentuk awal & akhir sepadan.
- Bukti gerak frame demi frame tiap transisi wajib ada; subjek ilustrasi wajib tampil per frame; tidak ada transisi/detail yang boleh disederhanakan.
- `keyword_accent` dari 5 nilai di atas; tidak > 2 kali berturut-turut.
- `anchor_element.wujud = "lingkaran"`, tepat 1 elemen oranye dominan per beat.
- Teks di dalam `x = 86..994`, `y = 260..1536`; ruang negatif `>= 45%`; ruang sekitar teks `>= 80px`.
- Maksimal 1 beat kontras penuh, dan itu `contrast_cut` pra-penutup.

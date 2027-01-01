# Katalog Teknik Ilustrasi Terukur — Director AveniaSTD

Bank perilaku ilustrasi lintas format dengan durasi terukur pada **`30 fps`**. Semua implementasi berjalan di **HyperFrames native (`DOM/SVG/Canvas/WebGL 2` + GSAP `paused: true` ter-seek deterministik lewat `hf-seek`)**.

**Aturan universal semua teknik:**
- Nol `Math.random()` tanpa seed, nol `Date.now()`, nol `requestAnimationFrame` bebas.
- `hold_ratio >= 55%` pada setiap beat; setelah gerak berakhir, objek **berhenti total** (nol animasi idle/bobbing/pulsing di masa hold, kecuali *moving hold* tipis khusus tubuh karakter Format 1).
- `blur` hanya boleh hadir pada jendela masuk/transisi (`4–12 frame`) dan **wajib tepat `0px` saat hold**.

---

## Peta 6 Keluarga Perilaku (Untuk Audit Variasi)

Episode wajib memakai minimal **`max(3, ceil(N / 2))` teknik berbeda** (maks `2×` per teknik, `0` berurutan) dari minimal **2 keluarga berbeda**:

- **Keluarga A — Aliran & Kemunculan Bertahap**: `receipt_feed`, `perimeter_draw`, `timeline_scrub_pan`
- **Keluarga B — Fisika, Beban & Tegangan**: `weight_crush_tilt`, `fraying_thread_hang`, `fulcrum_balance_tip`
- **Keluarga C — Kartu, Balik & Pewarisan Ruang**: `card_flip_3d`, `card_priority_swap`, `slot_inheritance`
- **Keluarga D — Angka, Data & Ambang**: `digit_morph`, `threshold_spark_fill`
- **Keluarga E — Massa, Swarm & Transformasi**: `dot_matrix_swarm`, `collapse_iris_morph`
- **Keluarga F — Jeda Kontras**: `beat_diam_isolasi`

---

## 1. Keluarga A — Aliran & Kemunculan Bertahap

### 1.1 `receipt_feed` — Receipt / Paper Feed
- **Durasi**: `14–18 frame` total (`0.47–0.60 s`).
- **Mekanik GSAP**: wadah bercelah (`overflow: hidden`) mengeluarkan daftar baris/nota berurutan (`stagger: 3–4 frame`, `y: -100% -> 0%` atau `translateY` per baris, `power4.out`). Opsional gerak kertas utama sedikit memanjang ke bawah.
- **Mode estafet alami**: `momentum_relay` (arah gerak ke bawah/atas dilanjutkan ke `spill_wipe` atau `truck`).
- **Pantangan**: jangan menggulir terus tanpa henti saat hold; baris terakhir mendarat bersih dan diam.
- **Sumber**: `panen-referensi`.

### 1.2 `perimeter_draw` — Stroke Perimeter Draw
- **Durasi**: `12–20 frame` (`0.40–0.67 s`).
- **Mekanik GSAP**: SVG `<rect>`/`<path>` digambar lewat `stroke-dasharray: totalLength` dan `stroke-dashoffset: totalLength -> 0` (`power3.inOut`) sebelum isi muncul (`6–8 frame` overlap terencana atau berurutan).
- **Mode estafet alami**: `anchor_morph` (garis kontur bingkai bertahan membentuk wadah beat berikutnya).
- **Pantangan**: jangan mengubah warna garis secara berkedip sesudah bingkai tertutup.
- **Sumber**: `panen-referensi` (`@kokoh_cheng`, selaras `gerak-hemat`).

### 1.3 `timeline_scrub_pan` — Timeline Scrub Pan
- **Durasi**: `12–16 frame` (`0.40–0.53 s`).
- **Mekanik GSAP**: rel waktu/panggung horizontal digeser (`x: 0 -> -shiftPx`, `power3.inOut`) menggunakan `transform: translate3d(...)`, penanda titik aktif menempel tepat di garis fokus saat berhenti.
- **Mode estafet alami**: `momentum_relay` (kamera `truck`/`pan` mengikuti arah rel yang sama).
- **Pantangan**: jangan menggeser `left`/`margin-left` (gunakan `transform` agar ringan di compositor).
- **Sumber**: `panen-referensi` (`@kokoh_cheng`, selaras `gerak-hemat`).

---

## 2. Keluarga B — Fisika, Beban & Tegangan

### 2.1 `weight_crush_tilt` — Tumpukan Beban Menekan Subjek
- **Durasi**: `14–20 frame` (`0.47–0.67 s`).
- **Mekanik GSAP**: item beban (pil persen/koin/blok) jatuh berurutan (`stagger: 3–4 frame`, `y: -220 -> targetY`, `power2.in`). Saat beban menghantam, subjek di bawahnya memampat (`scaleY: 1.0 -> 0.86`, `scaleX: 1.0 -> 1.07`) dan **miring** (`rotation: 0 -> -9..-14deg`, `power3.out`, `transformOrigin: "bottom center"`). Berhenti tegas di pose miring tertindih.
- **Mode estafet alami**: `slot_inheritance` atau `anchor_morph` (sudut kemiringan mengarah ke transisi `slash_wipe` atau jatuh ke beat baru).
- **Pantangan**: jangan membuat subjek bergoyang-goyang berulang sesudah mendarat; simpan tegangan dalam diam.
- **Sumber**: `panen-referensi`.

### 2.2 `fraying_thread_hang` — Gantung Tali / Tegangan Nyaris Putus
- **Durasi**: `12–18 frame` (`0.40–0.60 s`).
- **Mekanik GSAP**: subjek (mis. kartu ID) berporos di titik gantungan atas (`transformOrigin: "50% 0%"`), melakukan **satu ayunan teredam deterministik** (`rotation: -8 -> +4 -> -1.5 -> 0` atau berhenti miring `-6deg`, `power2.out`) beriringan dengan tarikan/pemutusan garis serat tali (`stroke-dashoffset` atau `clipPath` `fromTo` selama `4–6 frame` tepat di onset kata kunci).
- **Mode estafet alami**: `hard_punctuation` (membuka *Beat Diam* penuh ketegangan) atau `momentum_relay` (jatuh ke bawah membuka beat baru).
- **Pantangan**: **dilarang** berayun bandul terus-menerus (*infinite pendulum*) selama masa hold.
- **Sumber**: `panen-referensi`.

### 2.3 `fulcrum_balance_tip` — Neraca Miring Karena Beban
- **Durasi**: `12–16 frame` (`0.40–0.53 s`).
- **Mekanik GSAP**: palang neraca berporos di titik tumpu tengah (`transformOrigin: "50% 50%"`), pemberat masuk di satu sisi (`4–6 frame`, `power2.in`), lalu palang berputar `rotation: 0 -> ±12..18deg` (`back.out(1.2)`) dan menetap miring.
- **Mode estafet alami**: `anchor_morph` (ujung neraca yang turun menjadi alas kartu/angka beat berikutnya).
- **Pantangan**: jangan memakai sudut miring > `20deg` yang merusak keterbacaan label di `safe_zone`.
- **Sumber**: `benih-director`.

---

## 3. Keluarga C — Kartu, Balik & Pewarisan Ruang

### 3.1 `card_flip_3d` — 3D Card Flip / ScaleX
- **Durasi**: `10–14 frame` (`0.33–0.47 s`).
- **Mekanik GSAP**: kartu depan & belakang di dalam wrapper `perspective: 1200px`, `backface-visibility: hidden`. Animasikan `rotationY: 0 -> 180` (`power3.inOut`) atau fallback `scaleX: 1 -> 0 -> 1` pada raster CPU bila diperlukan, bertukar sisi tepat di `90deg` / titik tengah.
- **Mode estafet alami**: `anchor_morph` (kartu yang sama membawa sisi belakang ke peran beat baru).
- **Pantangan**: jangan membalik kartu dua kali bolak-balik tanpa alasan naratif; pastikan teks sisi belakang tidak terbalik cermin.
- **Sumber**: `panen-referensi` (selaras `gerak-hemat`).

### 3.2 `card_priority_swap` — Card Priority Swap
- **Durasi**: `12 frame` (`0.40 s`).
- **Mekanik GSAP**: gunakan pola `Flip` / delta transform `fromTo` (`power3.inOut`): kartu prioritas naik `zIndex`, `scale: 1.0 -> 1.04`, miring `rotation: ±2 -> 0`, bayangan melebar sesaat saat diangkat lalu kembali rapat; nomor urut bertukar di titik tengah (`frame 6`).
- **Mode estafet alami**: `slot_inheritance` (kartu pemenang tetap berada di panggung saat kartu kalah mundur keluar).
- **Pantangan**: bayangan elevasi wajib kembali rapat setelah mendarat, bukan mengembang terus.
- **Sumber**: `panen-referensi` (selaras `gerak-hemat`).

### 3.3 `slot_inheritance` — Ilustrasi Bergeser & Pewarisan Tempat
- **Durasi**: `10–14 frame` (`0.33–0.47 s`).
- **Mekanik GSAP**: subjek lama bergeser keluar koordinat utamanya (`0..6 frame`, `power3.in`, `x` atau `scale` mengecil ke sisi), lalu subjek baru mendarat tepat mewarisi koordinat/kotak peninggalan tersebut (`4..12 frame`, `power4.out`). Tepat di akhir jendela (`out_frame`), subjek lama **wajib** di-`set` ke `{ autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }`.
- **Mode estafet alami**: `slot_inheritance` (menjadi jembatan paling bersih untuk pergantian subjek tanpa teleportasi).
- **Pantangan**: jangan membiarkan dua subjek bertumpuk tanpa pemisahan gerak/masker; di frame hold hanya subjek pewaris yang aktif.
- **Sumber**: `panen-referensi`.

---

## 4. Keluarga D — Angka, Data & Ambang

### 4.1 `digit_morph` — Digit Morph / 7-Segment / Count-Up
- **Durasi**: `8–14 frame` (`0.27–0.47 s`), berhenti tepat di nilai final lalu **ditahan `>= 45 frame`**.
- **Mekanik GSAP**: hanya digit yang nilainya berubah yang bergeser/morph vertikal (stagger `1–2 frame` pada *7-segment roll*); digit yang sama diam sebagai jangkar. Untuk *count-up*, gunakan proxy GSAP deterministik `{ val: start } -> { val: end }` (`power2.out`).
- **Mode estafet alami**: `anchor_morph` (angka final bertahan atau menyusut menjadi penanda skala di beat berikutnya).
- **Pantangan**: dilarang count-up tanpa nilai awal di naskah, atau angka berdenyut/berubah setelah final.
- **Sumber**: `panen-referensi` (selaras `gerak-hemat`).

### 4.2 `threshold_spark_fill` — Wadah Terisi / Grafik + Threshold Spark
- **Durasi**: `12–18 frame` (`0.40–0.60 s`).
- **Mekanik GSAP**: batang grafik atau lapisan wadah terisi bertahap (`stagger: 2–4 frame`, `power4.out`). Saat melewati garis ambang, munculkan **`8–16` percikan radial** (`6–8 frame`, deterministik dari seed tetap) sekali saja, lalu seluruh elemen berhenti total.
- **Mode estafet alami**: `momentum_relay` (arah naik grafik berlanjut ke `truck`/naik kamera beat berikutnya).
- **Pantangan**: percikan dan glow ambang **tidak boleh** berdenyut loop selama masa hold.
- **Sumber**: `panen-referensi` (selaras `gerak-hemat`).

---

## 5. Keluarga E — Massa, Swarm & Transformasi

### 5.1 `dot_matrix_swarm` — Dot-Matrix Swarm Gather
- **Durasi**: `16–24 frame` (`0.53–0.80 s`).
- **Mekanik GSAP**: posisi awal `N` titik dihasilkan dari **PRNG ber-seed deterministik** (dilarang `Math.random()` polos). Titik bergerak berkumpul dan membesar menuju koordinat formasi target (`power4.out`, opsional stagger tipis `0.5–1 frame`), lalu **berhenti total** pada formasi rapi. Wajib menjaga `hold_ratio >= 55%` (kalau beat terlalu pendek, percepat durasi atau ganti teknik).
- **Mode estafet alami**: `anchor_morph` (satu titik atau siluet formasi berkembang menjadi `ring_iris` / bentuk wadah beat baru).
- **Pantangan**: dilarang titik terus mengambang (*passive micro-bubbles*) sesudah formasi terbentuk.
- **Sumber**: `panen-referensi` (selaras `gerak-hemat`).

### 5.2 `collapse_iris_morph` — Collapse-to-Dot / Stroke-to-Scene Morph
- **Durasi**: `10–17 frame` (`0.33–0.57 s`).
- **Mekanik GSAP**: objek lama menyusut ke pusat titik (`6–7 frame`, `power3.in`), lalu `ring_iris` membuka lewat `gsap.fromTo()` `clip-path: circle(0% at cx% cy%) -> circle(150% at cx% cy%)` (`8–10 frame`, `power2.out`, `immediateRender: false`); varian *stroke-to-scene* mempertahankan garis dasar sebagai siluet wadah beat baru.
- **Mode estafet alami**: `anchor_morph` (pusat titik jadi sumbu pembuka beat baru).
- **Pantangan**: dilarang `gsap.to(..., { clipPath: ... })` tanpa state awal `fromTo` sepadan.
- **Sumber**: `panen-referensi` (selaras `gerak-hemat` & `katalog-transisi`).

---

## 6. Keluarga F — Jeda Kontras

### 6.1 `beat_diam_isolasi` — Beat Diam / Staging Isolasi
- **Durasi**: `6–9 frame` masuk + **`hold >= 45 frame`** (`>= 1.5 s`).
- **Mekanik GSAP**: satu objek atau angka tunggal + satu kata kunci mendarat singkat (`power4.out`), ruang negatif **`>= 70%`**, elemen pengganggu lain disembunyikan/dibekukan. Kamera boleh `hold` (diam terancang, maks 2× per episode) atau `dolly_in` ultra-halus tanpa blur.
- **Mode estafet alami**: `hard_punctuation` (menahan napas sebelum resolusi atau CTA).
- **Pantangan**: dilarang menambah partikel/ikon pengisi "biar tidak sepi".
- **Sumber**: `panen-referensi` (selaras `gerak-hemat`).

---

## 7. Templat Mencatat Teknik Baru (Wajib Diisi)

Saat Director menciptakan perilaku baru di sebuah episode atau memanen teknik baru dari `bedah-video-referensi`, tambahkan entri baru mengikuti format ini di keluarga yang sesuai:

```markdown
### X.Y `<id_teknik>` — <Nama Ringkas>
- **Durasi**: `<min–max> frame` (`<detik> s`).
- **Mekanik GSAP**: <properti transform/clipPath/SVG, easing, stagger, titik deterministik `hf-seek`>.
- **Mode estafet alami**: `<slot_inheritance | anchor_morph | momentum_relay | hard_punctuation>`.
- **Pantangan**: <batas hold/blur/idle/zona aman>.
- **Sumber**: `<panen:nama-rujukan | episode:ep-id>`.
```

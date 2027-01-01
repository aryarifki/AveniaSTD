# Katalog Teknik Ilustrasi Terukur — Director AveniaSTD

Bank perilaku ilustrasi lintas format dengan durasi terukur pada **`30 fps`**. Semua implementasi berjalan di **HyperFrames native (`DOM/SVG/Canvas/WebGL 2` + GSAP `paused: true` ter-seek deterministik lewat `hf-seek`)**.

**Aturan universal semua teknik:**
- Nol `Math.random()` tanpa seed, nol `Date.now()`, nol `requestAnimationFrame` bebas.
- `hold_ratio >= 55%` pada setiap beat; setelah gerak berakhir, objek **berhenti total** (nol animasi idle/bobbing/pulsing di masa hold, kecuali *moving hold* tipis khusus tubuh karakter Format 1).
- `blur` hanya boleh hadir pada jendela masuk/transisi (`4–12 frame`) dan **wajib tepat `0px` saat hold**.

---

## Peta 6 Keluarga Perilaku (29 Teknik Baku + 3 Variasi Baru)

Episode wajib memakai minimal **`max(3, ceil(N / 2))` teknik berbeda** (maks `2×` per teknik, `0` berurutan) dari minimal **2 keluarga berbeda**:

- **Keluarga A — Aliran & Kemunculan Bertahap (8)**: `receipt_feed`, `perimeter_draw`, `timeline_scrub_pan`, `split_flap_countdown`, `calendar_range_sweep`, `step_spotlight_widget`, `highlighter_sweep`, `radial_reaction_burst`
- **Keluarga B — Fisika, Beban & Tegangan (7)**: `weight_crush_tilt`, `fraying_thread_hang`, `fulcrum_balance_tip`, `card_drop_to_stage`, `signpost_blame_fan`, `lightning_crack_split`, `strike_out_cancel`
- **Keluarga C — Kartu, Balik & Pewarisan Ruang (5)**: `card_flip_3d`, `card_priority_swap`, `slot_inheritance`, `eye_gaze_shift`, `slot_reel_lock`
- **Keluarga D — Angka, Data & Ambang (4)**: `digit_morph`, `threshold_spark_fill`, `multi_fader_panel`, `spread_gap_widen`
- **Keluarga E — Massa, Swarm & Transformasi (4)**: `dot_matrix_swarm`, `collapse_iris_morph`, `persistent_world_stage`, `persistent_hud_tracker`
- **Keluarga F — Jeda Kontras (1)**: `beat_diam_isolasi`
- **Variasi Baru Director (Bagian 7)**: `V1 scanner_bar_reveal`, `V2 receipt_tear_drop`, `V3 fader_threshold_cascade`

---

## 1. Keluarga A — Aliran & Kemunculan Bertahap

### 1.1 `receipt_feed` — Receipt / Paper Feed
- **Durasi**: `14–18 frame` total (`0.47–0.60 s`); varian berbaris terikat VO `5–7 frame`/baris (`power4.out`).
- **Mekanik GSAP**: wadah bercelah (`overflow: hidden`) mengeluarkan daftar baris/nota berurutan (`stagger: 3–4 frame`, `y: -100% -> 0%` atau `translateY` per baris, `power4.out`). Opsional gerak kertas utama memanjang ke bawah.
- **Terukur dari bedah (`DhSpXHShrAn f=615–867`)**: setiap baris keluar `5–7 frame` (`power4.out`) mengikuti item narasi, baris total `12 frame`, riak ikon lanjutan `stagger 3–4 frame` (`f=833–845`), lalu seluruh blok geser keluar kiri `12 frame` (`f=867–878`).
- **Syarat pakai**: cocok untuk daftar biaya/item yang bertambah; tiap baris harus singkat agar terbaca sebelum baris berikutnya mendarat.
- **Mode estafet alami**: `momentum_relay` (arah gerak ke bawah/atas atau geser kiri diteruskan ke beat baru).
- **Pantangan**: jangan menggulir terus tanpa henti saat hold; baris terakhir mendarat bersih dan diam.
- **Sumber**: `panen:DhSpXHShrAn`.

### 1.2 `perimeter_draw` — Stroke Perimeter Draw
- **Durasi**: `12–20 frame` (`0.40–0.67 s`).
- **Mekanik GSAP**: SVG `<rect>`/`<path>` digambar lewat `stroke-dasharray: totalLength` dan `stroke-dashoffset: totalLength -> 0` (`power3.inOut`) sebelum isi muncul (`6–8 frame` overlap terencana atau berurutan).
- **Terukur dari bedah REA (`DhSpXHShrAn f=1040–1087`)**: garis rangka rumah digambar penuh `~20–29 frame` disertai gesekan pena terisolasi di stem `f=1058–1087` (`960 ms`, `-5.7 dB` vs puncak VO); di AveniaSTD dipadatkan `12–20 frame`.
- **Mode estafet alami**: `anchor_morph` (garis kontur bingkai bertahan membentuk wadah beat berikutnya).
- **Pantangan**: jangan mengubah warna garis secara berkedip sesudah bingkai tertutup.
- **Sumber**: `panen:DhSpXHShrAn` (selaras `gerak-hemat`).

### 1.3 `timeline_scrub_pan` — Timeline Scrub Pan
- **Durasi**: `12–16 frame` (`0.40–0.53 s`).
- **Mekanik GSAP**: rel waktu/panggung horizontal digeser (`x: 0 -> -shiftPx`, `power3.inOut`) menggunakan `transform: translate3d(...)`, penanda titik aktif menempel tepat di garis fokus saat berhenti.
- **Terukur dari bedah REA (`DhSpXHShrAn f=1658–1685`)**: rel tahun bergeser dengan transisi `slide 0.3 s` (`9 frame`) disertai *whoosh* terisolasi `540 ms` (`-6.4 dB` vs puncak VO).
- **Mode estafet alami**: `momentum_relay` (kamera `truck`/`pan` mengikuti arah rel yang sama).
- **Pantangan**: jangan menggeser `left`/`margin-left` (gunakan `transform` agar ringan di compositor).
- **Sumber**: `panen:DhSpXHShrAn` (selaras `gerak-hemat`).

### 1.4 `split_flap_countdown` — Split-Flap Clock / Desk Calendar Flip
- **Durasi**: `8–12 frame` per lembaran/flap (`0.27–0.40 s`), `power2.inOut`.
- **Mekanik GSAP**: paruh atas kartu digit/tanggal melipat `scaleY: 1 -> 0` (`transformOrigin: "bottom center"`, `4–6f`) lalu paruh bawah terbuka `scaleY: 0 -> 1` (`transformOrigin: "top center"`, `4–6f`); opsional lingkaran penanda tinta digambar lewat `stroke-dashoffset` (`9–12 frame`).
- **Syarat pakai**: dipakai saat narasi mengunci tanggal, jam rilis, atau tenggat spesifik yang memicu reaksi beat berikutnya.
- **Mode estafet alami**: `slot_inheritance` (jam/kalender mengecil turun mewariskan panggung atas ke akibatnya).
- **Pantangan**: batasi maks 1–2 flip per beat agar tidak memakan anggaran gerak dan menurunkan `hold_ratio`.
- **Sumber**: `panen:DhkzA5HhSZC` (`f=0–348`).

### 1.5 `calendar_range_sweep` — Calendar / Grid Range Sweep
- **Durasi**: `15–22 frame` total (`0.50–0.73 s`), `stagger: 1–2 frame` per sel, `power2.out`.
- **Mekanik GSAP**: kisi kalender/tabel tampil diam dulu, badge tanggal awal muncul (`4–6f`), blok sel di antara dua titik menyapu warna/sorotan berurutan mengikuti arah baca (`stagger 1–2f`), lalu badge tanggal akhir mengunci dengan `back.out(1.4)`.
- **Syarat pakai**: cocok untuk menjelaskan jendela tunggu, rentang jatuh tempo, atau periode di antara dua peristiwa.
- **Mode estafet alami**: `anchor_morph` (badge akhir menjadi titik pusat transisi `ring_iris`/`zoom_portal`).
- **Pantangan**: jangan membiarkan sel berkedip ulang sesudah sapuan tiba di tanggal akhir.
- **Sumber**: `panen:DhkzA5HhSZC` (`f=457–632`).

### 1.6 `step_spotlight_widget` — Step Spotlight List + Micro-Widget
- **Durasi**: `8–12 frame` per perpindahan sorotan baris (`0.27–0.40 s`), `power3.out`.
- **Mekanik GSAP**: 2–4 baris langkah tersusun vertikal; baris aktif naik kontras & skala tipis (`scale: 1.0 -> 1.02`, baris lain turun `opacity: 0.35`) bersamaan dengan **satu aksi singkat** micro-widget di sisi kanan (kotak menyusut, cincin progres `stroke-dashoffset`, atau saklar *toggle* bergeser lalu diam).
- **Syarat pakai**: dipakai pada ringkasan taktik/aturan praktis (bukan slide bullet statis).
- **Mode estafet alami**: `momentum_relay` (sorotan terakhir turun ke resolusi/beat berikutnya).
- **Pantangan**: maksimal satu widget aktif bergerak per langkah; dilarang saklar atau cincin berdenyut saat hold.
- **Sumber**: `panen:DhkzA5HhSZC` (`f=1662–1870`).

### 1.7 `highlighter_sweep` — Editorial Card + Highlighter Pen Sweep
- **Durasi**: kartu masuk `10–14 frame` (`power4.out`) + sapuan stabilo `6–9 frame` (`power2.out`).
- **Mekanik GSAP**: kartu kutipan/fakta mendarat tegas dari bawah (`y: 40 -> 0`), lalu pita stabilo di belakang frasa kunci tersapu memakai `gsap.fromTo()` `clip-path: inset(0% 100% 0% 0%) -> inset(0% 0% 0% 0%)` (`immediateRender: false`).
- **Syarat pakai**: ideal untuk menegaskan frasa penting dari laporan, opini, atau aturan tertulis berlabel sumber.
- **Mode estafet alami**: `slot_inheritance` (kartu opini keluar atau menyusut menjadi data pembuktiannya).
- **Pantangan**: dilarang menyapu stabilo pada seluruh paragraf penuh; hanya 1 frasa pendek per kartu.
- **Sumber**: `panen:DhU0FM5hT7C` (`f=120–234`).

### 1.8 `radial_reaction_burst` — Radial Acoustic Rings & Reaction Burst
- **Durasi**: `10–16 frame` total (`0.33–0.53 s`), `stagger: 2–3 frame`, `back.out(1.3)`.
- **Mekanik GSAP**: 2–3 cincin gelombang konsentris mengembang dari sumber suara (`scale: 0.4 -> 1.3`, `opacity: 0.9 -> 0.25`, `power3.out`) bersama 2–4 balon reaksi yang mekar keluar dari poros pusat secara deterministik (`transform: translate3d(...) scale(...)`), lalu seluruh elemen berhenti total.
- **Terukur dari bedah REA (`DhU0FM5hT7C f=804–1020`)**: rangkaian *pop/bloop* beruntun mengiringi pancaran megafon dan balon reaksi (`90–970 ms`, `-6.5..-9.3 dB` vs puncak VO).
- **Syarat pakai**: tepat untuk menggambarkan kebisingan opini publik atau reaksi berantai sebelum mengunci satu kesimpulan.
- **Mode estafet alami**: `slot_inheritance` (balon reaksi mereda/hilang digantikan satu target utama).
- **Pantangan**: nol denyut/loop gelombang saat hold; batasi maks 4 balon reaksi di dalam `safe_zone`.
- **Sumber**: `panen:DhU0FM5hT7C`.

---

## 2. Keluarga B — Fisika, Beban & Tegangan

### 2.1 `weight_crush_tilt` — Tumpukan Beban Menekan Subjek
- **Durasi**: `14–20 frame` (`0.47–0.67 s`).
- **Mekanik GSAP**: item beban (pil persen/koin/blok) jatuh berurutan (`stagger: 3–4 frame`, `y: -220 -> targetY`, `power2.in`). Saat beban menghantam, subjek di bawahnya memampat (`scaleY: 1.0 -> 0.86`, `scaleX: 1.0 -> 1.07`) dan **miring** (`rotation: 0 -> -9..-14deg`, `power3.out`, `transformOrigin: "bottom center"`). Berhenti tegas di pose miring tertindih.
- **Terukur dari bedah**: `DhSpXHShrAn` (`f=1227–1268`, 2 pil jatuh berdurasi `15f` dan `20f` menekan atap rumah garis) dan `DhU0FM5hT7C` (`f=351–576`, 3 kartu metrik jatuh ke atap `9–16f` memicu pantulan & kenaikan level air).
- **Syarat pakai**: dipakai saat narasi menunjukkan beban bertumpuk yang menekan daya tahan subjek.
- **Mode estafet alami**: `slot_inheritance` atau `anchor_morph` (sudut kemiringan mengarah ke transisi `slash_wipe` atau jatuh ke beat baru).
- **Pantangan**: jangan membuat subjek bergoyang-goyang berulang sesudah mendarat; simpan tegangan dalam diam.
- **Sumber**: `panen:DhSpXHShrAn`, `panen:DhU0FM5hT7C`.

### 2.2 `fraying_thread_hang` — Gantung Tali / Tegangan Nyaris Putus
- **Durasi**: `12–18 frame` (`0.40–0.60 s`).
- **Mekanik GSAP**: subjek (mis. kartu ID) berporos di titik gantungan atas (`transformOrigin: "50% 0%"`), melakukan **satu ayunan teredam deterministik** (`rotation: -8 -> +4 -> -1.5 -> 0` atau berhenti miring `-6deg`, `power2.out`) beriringan dengan tarikan/pemutusan garis serat tali (`stroke-dashoffset` atau `clipPath` `fromTo` selama `4–6 frame` tepat di onset kata kunci).
- **Terukur dari bedah (`DhSpXHShrAn f=1815–1890`)**: isolasi satu kartu berlangsung `19–22 frame`, efek retak/kilat serat di tengah tali berlangsung `8–15 frame` (`f=1846–1860`), lalu seluruh komposisi membeku tegang tanpa ayunan lanjutan.
- **Syarat pakai**: ideal untuk narasi ketergantungan pada satu sumber pendapatan atau titik kegagalan tunggal.
- **Mode estafet alami**: `hard_punctuation` (membuka *Beat Diam* penuh ketegangan) atau `momentum_relay` (jatuh ke bawah membuka beat baru).
- **Pantangan**: **dilarang** berayun bandul terus-menerus (*infinite pendulum*) selama masa hold.
- **Sumber**: `panen:DhSpXHShrAn`.

### 2.3 `fulcrum_balance_tip` — Neraca Miring Karena Beban
- **Durasi**: `12–16 frame` (`0.40–0.53 s`).
- **Mekanik GSAP**: palang neraca berporos di titik tumpu tengah (`transformOrigin: "50% 50%"`), pemberat masuk di satu sisi (`4–6 frame`, `power2.in`), lalu palang berputar `rotation: 0 -> ±12..18deg` (`back.out(1.2)`) dan menetap miring.
- **Mode estafet alami**: `anchor_morph` (ujung neraca yang turun menjadi alas kartu/angka beat berikutnya).
- **Pantangan**: jangan memakai sudut miring > `20deg` yang merusak keterbacaan label di `safe_zone`.
- **Sumber**: `benih-director`.

### 2.4 `card_drop_to_stage` — Card Shrink-Drop Onto Persistent Stage
- **Durasi**: `10–16 frame` (`0.33–0.53 s`), `power3.in` menuju benturan + `4–6 frame` recoil/debris.
- **Mekanik GSAP**: kartu metrik di slot atas menyusut (`scale: 1.0 -> 0.30`) dan jatuh lurus ke panggung objek di zona bawah (`y` menuju permukaan atap/wadah), memicu recoil singkat (`y: +6 -> 0`) dan pembaruan bar status bawah, sementara kartu metrik berikutnya langsung mewarisi slot atas.
- **Syarat pakai**: pasangan alami `persistent_world_stage` saat beberapa faktor tekanan/data menumpuk ke satu objek sama.
- **Mode estafet alami**: `slot_inheritance` (ruang kartu atas terus diwarisi item berikutnya sambil jejak tekanan terkumpul di bawah).
- **Pantangan**: serpihan benturan hanya boleh melayang singkat (`4–6 frame`), lalu wajib menghilang atau diam menempel.
- **Sumber**: `panen:DhU0FM5hT7C` (`f=260–576`).

### 2.5 `signpost_blame_fan` — Signpost Multi-Direction Flip Arrows
- **Durasi**: `4–6 frame` per papan panah (`0.13–0.20 s`), `back.out(1.4)`.
- **Mekanik GSAP**: tiang tengah tumbuh dari panggung (`scaleY: 0 -> 1`, `transformOrigin: "bottom center"`, `8–10 frame`), lalu papan panah mekar bergantian kiri-kanan (`scaleX: 0 -> 1` dari poros tiang, mengikuti onset tiap kata di VO).
- **Syarat pakai**: efektif untuk menggambarkan kebingungan arah, banyak alasan/alibi, atau saling menyalahkan.
- **Mode estafet alami**: `anchor_morph` (tiang pusat bisa bertahan atau menyusut jadi garis sumbu beat baru).
- **Pantangan**: batasi maks 4 papan panah agar ruang negatif tetap lega dan teks tetap terbaca di `safe_zone`.
- **Sumber**: `panen:DhU0FM5hT7C` (`f=556–810`).

### 2.6 `lightning_crack_split` — Center Crack / Lightning Split
- **Durasi**: `8–12 frame` (`0.27–0.40 s`).
- **Mekanik GSAP**: jalur retak SVG digambar cepat dari atas ke bawah lewat `stroke-dashoffset` (`4–6 frame`, `power4.out`) bersamaan dengan pemisahan dua paruh teks/angka atau objek ke kiri-kanan (`x: ±14..24px`, `rotation: ±2deg`, `power3.out`), lalu berhenti tegang.
- **Syarat pakai**: kuat untuk pembuka (*hook*) bertema perpecahan, krisis, atau koreksi tajam.
- **Mode estafet alami**: `hard_punctuation` atau `split_curtain` (garis retak menjadi garis belah transisi).
- **Pantangan**: dilarang efek kilat berkedip ulang atau getar kamera berkepanjangan sesudah retak mendarat.
- **Sumber**: `panen:DhU0FM5hT7C` (`f=50–77`).

### 2.7 `strike_out_cancel` — Strike-Out / Sequential Cancel Slash
- **Durasi**: `6–10 frame` (tunggal) atau `10–14 frame` (3 item beruntun, `stagger: 3–4 frame`), `power3.out`.
- **Mekanik GSAP**: garis coret diagonal/horizontal SVG (`stroke-dashoffset: totalLength -> 0` atau batang `scaleX: 0 -> 1`, `transformOrigin: "left center"`) melintas di atas pil klaim/opsi bersamaan dengan penurunan kontras blok tercoret (`opacity: 1 -> 0.35`, `y: +2px`), lalu berhenti diam.
- **Terukur dari bedah REA**: `DhkzA5HhSZC f=630–650` (1 coretan diagonal, stem `190 ms / 5.7f`, `-7.7 dB` vs puncak VO) dan `DhSpXHShrAn f=2353–2364` (3 coretan beruntun, stem `370 ms / 11.1f`, `-5.6 dB` vs puncak VO, `zcr=0.459`).
- **Syarat pakai**: kuat untuk menyingkirkan faktor di luar kendali, asumsi keliru, atau mitos sebelum menyorot opsi yang tersisa.
- **Mode estafet alami**: `slot_inheritance` atau `hard_punctuation`.
- **Pantangan**: ketebalan garis coret `>= 3px` agar terbaca jelas di layar ponsel; nol getar atau kedip ulang saat hold.
- **Sumber**: `panen:DhkzA5HhSZC`, `panen:DhSpXHShrAn`.

---

## 3. Keluarga C — Kartu, Balik & Pewarisan Ruang

### 3.1 `card_flip_3d` — 3D Card Flip / ScaleX (+ Laser Scanner Variant)
- **Durasi**: `10–14 frame` per kartu (`0.33–0.47 s`), `power3.inOut`.
- **Mekanik GSAP**: kartu depan & belakang di dalam wrapper `perspective: 1200px`, `backface-visibility: hidden`. Animasikan `rotationY: 0 -> 180` (atau fallback `scaleX: 1 -> 0 -> 1` pada raster CPU), bertukar sisi tepat di `90deg` / titik tengah.
- **Terukur dari bedah (`DhSpXHShrAn f=1725–1785`)**: varian *Laser Scanner Flip* menyapu 3 kartu secara horizontal (`~55–60 frame` total, `12–14 frame` flip per kartu) di mana tiap kartu melewati `rotationY = 90deg` tepat saat sinar pemindai berada di sumbu tengahnya. Verifikasi stem REA (`f=1721–1775`): sapuan/dengung pemindai berlangsung kontinu `1790 ms / 53.7 frame` (`-7.9 dB` vs puncak VO) — mengoreksi ukur campuran manual `290 ms`.
- **Syarat pakai**: dipakai untuk menyingkap realitas di balik permukaan (harga vs biaya tersembunyi, peran lama vs terganti otomatisasi).
- **Mode estafet alami**: `anchor_morph` (kartu yang sama membawa sisi belakang ke peran beat baru).
- **Pantangan**: jangan membalik kartu dua kali bolak-balik tanpa alasan naratif; pastikan teks sisi belakang tidak terbalik cermin.
- **Sumber**: `panen:DhSpXHShrAn` (selaras `gerak-hemat`).

### 3.2 `card_priority_swap` — Card Priority Swap
- **Durasi**: `12–17 frame` (`0.40–0.57 s`), `power3.inOut`.
- **Mekanik GSAP**: gunakan pola `Flip` / delta transform `fromTo`: kartu prioritas naik `zIndex`, `scale: 1.0 -> 1.04`, miring `rotation: ±2 -> 0`, tepi aksen menyala dan bayangan melebar sesaat saat diangkat lalu kembali rapat; nomor urut bertukar di titik tengah (`frame 6–8`).
- **Terukur dari bedah (`DhSpXHShrAn f=2375–2440`)**: highlight tepi kontras + pertukaran posisi vertikal selesai dalam `12–17 frame`, lalu dua kartu berhenti rapi di urutan baru.
- **Syarat pakai**: efektif untuk membalik urutan kebiasaan atau meluruskan prioritas yang keliru.
- **Mode estafet alami**: `slot_inheritance` (kartu pemenang tetap berada di panggung saat kartu kalah mundur keluar).
- **Pantangan**: bayangan elevasi wajib kembali rapat setelah mendarat, bukan mengembang terus.
- **Sumber**: `panen:DhSpXHShrAn` (selaras `gerak-hemat`).

### 3.3 `slot_inheritance` — Ilustrasi Bergeser & Pewarisan Tempat
- **Durasi**: `10–14 frame` (`0.33–0.47 s`).
- **Mekanik GSAP**: subjek lama bergeser keluar atau mengecil pindah koordinat (`0..6 frame`, `power3.in`), lalu subjek baru mendarat tepat mewarisi koordinat/kotak peninggalan tersebut (`4..12 frame`, `power4.out`). Tepat di akhir jendela (`out_frame`), subjek lama **wajib** di-`set` ke `{ autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }`.
- **Terukur dari bedah (3 titik)**:
  - `DhkzA5HhSZC f=49–111`: jam papan balik mengecil turun mewariskan panggung atas ke lonjakan objek.
  - `DhSpXHShrAn f=867–878`: struk bergeser keluar kiri (`12 frame`), tempatnya langsung diwarisi layar 7-segment.
  - `DhU0FM5hT7C f=351–444`: kartu atas jatuh ke atap rumah sementara kartu baru langsung mewarisi slot atas.
- **Syarat pakai**: jembatan standar paling bersih untuk berganti subjek tanpa kesan teleportasi.
- **Mode estafet alami**: `slot_inheritance`.
- **Pantangan**: jangan membiarkan dua subjek bertumpuk tanpa pemisahan gerak/masker; di frame hold hanya subjek pewaris yang aktif.
- **Sumber**: `panen:DhkzA5HhSZC`, `panen:DhSpXHShrAn`, `panen:DhU0FM5hT7C`.

### 3.4 `eye_gaze_shift` — Eye-Gaze Focus Shift
- **Durasi**: kedip `6–8 frame` (`scaleY: 1 -> 0.15 -> 1`), mengecil ke jangkar atas `10–12 frame`, geser pupil `5–7 frame` (`power3.out`).
- **Mekanik GSAP**: ikon mata grafis berkedip sekali, naik dan menyusut menjadi penunjuk arah di atas ruang komparasi, lalu pupil bergeser `x: ±18..26px` mengikuti kartu pembanding kiri atau kanan saat kartu itu mendarat.
- **Syarat pakai**: efektif untuk kalimat transisi *"yang sebenarnya perlu dilihat bukan ini, tapi..."*.
- **Mode estafet alami**: `slot_inheritance` (dua kartu pembanding mengisi panggung di bawah mata).
- **Pantangan**: jangan membiarkan pupil melirik terus-menerus selama hold.
- **Sumber**: `panen:DhkzA5HhSZC` (`f=1090–1195`).

### 3.5 `slot_reel_lock` — Slot-Machine Reel Lock
- **Durasi**: `14–20 frame` (`0.47–0.67 s`).
- **Mekanik GSAP**: 3–4 label bergulir vertikal di dalam wadah bermasker (`overflow: hidden`) dengan `filter: blur(4px)` **hanya selama gulir aktif**, lalu rem mendadak (`back.out(1.3)`) dan `blur(0px)` tepat saat label final mengunci di dalam bingkai kontras.
- **Syarat pakai**: kuat untuk mematahkan daftar kambing hitam dan mengunci siapa pemegang tanggung jawab sebenarnya.
- **Mode estafet alami**: `hard_punctuation` (mengunci perhatian sebelum jeda/pivot) atau `impulse_punch_in`.
- **Pantangan**: wajib tepat `blur(0px)` segera setelah berhenti; dilarang menggulir ulang tanpa alasan narasi.
- **Sumber**: `panen:DhU0FM5hT7C` (`f=1050–1241`).

---

## 4. Keluarga D — Angka, Data & Ambang

### 4.1 `digit_morph` — Digit Morph / 7-Segment / Count-Up
- **Durasi**: `8–14 frame` (`0.27–0.47 s`), berhenti tepat di nilai final lalu **ditahan `>= 45 frame`**.
- **Mekanik GSAP**: hanya digit yang nilainya berubah yang bergeser/morph vertikal (stagger `1–2 frame` pada *7-segment roll*); digit yang sama diam sebagai jangkar. Untuk *count-up*, gunakan proxy GSAP deterministik `{ val: start } -> { val: end }` (`power2.out`).
- **Terukur dari bedah (`DhSpXHShrAn`)**: flip digit tahun `10–14 frame` (`f=53–76`), gulir 7-segment indikator harga (`f=887–919`), dan gulir vertikal persen awal→puncak (`f=1415–1452`).
- **Syarat pakai**: hanya bila ada angka awal dan angka akhir yang disebut di naskah/brief.
- **Mode estafet alami**: `anchor_morph` (angka final bertahan atau menyusut menjadi penanda skala di beat berikutnya).
- **Pantangan**: dilarang count-up tanpa nilai awal di naskah, atau angka berdenyut/berubah setelah final.
- **Sumber**: `panen:DhSpXHShrAn` (selaras `gerak-hemat`).

### 4.2 `threshold_spark_fill` — Wadah Terisi / Grafik + Threshold Spark (+ 2×5 Pictogram)
- **Durasi**: `12–20 frame` (`0.40–0.67 s`), `stagger: 2–4 frame`, `power4.out`.
- **Mekanik GSAP**: batang grafik, lapisan wadah, atau *2×5 pictogram partial fill* terisi dari bawah ke atas memakai `clipPath` `fromTo` sepadan. Saat melewati garis ambang, munculkan **`8–16` percikan radial** (`6–10 frame`, deterministik dari seed tetap) sekali saja, lalu seluruh elemen berhenti total.
- **Terukur dari bedah (`DhSpXHShrAn`)**: pil angka menembus garis ambang memicu percikan `8–10 frame` (`f=226–256`); varian *2×5 pictogram partial fill* mengisi siluet proporsional dalam `14–20 frame` (`f=2085–2132`).
- **Syarat pakai**: cocok untuk perbandingan proporsi orang, rasio literasi, atau pelanggaran batas angka penting.
- **Mode estafet alami**: `momentum_relay` (arah naik grafik berlanjut ke `truck`/naik kamera beat berikutnya).
- **Pantangan**: percikan dan glow ambang **tidak boleh** berdenyut loop selama masa hold.
- **Sumber**: `panen:DhSpXHShrAn` (selaras `gerak-hemat`).

### 4.3 `multi_fader_panel` — Multi-Channel Vertical Fader Panel (+ Reversal Plunge)
- **Durasi**: `12–17 frame` per perpindahan tuas (`0.40–0.57 s`).
- **Mekanik GSAP**: 3 kanal vertikal terpisah; tiap tuas bergerak lewat `y` (`power3.out` untuk naik/turun normal, `power3.in` untuk anjlok mendadak disertai pergantian lencana tag). Untuk varian *whipsaw* (bolak-balik), batasi total osilasi maks `14–18 frame` lalu berhenti tegas.
- **Terukur dari bedah REA (`DhkzA5HhSZC packaging.md/timeline.md`)**: pita 3 tab skenario menetap `25.2–48.6 s` melintasi 3 transisi `wipe 0.3 s` (`9 frame`), disertai UI *ding* & *whoosh* `-12..-14 dB` vs puncak VO.
- **Syarat pakai**: ideal untuk menjelaskan efek skenario ganda (mis. jika variabel X naik, maka A naik sedangkan B dan C tertekan).
- **Mode estafet alami**: `slot_inheritance` (bingkai tab/skenario tetap di atas saat isi skenario berganti).
- **Pantangan**: jangan menggerakkan ketiga tuas tanpa urutan atau makna berbeda; dilarang tuas bergoyang saat hold.
- **Sumber**: `panen:DhkzA5HhSZC` (`f=746–1462`).

### 4.4 `spread_gap_widen` — Dual-Line Spread Widening & Slippage Jump
- **Durasi**: `14–20 frame` (`0.47–0.67 s`), `power3.out`.
- **Mekanik GSAP**: dua garis sejajar bergerak melintasi garis batas waktu vertikal, lalu sesudah batas itu berpisah simetris ke atas dan bawah membentuk pita celah berarsir (`clipPath` `fromTo` sepadan atau SVG path). Terakhir, titik target melompat vertikal dari garis putus-putus dalam `6–8 frame`.
- **Syarat pakai**: sangat jelas untuk menjelaskan selisih biaya tersembunyi, *spread* melebar, atau melesetnya ekspektasi vs realisasi eksekusi.
- **Mode estafet alami**: `anchor_morph` (area celah melebar bisa membuka portal ke rincian angkanya).
- **Pantangan**: jangan memakai animasi garis hidup tak berujung (*live ticker loop*) di masa hold.
- **Sumber**: `panen:DhkzA5HhSZC` (`f=1902–1978`).

---

## 5. Keluarga E — Massa, Swarm & Transformasi

### 5.1 `dot_matrix_swarm` — Dot-Matrix Swarm Gather (+ Radial Ring Expansion)
- **Durasi**: `16–24 frame` (`0.53–0.80 s`), `power4.out`.
- **Mekanik GSAP**: posisi awal `N` titik dihasilkan dari **PRNG ber-seed deterministik** (dilarang `Math.random()` polos). Titik bergerak berkumpul ke formasi target atau mekar membentuk cincin konsentris baru (`stagger: 0.5–1 frame`), lalu **berhenti total** pada formasi rapi. Wajib menjaga `hold_ratio >= 55%`.
- **Terukur dari bedah (`DhSpXHShrAn`)**:
  - *Pyramid Gather* (`f=1555–1615`): di video referensi berlangsung `~60 frame` (verifikasi stem REA `f=1558–1616`: bunyi akumulasi titik berlangsung penuh `1950 ms / 58.5 frame`, `-9.7 dB` vs puncak VO); **di AveniaSTD wajib dipadatkan menjadi `16–24 frame`** agar `hold_ratio >= 55%` tetap terpenuhi, lalu berhenti total (`chg < 1%`).
  - *Radial Ring Expansion* (`f=1935–1972`): cincin titik baru mekar melingkar dari pusat selama `16–21 frame`, lalu diam total.
- **Syarat pakai**: selalu tampilkan legenda skala bila titik mewakili jumlah orang/unit.
- **Mode estafet alami**: `anchor_morph` (satu titik atau siluet formasi berkembang menjadi `ring_iris` / bentuk wadah beat baru).
- **Pantangan**: dilarang titik terus mengambang (*passive micro-bubbles*) sesudah formasi terbentuk.
- **Sumber**: `panen:DhSpXHShrAn` (selaras `gerak-hemat`).

### 5.2 `collapse_iris_morph` — Collapse-to-Dot / Stroke-to-Scene Morph
- **Durasi**: `10–17 frame` (`0.33–0.57 s`).
- **Mekanik GSAP**: objek lama menyusut ke pusat titik (`6–7 frame`, `power3.in`), lalu `ring_iris` membuka lewat `gsap.fromTo()` `clip-path: circle(0% at cx% cy%) -> circle(150% at cx% cy%)` (`8–10 frame`, `power2.out`, `immediateRender: false`); varian *stroke-to-scene* mempertahankan garis dasar sebagai siluet wadah beat baru.
- **Mode estafet alami**: `anchor_morph` (pusat titik jadi sumbu pembuka beat baru).
- **Pantangan**: dilarang `gsap.to(..., { clipPath: ... })` tanpa state awal `fromTo` sepadan.
- **Sumber**: `panen-referensi` (selaras `gerak-hemat` & `katalog-transisi`).

### 5.3 `persistent_world_stage` — Persistent Evolving World Stage
- **Durasi**: `10–18 frame` per mutasi (`0.33–0.60 s`), berlangsung lintas 4–8 beat.
- **Mekanik GSAP**: satu objek panggung berpenampang (mis. bangunan, dompet, atau mesin sederhana) **menetap di zona bawah** sebagai dunia bersama sementara teks/kartu di atas berganti. Tiap beat memodifikasi **tepat satu lapisan konkret**: lampu menyala (`contrast_cut` gelap→terang), kartu beban dipantulkan keluar (`8–12f`), pondasi bata tersusun (`stagger 2–3f`), satu wadah membelah tiga (`8–10f`), unit samping tumbuh (`7–10f`), atau beban atap disapu bersih (`10–16f`), tersinkron dengan bar status tipis.
- **Terukur dari bedah REA (`DhU0FM5hT7C packaging.md/timeline.md`)**: bilah status bawah menetap `0.0–69.8 s` dan plakat beban `14.8–46.1 s` melintasi cut; transisi antar-babak `wipe 0.3–0.5 s` (`9–15 frame`).
- **Syarat pakai**: sangat kuat untuk narasi masalah → langkah perbaikan berurutan agar penonton melihat progres fisik langsung di depan mata.
- **Mode estafet alami**: `anchor_morph` (objek dunia tetap hidup dari hook hingga resolusi).
- **Pantangan**: **wajib tanpa hujan rintik/partikel latar berulang** selama masa hold; semua mutasi berhenti total agar `hold_ratio >= 55%` terjaga.
- **Sumber**: `panen:DhU0FM5hT7C` (`f=1241–2025`).

### 5.4 `persistent_hud_tracker` — Persistent Scenario Tab / Status Bar
- **Durasi**: mutasi indikator `6–10 frame` (`0.20–0.33 s`), `power3.out`, menetap lintas 3–6 beat.
- **Mekanik GSAP**: pita tab skenario atas atau bilah status/meter bawah tidak di-teardown antar-beat; saat isi panggung berganti lewat `contrast_cut` atau `wipe 9–15f`, hanya indikator tab aktif (`x`/`scaleX`) atau isi meter (`clipPath` `fromTo` sepadan) yang bergeser lalu diam.
- **Terukur dari bedah REA (`packaging.md`)**: pita 3 tab menetap `25.2–48.6 s` (`DhkzA5HhSZC`); bilah status `0.0–69.8 s` & plakat beban `14.8–46.1 s` (`DhU0FM5hT7C`).
- **Syarat pakai**: khusus indikator substansi narasi (status kondisi/skenario), bukan HUD nomor bab/progres dekoratif kreator.
- **Mode estafet alami**: `anchor_morph`.
- **Pantangan**: patuhi Bagian 8 poin 4 (nol merek/HUD kreator), wajib berada di dalam `safe_zone`, nol kedipan saat hold.
- **Sumber**: `panen:DhkzA5HhSZC`, `panen:DhU0FM5hT7C`.

---

## 6. Keluarga F — Jeda Kontras

### 6.1 `beat_diam_isolasi` — Beat Diam / Staging Isolasi
- **Durasi**: `6–9 frame` masuk + **`hold >= 45 frame`** (`>= 1.5 s`).
- **Mekanik GSAP**: satu objek atau angka tunggal + satu kata kunci mendarat singkat (`power4.out`), ruang negatif **`>= 70%`**, elemen pengganggu lain disembunyikan/dibekukan. Kamera boleh `hold` (diam terancang, maks 2× per episode) atau `dolly_in` ultra-halus tanpa blur.
- **Mode estafet alami**: `hard_punctuation` (menahan napas sebelum resolusi atau CTA).
- **Pantangan**: dilarang menambah partikel/ikon pengisi "biar tidak sepi".
- **Sumber**: `panen-referensi` (selaras `gerak-hemat`).

---

## 7. Variasi Baru Usulan Director (Hasil Sintesis Bedah)

Variasi orisinal yang belum ada di video referensi — lahir dari penggabungan mekanik terukur terbaik untuk dipakai lintas episode AveniaSTD:

### `V1` `scanner_bar_reveal` — Sinar Pemindai Menyingkap Realitas
- **Sintesis dari**: `card_flip_3d` (sinar pemindai) + `highlighter_sweep` (`clipPath` sapuan).
- **Durasi**: `14–18 frame` (`0.47–0.60 s`), `power3.inOut`.
- **Mekanik GSAP**: satu garis sinar vertikal bergerak melintasi kartu/grafik dari kiri ke kanan (`x: 0% -> 100%`) bersamaan dengan dua lapisan konten yang terpotong `gsap.fromTo()` `clip-path: inset(0% 100% 0% 0%) -> inset(0% 0% 0% 0%)` tepat pada koordinat X sinar (`immediateRender: false`). Menyingkap perbandingan *nominal vs nilai riil* atau *janji vs syarat tersembunyi*.
- **Mode estafet alami**: `slot_inheritance`.
- **Sumber**: `variasi-baru` (sintesis `panen:DhSpXHShrAn` + `panen:DhU0FM5hT7C`).

### `V2` `receipt_tear_drop` — Struk Tercetak, Sobek, Lalu Menimpa Wadah
- **Sintesis dari**: `receipt_feed` + `card_drop_to_stage`.
- **Durasi**: cetak `5–7 frame`/baris + sobek `6–8 frame` + jatuh `10–14 frame`.
- **Mekanik GSAP**: baris belanja keluar bertahap dari celah atas; di baris total, kertas terpisah tepat di garis perforasi (`y: +18px`, `rotation: -3deg`, `power2.in`) lalu potongan angka total menyusut jatuh menimpa wadah/dompet di zona bawah dan memicu recoil `4–6 frame`.
- **Mode estafet alami**: `momentum_relay`.
- **Sumber**: `variasi-baru` (sintesis `panen:DhSpXHShrAn` + `panen:DhU0FM5hT7C`).

### `V3` `fader_threshold_cascade` — Domino Ambang Fader
- **Sintesis dari**: `multi_fader_panel` + `threshold_spark_fill`.
- **Durasi**: `16–22 frame` total (`0.53–0.73 s`).
- **Mekanik GSAP**: satu tuas fader pemicu bergerak menembus garis ambang bahaya (`6–8 frame`), memicu percikan radial deterministik sekali (`6–8 frame`), lalu menyeret dua tuas tetangga turun berantai (`stagger: 4 frame`, `power3.out`) untuk memvisualisasikan efek domino.
- **Mode estafet alami**: `momentum_relay`.
- **Sumber**: `variasi-baru` (sintesis `panen:DhkzA5HhSZC` + `panen:DhSpXHShrAn`).

---

## 8. Kurasi: Pola Referensi yang Sengaja Ditolak

Tidak semua yang ada di video referensi layak masuk sistem AveniaSTD:

1. **Hujan rintik loop & teks latar terbang buram terus-menerus** (`DhU0FM5hT7C`) → melanggar aturan nol animasi idle di masa hold dan menjatuhkan *hold ratio* terukur ke ~0%–23% jika tidak dipisahkan dari latar.
2. **Caption kalimat penuh / *blur-to-sharp* mengikuti seluruh kalimat VO** (ketiga video) → melanggar larangan caption karaoke bakar AveniaSTD. Yang diambil hanya *blur-to-sharp* `4–5 frame` khusus frasa pengantar & kata kunci.
3. **Mockup aplikasi sponsor, kupon *gift code*, kotak komentar ketik, dan gelas bersulang penutup** → khas penempatan sponsor dan identitas satu kreator, bukan sistem penyutradaraan generik.
4. **Logo kanan atas, HUD progres bab, dan palet merah-hitam-putih referensi** → dilarang menyalin merek, HUD, maupun palet kreator (`skills/_bersama/bedah-video-referensi/SKILL.md`).
5. **Aset 3D foto-realistik perangkap dan logam mulia** (`DhkzA5HhSZC`) → aset spesifik di luar jalur SVG/DOM 2D Format 1/2/4; yang dipanen hanya gagasan jebakan & mekanik native `spread_gap_widen`.

### 8.1 Kalibrasi Pacing, Transisi & Batasan Alat (Hasil Bedah Ulang REA Video)
- **Durasi transisi terukur di 3 referensi (`timeline.md`)**: `wipe 6–21f (0.2–0.7 s)`, `slide 9f (0.3 s)`, `fade through 12–15f (0.4–0.5 s)`, `blur 15–18f (0.5–0.6 s)`, `zoom 15–33f (0.5–1.1 s)`. Di AveniaSTD tetap dipadatkan ke anggaran gerak hemat (`6–14f` standar, maks `18f` untuk `zoom_portal`) demi menjaga `hold_ratio >= 55%`.
- **Sinkronisasi onset teks (`packaging.md` *Placed by spoken line*)**: label/kata kunci muncul `0.0–0.3 s` (`0–9f`) dari kata pemicu — menguatkan batas ketat AveniaSTD `<= 3 frame` (`0.10 s`).
- **Penggerak ritme (`rhythm.md` & `sound.md`)**: hanya `0%–50%` cut jatuh pada ketukan musik (mendekati peluang acak `16%–41%`) — menegaskan cut dan beat digerakkan oleh **alignment VO**, bukan ketukan BGM.
- **Batasan jujur REA tanpa VLM**: statistik piksel menandai sebagian *2D motion graphics* latar gelap sebagai `cg_3d` (`18%–53%` shot, kepercayaan `0.48–0.75`); verifikasi visual langsung tetap wajib sebelum mengadopsi teknik.

---

## 9. Templat Mencatat Teknik Baru (Wajib Diisi)

Saat Director menciptakan perilaku baru di sebuah episode atau memanen teknik baru dari `bedah-video-referensi`, tambahkan entri baru mengikuti format ini di keluarga yang sesuai:

```markdown
### X.Y `<id_teknik>` — <Nama Ringkas>
- **Durasi**: `<min–max> frame` (`<detik> s`).
- **Mekanik GSAP**: <properti transform/clipPath/SVG, easing, stagger, titik deterministik `hf-seek`>.
- **Syarat pakai**: <kapan teknik ini tepat dan batas jumlah elemen>.
- **Mode estafet alami**: `<slot_inheritance | anchor_morph | momentum_relay | hard_punctuation>`.
- **Pantangan**: <batas hold/blur/idle/zona aman>.
- **Sumber**: `<panen:kode-rujukan | episode:ep-id | variasi-baru>`.
```

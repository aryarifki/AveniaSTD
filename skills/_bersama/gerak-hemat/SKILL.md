---
name: gerak-hemat
description: Aturan koreografi gerak terukur (frame, detik, easing, stagger, antisipasi, hold) dan katalog transisi lengkap untuk HyperFrames + GSAP. Mengganti transisi lamban/crossfade menjadi gerak snappy 5-12 frame dengan masa diam (hold) 20-80 frame yang disengaja.
---

# Gerak Hemat (Koreografi Terukur HyperFrames + GSAP)

Pasangan wajib skill gaya episode itu dan `prinsip-gerakan-kamera`. Implementasi **HyperFrames native (HTML/DOM/SVG/Canvas/WebGL + GSAP timeline ter-seek deterministik lewat `hf-seek`)**.

Prinsip inti dari bedah video referensi (`@saungmedia_`, 30fps): **gerak yang terasa mahal bukan gerak yang lama atau terus-menerus, melainkan gerak masuk yang sangat singkat dan tegas (`5–12 frame`) diikuti masa diam (*hold*) yang panjang dan bersih (`20–80 frame`)**.

---

## 1. Angka Waktu Baku (30 fps)

Setiap beat wajib memisahkan **Fase Gerak Aktif** dan **Fase Diam (Hold)**. Angka di tabel ini mekanis dan lintas gaya; nama/wujud transisi dan jangkar milik skill gaya episode itu:

| Jenis Gerak | Durasi Baku | Easing GSAP | Parameter Terukur |
| :--- | :--- | :--- | :--- |
| **Transisi keluar beat lama** | `5–10 frame` (`0.17–0.33s`) | `power3.inOut` / `power3.in` | Jauh tempuh translasi `±400..560px` atau skala `1 -> 5..7`; nama/wujud transisinya dari katalog bagian 5 atau skill gaya episode itu. **Dilarang crossfade > 4 frame** (kecuali gaya yang skill-nya mengizinkan crossfade data, mis. Format 4 `crossfade_lembut` `14–21 frame`). |
| **Subjek utama masuk** | `7–11 frame` (`0.23–0.37s`) | `power4.out` atau `back.out(1.4)` | `y: 70 -> 0` atau `scale: 0.72 -> 1.0` (overshoot maks `1.06`). |
| **`anchor_element` berubah/pindah** | `6–10 frame` (`0.20–0.33s`) | `power2.out` | Berpindah/berubah ukuran di depan mata; **tidak boleh** memakan waktu `> 12 frame`. Wujud jangkarnya per gaya. |
| **Frasa pengantar (per kata)** | `4–7 frame` per kata | `power2.out` | Stagger antar kata **`2–3 frame` (`0.07–0.10s`)**, `y: 10..24 -> 0`, `opacity: 0 -> 1`, opsional `filter: blur(6px) -> blur(0px)` (`4–5 frame`). **Hanya frasa pengantar & kata kunci**, bukan kalimat penuh mengikuti VO (caption karaoke bakar tetap dilarang). |
| **Kata kunci utama** | `6–9 frame` (`0.20–0.30s`) | `back.out(1.5)` / Caret Wipe | Muncul tepat pada **onset kata VO** (toleransi `<= 3 frame`), `blur = 0px` saat menetap. |
| **Stagger kelompok elemen/diagram** | `2–4 frame` (`0.07–0.13s`) antar item | `back.out(1.3)` | Misal 5–9 bilah kipas mekar dalam total `14–18 frame` (`0.47–0.60s`). |
| **Masa Diam (Hold)** | `20–80 frame` (`0.67–2.67s`) | — (statis/micro-drift) | Setelah gerak selesai, **semua elemen teks & subjek diam** agar terbaca lega. |

---

## 2. Empat Prinsip dengan Parameter Eksekusi

### A. Easing (Dilarang Linear untuk Elemen Utama)
- **Masuk / Menetap**: `power4.out` (`easeOutQuint`, cepat di awal, mendarat halus tanpa hentakan) atau `back.out(1.4)` (`overshoot` ringan `4–6%`).
- **Keluar / Transisi**: `power3.in` (`easeInCubic`, percepatan menuju titik potong).
- **Antar-posisi**: `power3.inOut` (`easeInOutCubic`) untuk transisi geser/curtain dan perpindahan `anchor_element`.
- **Pengecualian linear**: `ease: "none"` hanya untuk `micro-drift` kamera lambat pada beat penuh-gambar (`scale 1.0 -> 1.06` sepanjang beat) atau perbandingan edukatif yang memang mendemonstrasikan gerak linear.

### B. Stagger (Gelombang Berurutan, Bukan Serentak)
- **Kelompok 3–12 elemen** (koin, kapsul, titik, bilah grafik, baris progress): jeda antar item **`2–4 frame` (`0.067–0.133s`)**.
- **Arah stagger**: Mengikuti arah baca (kiri ke kanan, atas ke bawah, atau mekar kipas dari pusat sudut `0deg -> ±55deg`).
- **Stagger teks**: Pengantar muncul lebih dulu (`kata_0`, `kata_1`, `kata_2` berjarak `2–3 frame`), lalu kata kunci menyusul tepat di onset kata VO-nya.

### C. Antisipasi (Arah Sebaliknya Sebelum Meluncur)
- Dipakai saat elemen meluncur jauh (`> 150px`) atau meledak masuk:
  - **Durasi antisipasi**: `3–5 frame` (`0.10–0.17s`).
  - **Amplitudo**: Mundur `-12..-22px` dari arah tujuan, atau menyusut `scale 1.0 -> 0.88` sebelum melesat ke `1.0`.
- **Jangan** membuat antisipasi terlalu lama (`> 6 frame`) karena akan terasa seperti dua gerakan terpisah yang lamban.

### D. Diam adalah Keputusan (Hold Ratio >= 55%)
- Dalam 1 beat berdurasi `3,5–4,5 detik`, total waktu gerak masuk + keluar maksimal `0,8–1,4 detik`; sisanya **`>= 55%` durasi beat adalah masa diam (Hold)** di mana teks dan subjek berhenti total.
- **Minimal 1 Beat Diam Khusus** per video: 1 ikon/angka + 1 kata kunci + ruang negatif `>= 70%`, ditahan tanpa animasi tambahan selama `>= 1,5 detik` (`45 frame`).

---

## 3. Relasi Suara, Beat VO, dan Kontinuitas Editing
- **Potong antar-bab menempel beat audio**: pergantian bab/segmen menempel onset audio (hit musik atau kata pertama), bukan potong di tengah jeda; elemen pembawa (angka/objek) menyeberang di jendela transisi.
- **Transisi Bersih (Tanpa Overlap Tidak Terkendali)**: **satu transisi selesai sebelum beat berikutnya masuk**. Dilarang membiarkan elemen beat lama dan beat baru tampil bersamaan tanpa masker/penutup yang jelas. Pengecualian hanya untuk overlap yang **dirancang eksplisit di katalog** dengan durasi dan lapisan `z-index` yang jelas (mis. titik tengah `flash_blur`, penyingkapan masker penuh `split_curtain`/`ring_iris`/`slash_wipe`, atau `crossfade_lembut` khusus Format 4 `14–21 frame`). Pada akhir transisi keluar, beat lama **wajib** keluar/tertutup penuh dan di-`set` ke `autoAlpha: 0, visibility: "hidden"` sehingga tidak ada sisa elemen beat lama di frame beat baru. Pertahankan *carry-over anchor* hanya bila elemen tersebut memang lapisan terpisah (`hud_fixed` atau jangkar tunggal yang berpindah posisi), bukan menduplikasi dua grup beat sekaligus.
- **Adaptasi Kontras HUD (`6–8 frame`)**: bila transisi mengubah terang ↔ gelap latar, HUD tetap (`k = 0.00x`) menginterpolasi warna tintanya selama `6–8 frame`.
- **Jangkar VO**: Suara Orus (`gemini-3.8-flash-tts`), `125–140 wpm` (ideal `130–133 wpm`), jeda antar kalimat **`0,90–0,93 detik`**, **beat mengikuti alignment kata sebenarnya** (toleransi kata kunci `<= 3 frame`), **tanpa caption karaoke bakar**.
- **Pengucapan QRIS**: tulis **`kris`** pada teks input TTS saat membaca `QRIS`.
- **Data grafis wajib masuk narasi**: angka/grafik yang tampil di layar wajib disebut dan selaras dengan kalimat VO.
- **Jeda VO = Jendela Transisi**: Manfaatkan jeda antar kalimat (`0,90–0,93s` = `27–28 frame`) untuk menyelesaikan hold akhir kalimat lama + mengeksekusi transisi cepat `6–10 frame` ke beat baru, sehingga beat baru sudah siap di layar saat kata pertama kalimat berikutnya terucap.
- **Satu Gerak Utama per Beat**: Saat kata kunci atau diagram utama sedang bergerak masuk, elemen pendukung diam.

---

## 4. Penghitung & Perubahan Angka (Count-Up, Digit Morph, 7-Segment)
Semua perubahan angka di layar (count-up, *digit morph*, maupun *7-segment roll*) tunduk pada satu mekanisme resmi ini:
- **Durasi**: `8–14 frame` (`0.27–0.47s`), `power2.out`, berhenti tepat di nilai final.
- **Mode eksekusi**:
  - **Count-up**: nilai antar-frame dihitung deterministik dari objek proxy GSAP `{ val: start } -> { val: end }`, tidak boleh mengarang nilai antara di luar rentang itu.
  - **Digit morph**: hanya digit yang berubah nilainya yang bergeser/morph vertikal; digit yang sama tetap diam sebagai jangkar.
  - **7-segment roll**: tiap digit bergulir dengan stagger `1–2 frame` antar digit.
- **Berhenti tegas**: nilai final ditahan `>= 45 frame`; tidak ada angka yang berubah lagi sesudah berhenti.
- **Larangan**: angka berubah tanpa perubahan data di brief; angka berputar/denyut terus-menerus setelah final; count-up/morph untuk angka yang tidak punya nilai awal di naskah.

---

## 5. Katalog Transisi Lengkap (HyperFrames + GSAP)

**Aturan wajib transisi bersih di GSAP**:
- Setiap animasi `clipPath` **wajib memakai `gsap.fromTo()`** dengan **bentuk awal dan akhir sepadan** (fungsi CSS sama dan jumlah titik `polygon()` / argumen `inset()` / `circle()` identik) agar interpolasi berjalan mulus tiap frame tanpa lompatan mendadak.
- **Tutup & bersihkan beat lama**: semua beat selain beat aktif awal wajib dimulai dengan `autoAlpha: 0, visibility: "hidden", pointerEvents: "none"`. Pada akhir jendela transisi, beat lama **wajib** di-`set` ke `{ autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }` agar tidak ada sisa teks, bayangan, atau potongan `clip-path` di frame beat baru.
- **Urutan `z-index` wajib tegas**: `bg_far: 10`, beat di belakang (`15–20`), beat pembuka masker (`30`), lapisan penutup transisi (`40`), `hud_fixed` + watermark kecil redup (`50`). Tidak ada dua beat tampil bersamaan kecuali overlap yang tertulis eksplisit pada baris transisi di bawah ini.

| Nama Transisi | Durasi | Lapisan & Implementasi HyperFrames + GSAP (Termasuk Cleanup Beat Lama) |
| :--- | :--- | :--- |
| **`liquid_wave_flood`** (banjir gelombang cairan 2 lapis) | `20–24 frame` | Dua `<svg>` gelombang sinus bertumpuk di `z-index: 40` (lapisan belakang lebih cepat `2–3 frame` dan lebih transparan), digerakkan `y: "110%" -> "-10%"` + geser fase `x: "0%" -> "-25%"`. Saat gelombang menutup penuh kanvas (`y <= 0%`), `set` beat lama ke `autoAlpha: 0` dan beat baru ke `autoAlpha: 1` (`z-index: 30`) di balik masker cairan. |
| **`spill_wipe`** (tumpahan warna dari bawah) | `8–12 frame` | Satu bidang warna aksen bertepi gelombang (`z-index: 40`, `clip-path: polygon(...)` `fromTo` sepadan) naik dari tepi bawah menutup penuh beat lama (`frame 0–5`). **Di titik tutup penuh**: `set` beat lama `autoAlpha: 0` dan beat baru `autoAlpha: 1`. Kemudian bidang aksen menyusut ke atas (`frame 6–12`) membuka beat baru bersih, lalu bidang aksen di-`set` `autoAlpha: 0`. |
| **`split_curtain`** (tirai belah dua separuh) | `7–10 frame` | Beat lama (`z-index: 30`) dirender dalam **dua separuh DOM terpisah** (`left`: `inset(0% 50% 0% 0%)`, `right`: `inset(0% 0% 0% 50%)`); beat baru sudah siap diam di belakang (`z-index: 20`, `autoAlpha: 1`). GSAP menggeser keduanya berlawanan arah (`x: 0 -> -560` dan `0 -> +560`, `power3.inOut`). **Tepat di akhir frame**: `set` kedua separuh beat lama ke `autoAlpha: 0` dan reset `x: 0`. |
| **`ring_iris`** (iris bercincin) | `5–8 frame` | Beat baru (`z-index: 30`) membuka lewat `clip-path: circle(8% at 50% 50%) -> circle(150% at 50% 50%)` (`fromTo` sepadan, `power2.out`) bersama cincin aksen (`z-index: 40`). Beat lama tetap di `z-index: 20` di luar iris selama `5–8 frame` tersebut (**overlap bermasker eksplisit**). **Tepat di akhir iris**: `set` beat lama `autoAlpha: 0`, cincin `autoAlpha: 0`, beat baru penuh kanvas. |
| **`slash_wipe`** (tebasan bilah diagonal / paralel) | `6–8 frame` | Bilah diagonal (`z-index: 40`, `rotate(-32deg)`) melesat `x: "-120%" -> "120%"` berpasangan `clip-path: polygon(...)` `fromTo` sepadan yang membuka beat baru (`z-index: 30`) di atas beat lama (`z-index: 20`). **Tepat di akhir tebasan**: `set` beat lama dan bilah ke `autoAlpha: 0`. |
| **`zoom_portal`** (zoom menembus portal) | `10–12 frame` | Wrapper beat lama (`z-index: 30`) `scale: 1 -> 6.5` (`power3.in`, `transformOrigin` di rongga huruf/objek) dan `autoAlpha: 1 -> 0` di `3 frame` terakhir; beat baru (`z-index: 20`) sudah siap di `scale: 0.25 -> 1.0` (`power2.out`). **Di akhir frame**: beat lama wajib `autoAlpha: 0` dan reset `scale: 1`. |
| **`contrast_cut`** (potong kontras penuh) | `8 frame` | **Potong tegas tanpa overlap**: `tl.set` pada frame potong mengubah beat lama `autoAlpha: 0` dan beat baru `autoAlpha: 1` secara serentak; HUD tetap (`z-index: 50`, `0.00x`) menginterpolasi warna tinta selama `6–8 frame`; opsional keluar ke grid blueprint. |
| **`flash_blur`** (kilat + zoom blur) | `6–8 frame` | Lapisan kilat (`z-index: 40`) `opacity: 0 -> 1` pada paruh pertama sementara beat lama `scale: 1.0 -> 1.35` + `filter: blur(0px) -> blur(10px)`. **Tepat di puncak kilat (`opacity: 1`)**: `set` beat lama `autoAlpha: 0` (reset `scale`/`blur`) dan beat baru `autoAlpha: 1`. Paruh kedua: kilat `opacity: 1 -> 0` sementara beat baru `scale: 0.9 -> 1.0`, lalu kilat `autoAlpha: 0`. |

---

## 6. Katalog Mekanik Objek & Sambungan Lintas Format
Mekanik netral format untuk dipakai HyperFrames + GSAP sesuai kebutuhan adegan (wujud warna/font/HUD tetap milik skill gaya):
- **Stroke Perimeter Draw (`12–20 frame`, `power3.inOut`)**: garis tepi wadah/kartu tergambar via `stroke-dasharray` + `stroke-dashoffset` (dari `totalLength` ke `0`) sebelum isi muncul.
- **Card Priority Swap (`12 frame`, `power3.inOut`)**: kartu prioritas naik `zIndex`, `scale: 1.0 -> 1.04`, miring `rotation: ±2 -> 0`, bayangan melebar sesaat; nomor urut bertukar di titik tengah (`frame 6`).
- **3D Card Flip / ScaleX (`10–14 frame`, `power3.inOut`)**: `rotationY: 0 -> 180` (dengan `perspective` dan `backface-visibility: hidden`) atau `scaleX: 1 -> 0 -> 1`.
- **Receipt / Paper Feed (`14–18 frame`, `power4.out`)**: daftar muncul dari balik celah (`overflow: hidden`) baris demi baris (`stagger 3–4 frame`).
- **Timeline Scrub Pan (`12–16 frame`, `power3.inOut`)**: panggung bergeser horizontal mengikuti garis progres.
- **Dot-Matrix / Swarm Gather (`16–24 frame`, `power4.out`)**: partikel deterministik (seed tetap, dilarang `Math.random()` tanpa seed) berkumpul ke formasi lalu berhenti total; **wajib tetap menjaga hold ratio `>= 55%`**.
- **Collapse-to-Dot + Radial Iris (`14–17 frame`) & Stroke-to-Scene Morph (`10–14 frame`)**: elemen/lingkaran lama menyusut ke pusat (`6–7 frame`) lalu `ring_iris` mengembang (`8–10 frame`), atau garis dasar bertahan membentuk siluet wadah baru.

---

## 7. Efek Gerak Ringan (Blur, Glow, Grain, Shadow)
Efek visual hanya boleh menempel pada jendela gerak, bukan dekorasi tetap:
- **Motion blur & Blur-to-Sharp**: motion blur hanya selama transisi `5–12 frame` (skala/geser cepat); *blur-to-sharp* (`blur(6px) -> blur(0px)`) hanya pada jendela masuk frasa pengantar/kata kunci (`4–5 frame`), **tepat `0px` di masa diam**.
- **Glow / Threshold Spark Burst**: glow hanya di titik potong bab atau kata kunci, maksimal `8–10 frame`; *threshold spark* (`8–16` percikan radial `6–8 frame`) hanya pada frame pelanggaran ambang batas, tidak berdenyut loop.
- **Grain & Elevation Shadow**: amplitudo grain tetap, tidak berubah antar frame; bayangan melebar hanya saat kartu terangkat (*z-lift*), lalu kembali rapat saat mendarat.
- **Larangan**: blur di elemen yang sudah menetap; glow berdenyut terus-menerus; gelembung/partikel mengambang (*passive micro-bubbles*) yang masih bergerak di masa hold (wajib dibuang atau dibekukan saat hold).

---

## 8. Gerbang Pilot & Larangan Mutlak

- **Bukti gerak frame demi frame tiap transisi**: setiap transisi wajib punya strip/keyframe berurutan selama jendela transisinya, bukan hanya screenshot tengah beat.
- **`clipPath` wajib `fromTo` bentuk awal sepadan**: dilarang `gsap.to(..., { clipPath: ... })` tanpa state awal eksplisit yang sepadan.
- **Subjek ilustrasi wajib per frame**: subjek utama wajib tampil di setiap frame yang relevan (tidak menghilang kosong di tengah transisi atau hold).
- **Tanpa penyederhanaan**: dilarang mengganti transisi katalog atau memangkas detail brief dengan alasan "lebih sederhana".
- **DILARANG** membiarkan beat lama dan beat baru tampil bersamaan tanpa masker/penutup eksplisit di katalog, atau membiarkan tween keluar/sisa elemen (`opacity`, `border`, `clip-path`, bayangan) melewati batas `out_frame` beat lama (wajib `autoAlpha: 0, visibility: "hidden"`).
- **DILARANG** memakai crossfade lambat (`0.3–0.6s`) di tempat yang sama antar-beat (kecuali gaya yang skill-nya mengizinkan, mis. Format 4 `crossfade_lembut` dengan `autoAlpha: 0` penuh di akhir).
- **DILARANG** animasi melayang/berdenyut terus-menerus (*idle bobbing/pulsing*, termasuk partikel/gelembung bergerak) pada elemen yang sudah menetap di masa hold.
- **DILARANG** memakai *blur-to-sharp* untuk kalimat penuh mengikuti VO (caption karaoke bakar tetap dilarang).
- **DILARANG** stagger lambat (`> 6 frame` per item untuk teks pengantar atau item kecil) yang membuat penonton menunggu.
- **DILARANG** `Math.random()` tanpa seed atau timer `Date.now()`/`requestAnimationFrame` bebas yang tidak mengikuti `hf-seek` / timeline paused GSAP.

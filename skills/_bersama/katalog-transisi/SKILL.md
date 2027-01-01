---
name: katalog-transisi
description: Katalog bersama delapan transisi HyperFrames + GSAP (liquid_wave_flood, spill_wipe, split_curtain, ring_iris, slash_wipe, zoom_portal, contrast_cut, flash_blur), aturan transisi bersih tanpa tumpang tindih, dan kontrak parallax tiga lapisan 0.35/0.75/1.0 untuk semua format AveniaSTD.
---

# Katalog Transisi Bersama (HyperFrames + GSAP)

**Keputusan Adryan 1 Januari 2027**: katalog delapan transisi yang sebelumnya terkunci di Format 2 resmi **naik menjadi skill bersama** di `skills/_bersama/katalog-transisi/` untuk dipakai seluruh format (Format 1, 2, 4, 5).

**Batas cakupan**: skill ini **hanya mengatur mekanik transisi, urutan lapisan `z-index`, aturan `clipPath`, pembersihan beat lama, dan faktor parallax `0.35 / 0.75 / 1.0`**. Warna, tipografi, HUD, palet, bentuk jangkar, dan gaya visual tetap milik skill gaya masing-masing format di `styles/format-N/skills/`. Tidak ada aturan gaya yang ikut naik ke sini.

---

## 1. Aturan Transisi Bersih (Wajib di Semua Format)

1. **Satu transisi selesai sebelum beat berikutnya masuk**: tween keluar beat lama wajib berakhir dan tertutup/tersembunyi penuh sebelum animasi masuk beat baru dimulai, **kecuali** overlap yang dirancang eksplisit di tabel katalog bagian 2 dengan durasi dan lapisan `z-index` yang jelas.
2. **Beat lama wajib keluar atau tertutup penuh**:
   - Semua beat selain beat aktif awal wajib diinisialisasi `{ autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }`.
   - Tepat di batas akhir transisi (`out_frame`), beat lama dan lapisan penutup (bilah/cincin/kilat/bidang gelombang) **wajib** di-`set` ke `{ autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }` agar tidak ada sisa teks, bayangan, `border`, atau potongan `clip-path` di frame beat baru.
3. **`clipPath` wajib `gsap.fromTo()` bentuk awal sepadan**:
   - Fungsi CSS dan jumlah titik/argumen antara state awal dan akhir harus identik (`inset(...)` ↔ `inset(...)`, `circle(...)` ↔ `circle(...)`, `polygon(...)` ↔ `polygon(...)`).
   - Dilarang memakai `gsap.to(..., { clipPath: ... })` tanpa state awal eksplisit yang sepadan.
   - Di timeline GSAP `paused: true` (di-seek deterministik lewat `hf-seek`), sertakan `immediateRender: false` pada `fromTo`/`to` lanjutan agar state transisi berikutnya tidak menimpa state awal di `t = 0`.
4. **Urutan `z-index` baku**:
   - `bg_far`: `10`
   - Beat belakang (diam di belakang tirai/portal atau menunggu di-hide): `20` (beat non-aktif: `15`)
   - Beat pembuka masker / beat keluar di atas: `30`
   - Lapisan penutup/aksen transisi (gelombang, tumpahan, cincin, bilah, kilat): `40`
   - `hud_fixed` + watermark kecil redup: `50`
5. **Tidak ada tween melewati batas beat**: gunakan waktu absolut (`startTime`, `startTime + half`, `startTime + duration`) dan `overwrite: "auto"`.
6. **Subjek per frame**: subjek utama tetap terbaca sepanjang jendela yang relevan tanpa layar kosong tidak disengaja.

---

## 2. Katalog Delapan Transisi Bersama (30 fps)

Semua warna aksen/latar di bawah ini netral; tiap format mengisi warna dari palet resminya sendiri.

| # | Nama Transisi | Durasi | Overlap | Lapisan & Mekanik HyperFrames + GSAP (Termasuk Cleanup Beat Lama) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **`liquid_wave_flood`** (banjir gelombang cairan 2 lapis) | `20–24 frame` | Tertutup masker | Dua `<svg>` gelombang sinus bertumpuk di `z-index: 40` (lapisan belakang lebih cepat `2–3 frame` dan lebih transparan), bergerak `y: "110%" -> "-10%"` + geser fase `x: "0%" -> "-25%"`. Saat gelombang menutup penuh kanvas (`y <= 0%`), `set` beat lama `autoAlpha: 0` dan beat baru (`z-index: 30`) `autoAlpha: 1` di balik masker cairan. |
| 2 | **`spill_wipe`** (tumpahan bidang aksen dari bawah) | `8–12 frame` | Tertutup penuh di tengah | Satu bidang warna aksen format bertepi gelombang (`z-index: 40`, `clip-path: polygon(...)` `fromTo` sepadan) naik menutup penuh beat lama (`frame 0–half`). **Di titik tutup penuh**: `set` beat lama `autoAlpha: 0` dan beat baru `autoAlpha: 1` (`z-index: 20`). Paruh kedua: bidang menyusut ke atas membuka beat baru bersih, lalu di-`set` `autoAlpha: 0`. |
| 3 | **`split_curtain`** (tirai belah dua separuh) | `7–10 frame` | Bermasker eksplisit | Beat lama (`z-index: 30`) dirender dalam **dua separuh DOM terpisah** (`left`: `inset(0% 50% 0% 0%)`, `right`: `inset(0% 0% 0% 50%)`); beat baru sudah siap di belakang (`z-index: 20`, `autoAlpha: 1`). Kedua separuh digeser berlawanan arah (`x: 0 -> -560` dan `0 -> +560`, `power3.inOut`). **Tepat di akhir frame**: `set` kedua separuh beat lama `autoAlpha: 0` dan reset `x: 0`. |
| 4 | **`ring_iris`** (iris bercincin) | `5–8 frame` | Bermasker eksplisit | Beat baru (`z-index: 30`) membuka lewat `clip-path: circle(8% at cx% cy%) -> circle(150% at cx% cy%)` (`fromTo` sepadan, `power2.out`) bersama cincin aksen format (`z-index: 40`). Beat lama diam di `z-index: 20` di luar iris. **Tepat di akhir frame**: `set` beat lama dan cincin `autoAlpha: 0`, beat baru penuh kanvas (`z-index: 20`). |
| 5 | **`slash_wipe`** (tebasan bilah diagonal / paralel) | `6–8 frame` | Bermasker eksplisit | Bilah diagonal (`z-index: 40`, `rotate(-32deg)`) atau dua garis paralel melesat `xPercent: -120 -> 120` berpasangan `clip-path: polygon(...)` `fromTo` sepadan yang membuka beat baru (`z-index: 30`) di atas beat lama (`z-index: 20`). **Tepat di akhir frame**: `set` beat lama dan bilah `autoAlpha: 0`, beat baru `z-index: 20`. |
| 6 | **`zoom_portal`** (zoom menembus portal) | `10–12 frame` | Eksplisit `3 frame` akhir | Wrapper beat lama (`z-index: 30`) `scale: 1 -> 6.5` (`power3.in`, `transformOrigin` di rongga huruf/objek) dan `autoAlpha: 1 -> 0` di `3 frame` terakhir; beat baru (`z-index: 20`) siap di `scale: 0.25 -> 1.0` (`power2.out`). **Tepat di akhir frame**: `set` beat lama `autoAlpha: 0` dan reset `scale: 1`. |
| 7 | **`contrast_cut`** (potong kontras penuh) | `8 frame` | Nol overlap | `tl.set` pada frame potong mengubah beat lama `autoAlpha: 0` dan beat baru `autoAlpha: 1` secara serentak; `hud_fixed` (`z-index: 50`, `0.00x`) menginterpolasi warna tinta selama `6–8 frame` bila latar berubah terang ↔ gelap. |
| 8 | **`flash_blur`** (kilat + zoom blur) | `6–8 frame` | Tertutup penuh di puncak kilat | Lapisan kilat (`z-index: 40`) `autoAlpha: 0 -> 1` pada paruh pertama sambil beat lama `scale: 1.0 -> 1.35` + `filter: blur(0px) -> blur(10px)`. **Di puncak kilat (`autoAlpha: 1`)**: `set` beat lama `autoAlpha: 0` (reset `scale`/`blur`) dan beat baru `autoAlpha: 1`. Paruh kedua: kilat `1 -> 0` sambil beat baru `scale: 0.9 -> 1.0`, lalu kilat `autoAlpha: 0`. |

**Catatan pemakaian**:
- Transisi yang sama sebaiknya tidak dipakai lebih dari 2 kali berturut-turut.
- `transition_out.type` boleh memakai salah satu dari 8 nama di atas di format mana pun, **atau** transisi khas format yang masih sah (mis. Format 4 `geser_kartu`, `grid_wipe`, `glow_iris`, `crossfade_lembut` selama tunduk pada aturan bagian 1).

---

## 3. Kontrak Parallax Tiga Lapisan `0.35 / 0.75 / 1.0`

Untuk setiap adegan 2D yang memakai kamera aktif (rincian rig kamera ada di `skills/_bersama/prinsip-gerakan-kamera/SKILL.md`):

| Lapisan | Faktor Translasi | Faktor Skala | `z-index` |
| :--- | :--- | :--- | :--- |
| **`bg_far`** (latar jauh) | **`0.35x`** | `0.40x` | `10` |
| **`anchor_mid`** (jangkar komposisi) | **`0.75x`** | `0.80x` | `20` (dalam beat) |
| **`subject_fg`** (subjek & teks beat) | **`1.00x`** | `1.00x` | `20–30` (dalam beat) |
| **`hud_fixed`** (HUD tetap + watermark kecil redup) | `0.00x` | `0.00x` | `50` |

---
name: prinsip-gerakan-kamera
description: Sistem rig kamera 2D & 3D terukur di HyperFrames + GSAP (1080x1920, 30fps) dengan 3 lapisan parallax (bg 0.35x, anchor 0.75x, subject 1.0x, plus HUD 0.0x), parameter zoom/pan/drift per beat, dan larangan kamera statis.
---

# Prinsip Gerakan Kamera (Rig Terukur HyperFrames + GSAP)

Setiap adegan poster kinetik, karakter, infografis, dan naratif di AveniaSTD **wajib memiliki Rig Kamera aktif** yang membungkus panggung adegan. Kamera tidak boleh mati (statis `x=0, y=0, scale=1` sepanjang video).

Implementasi: **HyperFrames + GSAP** (timeline paused yang di-seek deterministik lewat event `hf-seek`, CSS `transform: translate3d(Xpx, Ypx, 0) scale(...) rotate(...)` dengan `will-change: transform` untuk jalur compositor GPU raster/SwiftShader).

---

## 1. Arsitektur 3 Lapisan Parallax + 1 Lapisan HUD Tetap (Wajib di Scene 2D)

Agar kamera terasa mengalir dan berdimensi (bukan sekadar zoom gambar datar), pisahkan panggung menjadi 3 lapisan bergerak dengan faktor parallax baku **`0.35 / 0.75 / 1.0`** ditambah 1 lapisan HUD tetap **`0.00`**:

| Lapisan | Isi (peran) | Contoh isi per gaya | Faktor Translasi (`camX, camY`) | Faktor Skala (`1 + (camScale - 1) * k`) |
| :--- | :--- | :--- | :--- | :--- |
| **1. `bg_far`** | latar jauh: garis/grid/pola latar | Format 2: orbital arcs + grid blueprint · Format 4: gradient dongker + grid 90px + glow | **`0.35x`** | `0.40x` |
| **2. `anchor_mid`** | jangkar komposisi (`anchor_element`) | Format 2: lingkaran oranye · Format 4: kartu `#12233F` · Format 1: tanah/latar navy | **`0.75x`** | `0.80x` |
| **3. `subject_fg`** | Subjek ilustrasi/foto, diagram, dan teks beat | semua gaya | **`1.00x`** | `1.00x` |
| **4. `hud_fixed`** | HUD tetap & watermark kecil redup | Format 2: barcode + label kanal · Format 4: label sumber · semua gaya: watermark kecil redup | `0.00x` (diam) | `0.00x` (diam) |

*Rumus di HyperFrames + GSAP*: untuk tiap frame `t`, hitung nilai kamera `(camX, camY, camScale, camRot)` dari timeline GSAP atau helper deterministik ter-seek, lalu terapkan ke tiap lapisan dengan faktor `k`:
`transform: translate3d(${camX * k}px, ${camY * k}px, 0) scale(${1 + (camScale - 1) * k}) rotate(${camRot * k}deg)` dengan `transform-origin: 540px 960px` (atau titik fokus beat).

---

## 2. Katalog Gerak Kamera 2D Terukur (Pilih 1 per Beat)

Setiap beat wajib mendaftarkan salah satu gerak kamera berikut beserta angkanya di `scene-spec.json`:

| Nama Gerak | Parameter Baku (1080x1920, 30fps) | Durasi / Kurva GSAP | Kapan Dipakai |
| :--- | :--- | :--- | :--- |
| **1. Micro Dolly In (Push-In)** | `camScale: 1.00 -> 1.04..1.07` | Sepanjang beat (`none` / `power1.out`) | Beat penuh-gambar, penekanan emosional, atau menjaga napas visual saat hold panjang (`> 2s`) |
| **2. Micro Dolly Out (Pull-Back)** | `camScale: 1.08 -> 1.00` | `10–15 frame` awal (`power2.out`), lalu `1.00` | Membuka ruang setelah portal zoom atau memperlihatkan keseluruhan diagram |
| **3. Snap Portal Zoom** | `camScale: 1.00 -> 5.5..7.5` menuju `(fx, fy)` | `10–12 frame` akhir beat (`power3.in`) | Transisi *Zoom-Through-Portal* masuk ke rongga huruf/objek beat berikutnya |
| **4. Parallax Truck / Pan** | `camX: ±50..90px` atau `camY: ±40..70px` | `8–12 frame` (`power4.out`) | Mengikuti arah perpindahan `anchor_element` atau arah masuk subjek dari sisi samping |
| **5. Impulse Punch-In** | `camScale: 1.00 -> 1.05 -> 1.00` (atau `1.00 -> 1.04`) | `6–8 frame` tepat di onset kata kunci (`back.out(1.4)`) | Menekankan kata kunci klimaks atau angka kejutan |
| **6. Hold Kamera (Diam Terancang)** | `camX: 0, camY: 0, camScale: 1.00` | Sepanjang beat | **Hanya** untuk *Beat Diam* kontras (`<= 2` beat per video), bukan karena lupa memasang rig |

---

## 3. Dua Belas Gerakan Kamera Baku (Untuk 2D & 3D)

Daftar istilah baku untuk `camera.move` di `brief.json` dan `scene-spec.json` tetap memakai 12 nama resmi:
`pan`, `tilt`, `dolly_in`, `dolly_out`, `truck`, `pedestal`, `crane`, `orbit`, `whip_pan`, `rack_focus`, `dolly_zoom`, `drone_reveal` (plus `hold` untuk diam terancang).
- Pada adegan **2D HyperFrames**, terjemahkan nama tersebut ke **Rig 3 Lapisan Parallax (`0.35 / 0.75 / 1.0`)** di atas (misal: `dolly_in` = `Micro Dolly In` atau `Snap Portal Zoom`; `truck` = `Parallax Truck`; `whip_pan` = geser cepat `4–6 frame` `±400px` dengan blur arah).
- Pada adegan **3D WebGL 2 (Format 5)**, gerakkan kamera Three.js secara deterministik dari waktu `hf-seek`.

---

## 4. Aturan Pakai & Zona Aman

1. **Ritme Bergantian**: Jangan pakai gerak kamera yang persis sama di 3 beat berturut-turut. Variasikan arah (`truck` kiri -> `dolly_in` -> `truck` kanan -> `dolly_out`).
2. **Periksa Zona Aman**: Dengan `camX = ±80px` dan `camScale = 1.07`, pastikan teks di tepi tetap di dalam `safe_zone` episode itu (`x_min..x_max` / `y_min..y_max` di `scene-spec.json`; angka zona milik skill gaya) pada frame awal, tengah, dan akhir beat.
3. **HUD & Watermark Tidak Ikut Kamera**: HUD tetap dan watermark kecil redup (`hud_fixed`) selalu `k = 0.0` agar bingkai terasa kokoh.

---

## 5. Larangan Mutlak

- **DILARANG** adegan tanpa wrapper rig kamera (semua beat statis `1.0` tanpa `camX/camY/camScale`).
- **DILARANG** `camScale` atau `camX` memotong teks keluar dari `safe_zone` episode itu.
- **DILARANG** kamera bergetar/goyang acak (*camera shake*) kecuali pada beat benturan eksplisit.
- **DILARANG** memakai `whip_pan` atau `dolly_zoom` lebih dari 1–2 kali per video.

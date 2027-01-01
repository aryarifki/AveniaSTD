---
name: gerak-hemat
description: Aturan koreografi gerak terukur (frame, detik, easing, stagger, antisipasi, hold) untuk RAEA murni. Mengganti transisi lamban/crossfade menjadi gerak snappy 5-12 frame dengan masa diam (hold) 20-80 frame yang disengaja.
---

# Gerak Hemat (Koreografi Terukur RAEA)

Pasangan wajib skill gaya episode itu dan `prinsip-gerakan-kamera`. Implementasi **RAEA murni** (`ramp`, `spring`, `mix`, `useFrame`), tanpa GSAP atau pustaka luar.

Prinsip inti dari bedah video referensi (`@saungmedia_`, 30fps): **gerak yang terasa mahal bukan gerak yang lama atau terus-menerus, melainkan gerak masuk yang sangat singkat dan tegas (`5–12 frame`) diikuti masa diam (*hold*) yang panjang dan bersih (`20–80 frame`)**.

---

## 1. Angka Waktu Baku (30 fps)

Setiap beat wajib memisahkan **Fase Gerak Aktif** dan **Fase Diam (Hold)**. Angka di tabel ini mekanis dan lintas gaya; nama/wujud transisi dan jangkar milik skill gaya episode itu:

| Jenis Gerak | Durasi Baku | Easing RAEA | Parameter Terukur |
| :--- | :--- | :--- | :--- |
| **Transisi keluar beat lama** | `5–10 frame` (`0.17–0.33s`) | `easeInOutCubic` / `easeInCubic` | Jauh tempuh translasi `±400..560px` atau skala `1 -> 5..7`; nama/wujud transisinya dari daftar skill gaya episode itu. **Dilarang crossfade > 4 frame** (kecuali gaya yang skill-nya mengizinkan crossfade data, mis. Format 4 `crossfade_lembut` `14–21 frame`). |
| **Subjek utama masuk** | `7–11 frame` (`0.23–0.37s`) | `easeOutQuint` atau `easeOutBack(1.4)` | `translateY: +70px -> 0` atau `scale: 0.72 -> 1.0` (overshoot maks `1.06`). |
| **`anchor_element` berubah/pindah** | `6–10 frame` (`0.20–0.33s`) | `easeOutCubic` | Berpindah/berubah ukuran di depan mata; **tidak boleh** memakan waktu `> 12 frame`. Wujud jangkarnya per gaya. |
| **Frasa pengantar (per kata)** | `4–7 frame` per kata | `easeOutCubic` | Stagger antar kata **`2–3 frame` (`0.07–0.10s`)**, `translateY: +10..24px -> 0`, `opacity: 0 -> 1`, opsional `blur(6px -> 0px)` (`4–5 frame`). **Hanya frasa pengantar & kata kunci**, bukan kalimat penuh mengikuti VO (caption karaoke bakar tetap dilarang). |
| **Kata kunci utama** | `6–9 frame` (`0.20–0.30s`) | `easeOutBack(1.5)` / Caret Wipe | Muncul tepat pada **onset kata VO** (toleransi `<= 3 frame`), `blur = 0px` saat menetap. |
| **Stagger kelompok elemen/diagram** | `2–4 frame` (`0.07–0.13s`) antar item | `easeOutBack(1.3)` | Misal 5–9 bilah kipas mekar dalam total `14–18 frame` (`0.47–0.60s`). |
| **Masa Diam (Hold)** | `20–80 frame` (`0.67–2.67s`) | — (statis/micro-drift) | Setelah gerak selesai, **semua elemen teks & subjek diam** agar terbaca lega. |

---

## 2. Empat Prinsip dengan Parameter Eksekusi

### A. Easing (Dilarang Linear untuk Elemen Utama)
- **Masuk / Menetap**: `easeOutQuint(t) = 1 - (1 - t)^5` (cepat di awal, mendarat halus tanpa hentakan) atau `easeOutBack` (`overshoot` ringan `4–6%`).
- **Keluar / Transisi**: `easeInCubic(t) = t^3` (percepatan menuju titik potong).
- **Antar-posisi**: `easeInOutCubic` untuk transisi geser/curtain dan perpindahan `anchor_element`.
- **Pengecualian linear**: Hanya untuk `micro-drift` kamera lambat pada beat penuh-gambar (`scale 1.0 -> 1.06` sepanjang beat) atau perbandingan edukatif yang memang mendemonstrasikan gerak linear.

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
- **Overlap & Carry-Over Lintas Cut**: elemen beat baru mulai masuk `4–6 frame` sebelum beat lama selesai keluar (dilarang layar kosong antar-beat); pertahankan minimal satu elemen struktur (*carry-over anchor*: garis dasar, indikator, atau kartu) melintasi cut.
- **Adaptasi Kontras HUD (`6–8 frame`)**: bila transisi mengubah terang ↔ gelap latar, HUD tetap (`k = 0.00x`) menginterpolasi warna tintanya selama `6–8 frame`.
- **Jangkar VO**: Suara Orus (`gemini-3.8-flash-tts`), `130–133 wpm`, jeda antar kalimat `0,90–0,93 detik`, **beat mengikuti alignment kata sebenarnya** (toleransi kata kunci `<= 3 frame`), **tanpa caption karaoke bakar**.
- **Jeda VO = Jendela Transisi**: Manfaatkan jeda antar kalimat (`0,90–0,93s` = `27–28 frame`) untuk menyelesaikan hold akhir kalimat lama + mengeksekusi transisi cepat `6–10 frame` ke beat baru, sehingga beat baru sudah siap di layar saat kata pertama kalimat berikutnya terucap.
- **Satu Gerak Utama per Beat**: Saat kata kunci atau diagram utama sedang bergerak masuk, elemen pendukung diam.

---

## 4. Penghitung & Perubahan Angka (Count-Up, Digit Morph, 7-Segment)
Semua perubahan angka di layar (count-up, *digit morph*, maupun *7-segment roll*) tunduk pada satu mekanisme resmi ini:
- **Durasi**: `8–14 frame` (`0.27–0.47s`), `easeOutCubic`, berhenti tepat di nilai final.
- **Mode eksekusi**:
  - **Count-up**: nilai antar-frame dihitung dari nilai awal → final di brief, tidak boleh mengarang nilai antara di luar rentang itu.
  - **Digit morph**: hanya digit yang berubah nilainya yang bergeser/morph vertikal; digit yang sama tetap diam sebagai jangkar.
  - **7-segment roll**: tiap digit bergulir dengan stagger `1–2 frame` antar digit.
- **Berhenti tegas**: nilai final ditahan `>= 45 frame`; tidak ada angka yang berubah lagi sesudah berhenti.
- **Larangan**: angka berubah tanpa perubahan data di brief; angka berputar/denyut terus-menerus setelah final; count-up/morph untuk angka yang tidak punya nilai awal di naskah.

---

## 5. Katalog Mekanik Objek & Sambungan Lintas Format (Inspirasi `@kokoh_cheng`)
Mekanik netral format untuk dipakai RAEA sesuai kebutuhan adegan (wujud warna/font/HUD tetap milik skill gaya):
- **Stroke Perimeter Draw (`12–20 frame`, `easeInOutCubic`)**: garis tepi wadah/kartu tergambar via `pathLength={1}` + `stroke-dashoffset` sebelum isi muncul.
- **Card Priority Swap (`12 frame`, `easeInOutCubic`)**: kartu prioritas naik `z-index`, `scale 1.0 -> 1.04`, miring `±2deg -> 0deg`, bayangan melebar sesaat; nomor urut bertukar di titik tengah (`frame 6`).
- **3D Card Flip / ScaleX (`10–14 frame`, `easeInOutCubic`)**: `rotateY(0 -> 180deg)` atau `scaleX(1 -> 0 -> 1)` untuk membalik status sebelum → sesudah.
- **Receipt / Paper Feed (`14–18 frame`, `easeOutQuint`)**: daftar muncul dari balik celah (`overflow: hidden`) baris demi baris (`stagger 3–4 frame`).
- **Timeline Scrub Pan (`12–16 frame`, `easeInOutCubic`)**: panggung bergeser horizontal mengikuti garis progres.
- **Dot-Matrix / Swarm Gather (`16–24 frame`, `easeOutQuint`)**: partikel deterministik (seed tetap, dilarang `Math.random()` tanpa seed) berkumpul ke formasi lalu berhenti total; **wajib tetap menjaga hold ratio `>= 55%`**.
- **Collapse-to-Dot + Radial Iris (`14–17 frame`) & Stroke-to-Scene Morph (`10–14 frame`)**: elemen/lingkaran lama menyusut ke pusat (`6–7 frame`) lalu iris mengembang (`8–10 frame`), atau garis dasar bertahan membentuk siluet wadah baru.

---

## 6. Efek Gerak Ringan (Blur, Glow, Grain, Shadow)
Efek visual hanya boleh menempel pada jendela gerak, bukan dekorasi tetap:
- **Motion blur & Blur-to-Sharp**: motion blur hanya selama transisi `5–12 frame` (skala/geser cepat); *blur-to-sharp* (`blur(6px -> 0px)`) hanya pada jendela masuk frasa pengantar/kata kunci (`4–5 frame`), **tepat `0px` di masa diam**.
- **Glow / Threshold Spark Burst**: glow hanya di titik potong bab atau kata kunci, maksimal `8–10 frame`; *threshold spark* (`8–16` percikan radial `6–8 frame`) hanya pada frame pelanggaran ambang batas, tidak berdenyut loop.
- **Grain & Elevation Shadow**: amplitudo grain tetap, tidak berubah antar frame; bayangan melebar hanya saat kartu terangkat (*z-lift*), lalu kembali rapat saat mendarat.
- **Larangan**: blur di elemen yang sudah menetap; glow berdenyut terus-menerus; gelembung/partikel mengambang (*passive micro-bubbles*) yang masih bergerak di masa hold (wajib dibuang atau dibekukan saat hold).

---

## 7. Larangan Mutlak

- **DILARANG** memakai `beatOp` crossfade lambat (`0.3–0.6s`) di tempat yang sama antar-beat.
- **DILARANG** animasi melayang/berdenyut terus-menerus (*idle bobbing/pulsing*, termasuk partikel/gelembung bergerak) pada elemen yang sudah menetap di masa hold.
- **DILARANG** memakai *blur-to-sharp* untuk kalimat penuh mengikuti VO (caption karaoke bakar tetap dilarang).
- **DILARANG** stagger lambat (`> 6 frame` per item untuk teks pengantar atau item kecil) yang membuat penonton menunggu.
- **DILARANG** menambah pustaka gerak luar (GSAP, Framer Motion, Remotion).

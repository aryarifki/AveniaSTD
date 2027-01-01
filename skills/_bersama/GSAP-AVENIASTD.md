# Jembatan GSAP Resmi ↔ Aturan AveniaSTD

Berkas ini mengikat **lima modul skill resmi GreenSock** (`skills/_bersama/gsap-*`, salinan verbatim commit `aed9cfd3277740755f6bfc1155c7aa645403b760`, lisensi MIT) ke aturan produksi video vertikal **HyperFrames** di **AveniaSTD**.

## Modul yang Dipasang (Baca Sebelum Menyusun Adegan Format Mana Pun)

| Modul | Fokus untuk Video Frame demi Frame |
|---|---|
| `gsap-core` | `gsap.to()`, `gsap.from()`, `gsap.fromTo()`, easing, stagger, defaults |
| `gsap-timeline` | sequencing, position parameter, labels, nesting timeline |
| `gsap-plugins` | `Flip`, `SplitText`, `MorphSVG`, `CustomEase`, plugin SVG (`DrawSVG`, `MotionPath`) |
| `gsap-utils` | `clamp`, `mapRange`, `interpolate`, `snap`, `wrap` |
| `gsap-performance` | transforms (`x`, `y`, `scale`, `rotation`) di atas layout, `will-change`, batching |

Tiga modul web scroll/komponen **tidak dipasang** karena bukan wilayah video frame demi frame. Referensi silang yang tercantum di dalam file upstream `SKILL.md` (salinan verbatim) **diabaikan** di AveniaSTD.

## Aturan Pengikat AveniaSTD (Wajib Dipatuhi Saat Menggunakan GSAP)

1. **Sinkronisasi Deterministik HyperFrames (`hf-seek`)**
   - Semua timeline GSAP wajib dibuat dalam keadaan `paused: true` dan di-seek deterministik lewat event `hf-seek` / `window.seekTo(t)` / `window.__timelines`.
   - Dilarang mengandalkan `requestAnimationFrame` bebas, `Date.now()`, atau `Math.random()` tanpa seed.

2. **Gerbang Transisi Wajib Bukti Bergerak Frame demi Frame**
   - Setiap transisi antar-beat wajib disertai strip/keyframe berurutan sepanjang jendela transisi (bukan hanya satu screenshot tengah beat) untuk membuktikan gerak berjalan mulus per frame.

3. **`clipPath` Wajib `gsap.fromTo()` dengan Bentuk Awal Sepadan**
   - Setiap animasi CSS `clip-path` (seperti `inset(...)`, `circle(...)`, `polygon(...)`) **wajib** memakai `gsap.fromTo()` dengan **fungsi CSS dan jumlah titik/argumen yang identik** antara state awal dan akhir agar interpolasi GSAP mulus tanpa lompatan.
   - Dilarang memakai `gsap.to(..., { clipPath: ... })` tanpa state awal eksplisit yang sepadan.

4. **Subjek Ilustrasi Wajib Tampil per Frame**
   - Subjek utama ilustrasi wajib hadir dan terbaca pada setiap frame yang relevan, termasuk di dalam jendela transisi dan masa *hold* (tidak boleh hilang/kosong di tengah transisi).

5. **Parallax Tiga Lapisan `0.35 / 0.75 / 1.0`**
   - Setiap adegan 2D memisahkan panggung menjadi 3 lapisan bergerak:
     - `bg_far`: **`0.35x`**
     - `anchor_mid`: **`0.75x`**
     - `subject_fg`: **`1.00x`**
   - Ditambah `hud_fixed` (`0.00x`, termasuk watermark kecil redup). Terapkan via `gsap.utils.mapRange` / `clamp` dan CSS transform (`translate3d`, `scale`, `rotate`).

6. **Katalog Transisi Bersama (`skills/_bersama/katalog-transisi/SKILL.md`)**
   - Keputusan Adryan 1 Jan 2027: katalog delapan transisi resmi naik menjadi skill bersama untuk semua format (gaya tiap format tetap terpisah):
     - **`liquid_wave_flood`** (2 lapis gelombang sinus naik dari bawah, `20–24 frame`)
     - **`spill_wipe`** (bidang aksen bertepi gelombang naik menutup lalu menyusut, `8–12 frame`)
     - **`split_curtain`** (dua separuh DOM `inset()` berlawanan arah, `7–10 frame`)
     - **`ring_iris`** (iris bercincin `circle()` `fromTo` sepadan, `5–8 frame`)
     - **`slash_wipe`** (bilah diagonal / garis paralel + `polygon()` `fromTo` sepadan, `6–8 frame`)
     - **`zoom_portal`**, **`contrast_cut`**, **`flash_blur`**
   - **Tidak ada transisi dan detail dari brief yang boleh disederhanakan** saat implementasi. Daftar transisi dan detail wajib ditulis satu-satu di brief produksi (`00_plan/BRIEF.md` / `brief.json`).

7. **Pola `Flip` untuk Perpindahan/Swap Posisi**
   - Gunakan `Flip` (atau pola capture-state → reparent/ubah layout → animasikan delta transform `fromTo`) untuk *card priority swap* dan morph jangkar antar zona secara deterministik dalam timeline paused yang ter-seek `hf-seek`.

8. **Aturan Transisi Bersih (Tanpa Tumpang Tindih Tidak Terkendali)**
   - **Satu transisi selesai sebelum beat berikutnya masuk**: setiap tween beat lama (`exit`/keluar) wajib selesai dan tertutup/tersembunyi penuh sebelum animasi masuk beat baru dimulai, **kecuali** overlap yang dirancang eksplisit di katalog transisi dengan durasi dan lapisan yang jelas (seperti `crossfade_lembut` khusus Format 4, titik puncak `flash_blur`, atau `ring_iris`/`split_curtain` yang bermasker penuh).
   - **Inisialisasi & penutupan wajib dengan `autoAlpha` / `visibility`**:
     - Semua beat selain beat aktif awal wajib diinisialisasi `{ autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }`.
     - Pada akhir transisi keluar (tepat di batas `out_frame`), beat lama **wajib** di-`set` ke `{ autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }` agar tidak ada sisa teks, bayangan, `border`, atau potongan `clip-path` yang tertinggal di frame beat baru.
   - **Urutan `z-index` lapisan transisi eksplisit**:
     - `bg_far` (`z-index: 10`), beat lama (`z-index: 20`), beat baru (`z-index: 30` saat membuka lewat masker `clip-path` atau `z-index: 15` saat berada di belakang `split_curtain`), lapisan penutup transisi seperti `spill_wipe`/`liquid_wave_flood`/`flash_blur` (`z-index: 40`), `hud_fixed` + watermark kecil redup (`z-index: 50`).
     - Untuk `split_curtain`, beat lama (2 separuh DOM) wajib di atas beat baru (`z-index: 30` vs `20`), lalu keduanya di-`set` `autoAlpha: 0` tepat saat selesai bergeser.
   - **Tidak ada tween yang melewati batas beat**: gunakan label/posisi absolut (`tStart`, `tTransStart`, `tCut`, `tTransEnd`) di timeline utama GSAP dan `overwrite: "auto"` bila properti target disentuh ulang oleh beat berikutnya.
   - **`clipPath` selalu direset/ditutup penuh**: bentuk akhir `clipPath` untuk beat baru wajib membuka penuh kanvas (`inset(0% 0% 0% 0%)`, `circle(150% at 50% 50%)`, atau `polygon(...)` penuh), dan `clipPath` untuk beat lama wajib menutup penuh atau beat lama langsung di-`set` `autoAlpha: 0`.


## Update Berkala

- Kelima modul `gsap-*` dicek berkala **setiap tengah malam** bersamaan dengan cek versi HyperFrames (`tools/cek-versi.py`).
- **Tidak ada update diam-diam**: perubahan commit sumber dilaporkan dulu dan dicatat di `SUMBER.md` tiap folder sebelum diterapkan atas keputusan pengguna.

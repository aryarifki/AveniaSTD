# Pola Pemakaian SFX — Director AveniaSTD

Hasil panen **pola pemakaian SFX** dari bedah 3 video referensi (`DhkzA5HhSZC`, `DhU0FM5hT7C`, `DhSpXHShrAn`).

**Aturan sumber & aset:**
- **Yang dipanen hanya pola pemakaiannya** (bunyi apa, gerak pemicu, durasi, dan penempatan relatif terhadap VO), **bukan audio mentah**. Tidak ada audio referensi yang diekstrak atau disimpan di repo.
- **Berkas utama tetap tepat 10 berkas `free-sfx-vol1-*.wav`** di `assets/sfx/` (`assets/sfx/README.md`). Jenis baru di bawah ini seluruhnya dipetakan ke 10 berkas tersebut tanpa menambah berkas audio baru.
- **Peringatan lisensi**: lisensi ke-10 berkas `free-sfx-vol1-*.wav` wajib diverifikasi dan dicatat per berkas di `manifest.json` sebelum distribusi komersial.

> **Hasil bedah ulang REA Video (stem terpisah):** ketiga video referensi kini telah didekomposisi dengan **REA Video** (`UVR MDX-Net` + `BandIt v2`) ke `stems/vocals.wav`, `stems/music.wav`, dan `stems/effects.wav`, lalu diukur ulang secara kuantitatif terhadap puncak & p90 VO aktif.
>
> **Baseline terukur 3 video (stem terpisah & `video/sound.md`):**
> - **`DhkzA5HhSZC`**: VO aktif `70%` (`149.0 Hz`), `vocals` med `-18.0` / p90 `-11.8` / peak `-0.6 dBFS`; `music` aktif `94%`, med `-30.3` / peak `-8.0 dBFS`; `effects` med `-31.8` / p90 `-25.5` / peak `-8.3 dBFS` (`60` event >= `-36 dBFS`; REA `sound.md`: `50` hit, `19` bunyi unik).
> - **`DhU0FM5hT7C`**: VO aktif `62%` (`159.2 Hz`), `vocals` med `-15.0` / p90 `-12.8` / peak `-4.5 dBFS`; `music` aktif `95%`, med `-29.0` / peak `-2.9 dBFS`; `effects` med `-36.9` / p90 `-25.1` / peak `-2.4 dBFS` (`100` event >= `-36 dBFS`, termasuk lantai hujan; REA `sound.md`: `29` hit, `18` bunyi unik).
> - **`DhSpXHShrAn`**: VO aktif `61%` (`155.3 Hz`), `vocals` med `-16.8` / p90 `-13.7` / peak `-3.9 dBFS`; `music` aktif `88%`, med `-29.2` / peak `-2.3 dBFS`; `effects` med `-38.3` / p90 `-26.3` / peak `-5.8 dBFS` (`86` event >= `-36 dBFS`; REA `sound.md`: `31` hit, `22` bunyi unik).
>
> **2 catatan jujur pemisahan stem:**
> 1. Ukur **campuran lama** melebih-lebihkan puncak SFX (`+0.0..+6.7 dB` vs VO p90) karena konsonan VO dan pukulan BGM bertumpuk di jendela yang sama. Pada stem `effects.wav` terisolasi, mayoritas puncak SFX nyata justru duduk **`-7.5..-14.2 dB` di bawah puncak VO** — mengonfirmasi plafon produksi AveniaSTD (`-18..-9 dB`).
> 2. Model pemisah BandIt v2 merutekan sebagian bunyi tonal/melodik (dengung senar tipis, riser harmonik, klik sangat halus) ke `music.wav` sehingga tampak `-26..-40 dB` di `effects.wav` (ditandai `[tonal→music]` / `[hening di stem]`), sedangkan rintik hujan menerus pada `DhU0FM5hT7C` menaikkan lantai bising di `effects.wav`.

---

## 1. Tabel Identifikasi SFX dari 3 Video Referensi — Stem Terpisah REA vs Campuran Lama

### 1.1 Perbandingan 26 Jendela Bedah Manual terhadap Stem `effects.wav`

| Kode Reel | Beat & Frame Pemicu (Puncak Stem) | Bunyi & Gerak Visual | Durasi Stem (`ms` / `frame`) | Δ Puncak Stem vs VO Peak | Δ Mix Lama vs VO p90 | Jenis SFX | Berkas `free-sfx-vol1-*` Padanan |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **`DhkzA5HhSZC`** | B01 `f=40–120` (`f_stem=99`) | Klik mekanik flap + *pop* naik; jam *split-flap* berbalik lalu objek loncat | `330 ms` (`9.9f`) | **`-11.1 dB`** | `+2.2 dB` | `tick` / `pop` | `mouse-click.wav` / `button-scrolling.wav` |
| **`DhkzA5HhSZC`** | B02 `f=200–315` (`f_stem=234`) | Flip kertas kalender + geser pena; kalender membalik tanggal & dilingkari | `180 ms` (`5.4f`) | **`-10.4 dB`** | `+4.6 dB` | `ketik` / `fokus` | `mechanical-keyboard.wav` / `lens-adjustment.wav` |
| **`DhkzA5HhSZC`** | B04 `f=510–585` (`f_stem=553`) | Rentetan *tick* cepat; kisi kalender menyapu rentang tanggal awal→akhir | `< -30 dBFS` `[tonal→music]` | **`-29.7 dB`** `[tonal→music]` | `+3.1 dB` | `ketik` | `mechanical-keyboard.wav` |
| **`DhkzA5HhSZC`** | B05 `f=630–730` (`f_stem=647`) | Sabetan coret diagonal (`strike_out_cancel`) lalu pil pecah jadi 3 kartu | `180–190 ms` (`5.4–5.7f`) | **`-7.7 dB`** | `+2.6 dB` | `whoosh` | `flash-whoosh.wav` |
| **`DhkzA5HhSZC`** | B06/B08 `f=870–1005` (`f_stem=1003`) | Geseran halus + *pop* tag; 3 tuas fader bergerak berlawanan & tag berganti | `280 ms` (`8.4f`) | **`-12.0 dB`** | `+2.3 dB` | `pop` / `whoosh` | `button-scrolling.wav` / `flash-whoosh.wav` |
| **`DhkzA5HhSZC`** | B07 `f=1090–1195` (`f_stem=1154`) | Klik fokus / kedip halus; mata grafis berkedip & pupil melirik 2 kartu | `50 ms` (`1.5f`) | **`-22.7 dB`** | `+3.1 dB` | `fokus` | `lens-adjustment.wav` |
| **`DhkzA5HhSZC`** | B10 `f=1710–1860` (`f_stem=1795`) | Klik saklar / *toggle* tajam; 3 baris *spotlight* + widget kanan | `< -35 dBFS` `[tonal→music]` | **`-35.0 dB`** `[tonal→music]` | `+2.5 dB` | `klik CTA` / `tick` | `mouse-click.wav` |
| **`DhkzA5HhSZC`** | B11 `f=1895–1985` (`f_stem=1967`) | Tarikan tegang / *stretch*; 2 garis *spread* menganga & titik meleset | `220 ms` (`6.6f`) | **`-11.8 dB`** | `+3.3 dB` | `regang` | `latex-glove-stretch.wav` |
| **`DhU0FM5hT7C`** | B02 `f=48–80` (`f_stem=48`) | Retakan / sambaran kontras; angka tahun terbelah garis retak vertikal | `< -35 dBFS` `[tonal→music]` | **`-30.7 dB`** `[tonal→music]` | `-1.2 dB` | `regang` / `whoosh` | `latex-glove-stretch.wav` / `flash-whoosh.wav` |
| **`DhU0FM5hT7C`** | B03 `f=120–155` (`f_stem=155`) | Sapuan spidol / fokus kartu; kartu opini masuk + sapuan stabilo | `[lembut/tonal]` | **`-22.4 dB`** `[lembut/tonal]` | `+2.6 dB` | `fokus` | `lens-adjustment.wav` |
| **`DhU0FM5hT7C`** | B04–B06 `f=255–458` (`f_stem=272`) | *Bass boom* benturan atap; 3 kartu metrik jatuh menindih atap rumah | `1610 ms` (`48.3f`) | **`-1.3 dB`** *(anomali)* | `+5.5 dB` | `regang` / `whoosh` | `latex-glove-stretch.wav` / `flash-whoosh.wav` |
| **`DhU0FM5hT7C`** | B07 `f=650–785` (`f_stem=691`) | *Pop* berirama per papan; tiang tumbuh + 4 papan panah mekar kiri-kanan | `170–180 ms` (`5.1–5.4f`) | **`-7.5 dB`** | `+0.0 dB` | `pop` | `button-scrolling.wav` |
| **`DhU0FM5hT7C`** | B10 `f=1100–1245` (`f_stem=1162`) | Gulir cepat + kunci tegas; amplop → tagihan → gulungan slot mengunci 1 nama | `80 ms` (`2.4f`) | **`-9.8 dB`** | `+1.6 dB` | `ketik` → `klik CTA` | `mechanical-keyboard.wav` → `mouse-click.wav` |
| **`DhU0FM5hT7C`** | B11 `f=1330–1365` (`f_stem=1340`) | Pivot lampu rumah gelap→terang (klik/charge tidak menonjol di stem) | `[hening di stem]` | **`-40.6 dB`** `[hening di stem]` | `-0.3 dB` | `isi` *(opsional)* | `camera-charging.wav` |
| **`DhU0FM5hT7C`** | B13–B15 `f=1485–1765` (`f_stem=1752`) | Susun bata + *pop* split + koin; fondasi, wadah belah 3, unit samping | `[lembut/tonal]` | **`-19.6 dB`** `[lembut/tonal]` | `+2.7 dB` | `pop` / `koin` | `button-scrolling.wav` / `digital-counting.wav` |
| **`DhU0FM5hT7C`** | B16 `f=1955–2025` (`f_stem=2019`) | Sapuan bersih memanjang; plakat beban disapu keluar & atap diperbaiki | `820–1000 ms` (`24.6–30.0f`) | **`-10.1 dB`** | `+2.6 dB` | `whoosh` | `flash-whoosh.wav` |
| **`DhSpXHShrAn`** | B01 `f=48–168` (`f_stem=64`) | *Flip* digit + *whoosh* portal; tahun lama→baru + *zoom portal* bab pembuka | `330–450 ms` (`9.9–13.5f`) | **`-11.3 dB`** | `+6.7 dB` | `isi` → `whoosh` | `camera-charging.wav` → `flash-whoosh.wav` |
| **`DhSpXHShrAn`** | B02 `f=225–260` (`f_stem=253`) | Ping/percikan ambang; pil angka menembus garis ambang memicu percikan | `80 ms` (`2.4f`) `[tonal→music]` | **`-26.9 dB`** `[tonal→music]` | `+5.5 dB` | `tick` / `naik` | `iphone-notification.wav` / `riser-metallic.wav` |
| **`DhSpXHShrAn`** | B04 `f=690–815` (`f_stem=805`) | Rentetan ketik / cetak struk; 4 baris struk keluar bertahap + total | `340–350 ms` (`10.2–10.5f`) | **`-14.2 dB`** | `+1.3 dB` | `ketik` | `mechanical-keyboard.wav` |
| **`DhSpXHShrAn`** | B05 `f=865–925` (`f_stem=869`) | *Whip* geser struk → layar 7-segment menggulir kenaikan angka | `230–380 ms` (`6.9–11.4f`) | **`-1.9 dB`** *(anomali)* | `+0.5 dB` | `koin` / `naik` | `digital-counting.wav` |
| **`DhSpXHShrAn`** | B06 `f=1225–1275` (`f_stem=1235`) | Tekan / hentak beban; 2 pil persen jatuh menekan atap rumah garis | `< -30 dBFS` `[tonal→music]` | **`-26.6 dB`** `[tonal→music]` | `+6.4 dB` | `regang` | `latex-glove-stretch.wav` |
| **`DhSpXHShrAn`** | B07 `f=1360–1498` (`f_stem=1433`) | Riuh gelombang cairan + digit persen awal→puncak + portal bab | `670 ms` (`20.1f`) | **`-10.6 dB`** | `+1.1 dB` | `naik` → `whoosh` | `riser-metallic.wav` → `flash-whoosh.wav` |
| **`DhSpXHShrAn`** | B08 `f=1555–1625` (`f_stem=1586`) | *Shimmer/rattle* akumulasi penuh; titik berkumpul membentuk piramida | `1190–1950 ms` (`35.7–58.5f`) | **`-9.7 dB`** | `+2.5 dB` | `naik` | `riser-metallic.wav` |
| **`DhSpXHShrAn`** | B09 `f=1720–1790` (`f_stem=1752`) | Dengung/sapuan sinar pemindai kontinu; membalik 3 kartu 180° | `1780–1790 ms` (`53.4–53.7f`) | **`-7.9 dB`** | `+1.4 dB` | `fokus` | `lens-adjustment.wav` |
| **`DhSpXHShrAn`** | B10 `f=1840–1928` (`f_stem=1882`) | Tarikan serat benang tipis kartu ID sebelum portal bab | `< -31 dBFS` `[tonal→music]` | **`-27.3 dB`** `[tonal→music]` | `+6.5 dB` | `regang` → `whoosh` | `latex-glove-stretch.wav` → `flash-whoosh.wav` |
| **`DhSpXHShrAn`** | B13 `f=2370–2448` (`f_stem=2432`) | Geser klik pertukaran kartu; 2 kartu bertukar urutan prioritas vertikal | `200–210 ms` (`6.0–6.3f`) | **`-10.9 dB`** | `+0.8 dB` | `pop` / `tick` | `button-scrolling.wav` / `mouse-click.wav` |

### 1.2 Pola SFX Baru Temuan REA (Terlewat di Bedah Manual)

| Kode Reel | Event / Lokasi | Bunyi & Gerak Visual | Durasi Stem (`ms` / `frame`) | Δ Puncak Stem vs VO Peak | Pemetaan Jenis & Berkas `free-sfx-vol1-*` |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **`DhkzA5HhSZC`** | `F3` (`14×` hit, `2.3–73.3 s`) | *Whoosh* konsisten pada tiap transisi gelap↔terang lintas cut | `270–500 ms` (`8–15f`) | `-10.7..-15.1 dB` | `whoosh` (`flash-whoosh.wav`) |
| **`DhkzA5HhSZC`** | `F6`/`F8` (`12×` hit, `13.2–77.0 s`) | UI *ding* lembut pengonfirmasi tuas fader & perpindahan tab skenario | `60–350 ms` (`2–10.5f`) | `-13.3..-22.7 dB` | `tick` / `pop` (`iphone-notification.wav` / `button-scrolling.wav`) |
| **`DhkzA5HhSZC`** | `f=397–422` (`13.2–14.1 s`) | *Bubble-pop staccato* saat pengisian kisi ikon bertahap | `30–130 ms` (`0.9–3.9f`) | `-25.5..-27.2 dB` | `pop` sangat pelan (`button-scrolling.wav`) |
| **`DhU0FM5hT7C`** | `f=804–1020` (`26.8–34.0 s`) | Kaskade *pop/bloop* megafon + balon reaksi (`radial_reaction_burst`) + label sasaran | `90–970 ms` (`2.7–29.1f`) | `-6.5..-9.3 dB` | `pop` (`button-scrolling.wav`) |
| **`DhSpXHShrAn`** | `f=349–375` & `f=475–487` (`11.6–16.2 s`) | Geser pita asumsi & kartu nominal masuk ke panggung | `850 ms` (`25.5f`) & `400 ms` (`12.0f`) | `-8.0 dB` & `-4.8 dB` | `whoosh` (`flash-whoosh.wav`) |
| **`DhSpXHShrAn`** | `f=1058–1087` (`35.3–36.2 s`) | Gesekan pena/kapur saat rangka rumah tergambar (`perimeter_draw`, `zcr=0.448`) | `960 ms` (`28.8f`) | `-5.7 dB` | `fokus` (`lens-adjustment.wav`) atau `ketik` dipangkas (`mechanical-keyboard.wav`) |
| **`DhSpXHShrAn`** | `f=1400–1447` (`46.7–48.2 s`) | Sapuan/riuh gelombang cairan (`liquid_wave_flood`) | `670–1570 ms` (`20.1–47.1f`) | `-10.6 dB` | `whoosh` lembut (`flash-whoosh.wav`) + `naik` (`riser-metallic.wav`) |
| **`DhSpXHShrAn`** | `f=1658–1685` (`55.3–56.2 s`) | Geser rel garis waktu (`timeline_scrub_pan`) | `240–540 ms` (`7.2–16.2f`) | `-6.4..-9.4 dB` | `whoosh` (`flash-whoosh.wav`) |
| **`DhSpXHShrAn`** | `f=2353–2364` (`78.4–78.8 s`) | 3× sabetan coret beruntun (`strike_out_cancel`, `zcr=0.459`) | `370 ms` (`11.1f`) | `-5.6 dB` | `whoosh` dipotong rapat `3–4f` beruntun (`flash-whoosh.wav`) |

> **Pola SFX yang sengaja ditolak:** bunyi ketik kotak komentar CTA (`DhU0FM5hT7C f=2113–2126`, `+2.1 dB` vs puncak VO; `DhSpXHShrAn f=2559–2616`, `-6.9..-14.6 dB`) **sengaja tidak diadopsi** karena selaras dengan penolakan pola kotak komentar sponsor pada `teknik-ilustrasi.md` Bagian 8 poin 3.

---

## 2. Tabel Jenis SFX Baku (6 Lama + 4 Baru) untuk 10 Berkas Utama

| Jenis SFX | Status | Berkas Utama (`assets/sfx/`) | Pemicu Utama di Director / Scene | Durasi Target | Level Relatif vs Puncak VO (AveniaSTD) |
| :--- | :---: | :--- | :--- | :---: | :---: |
| **`tick`** | Lama | `free-sfx-vol1-iphone-notification.wav` | Onset kata kunci, notifikasi, percikan ambang (`<= 2 frame` dari `keyword_time_s`), UI *ding* perpindahan tab `persistent_hud_tracker` & konfirmasi fader | `1–3 frame` (`33–100 ms`) | **`-18..-14 dB`** |
| **`whoosh`** | Lama | `free-sfx-vol1-flash-whoosh.wav` | Awal `transition_out`, sapuan bersih (`spill_wipe`, `slash_wipe`, `zoom_portal`), `strike_out_cancel` (potong rapat `3–4f`), `liquid_wave_flood`, `timeline_scrub_pan`, transisi rutin gelap↔terang | `3–12 frame` (`100–400 ms`) | **`-13..-9 dB`** |
| **`pop`** | Lama | `free-sfx-vol1-button-scrolling.wav` | Elemen masuk, papan panah `signpost_blame_fan`, `card_priority_swap`, `radial_reaction_burst`, pengisian kisi ikon | `2–5 frame` (`67–167 ms`) | **`-15..-11 dB`** |
| **`naik`** | Lama | `free-sfx-vol1-riser-metallic.wav` | `dot_matrix_swarm` berkumpul (dipadatkan `<= 24 frame` dari `58.5f` referensi), grafik naik, *build-up* sebelum puncak bab | `<= 24 frame` | **`-14..-10 dB`** |
| **`koin`** | Lama | `free-sfx-vol1-digital-counting.wav` | Angka uang, `digit_morph`, 7-segment roll, akumulasi koin | `2–4 frame` (atau durasi roll) | **`-16..-13 dB`** |
| **`klik CTA`** | Lama | `free-sfx-vol1-mouse-click.wav` | Ajakan penutup, saklar `step_spotlight_widget`, penguncian `slot_reel_lock` | `2–3 frame` (`67–100 ms`) | **`-15..-12 dB`** |
| **`isi`** *(pengisian / charge)* | **Baru** | `free-sfx-vol1-camera-charging.wav` | Pra-portal `zoom_portal` (`DhSpXHShrAn B01 -11.3 dB`) & *build-up* energi pendek sebelum pivot (opsional bila ada *charge* visual; pivot lampu `DhU0FM5hT7C B11` senyap di stem `-40.6 dB`) | `6–15 frame` (`200–500 ms`) | **`-16..-12 dB`** |
| **`ketik`** *(mekanik beruntun)* | **Baru** | `free-sfx-vol1-mechanical-keyboard.wav` | Baris keluar `receipt_feed` (`-14.2 dB` di stem), sapuan kisi `calendar_range_sweep`, putaran awal `slot_reel_lock`, flip `split_flap_countdown` | `2–12 frame` (rangkaian pendek) | **`-17..-13 dB`** |
| **`regang`** *(tegangan fisik / bentur)* | **Baru** | `free-sfx-vol1-latex-glove-stretch.wav` | Celah `spread_gap_widen` (`-11.8 dB` di stem), tegangan tali `fraying_thread_hang`, retak `lightning_crack_split`, tekanan/benturan beban `weight_crush_tilt`/`card_drop_to_stage` (bass boom `-1.3 dB` referensi dipangkas `<= -10 dB` di AveniaSTD) | `3–9 frame` (`100–300 ms`) | **`-15..-10 dB`** |
| **`fokus`** *(optik / pemindai)* | **Baru** | `free-sfx-vol1-lens-adjustment.wav` | Gesekan pena `perimeter_draw` (`-5.7 dB` di stem), sapuan sinar `card_flip_3d`/`scanner_bar_reveal` (`53.7f` `-7.9 dB` di stem, dipadatkan di AveniaSTD), lirikan `eye_gaze_shift`, sapuan `highlighter_sweep` | `3–18 frame` (`100–600 ms`) | **`-16..-12 dB`** |

> **Catatan `bentur / thud` dari referensi (`DhU0FM5hT7C` B04–B06, `DhSpXHShrAn` B06):** bunyi hentakan benda jatuh tidak dibuatkan berkas ke-11 karena berkas utama dibatasi 10 `free-sfx-vol1-*`. Di AveniaSTD, pakai `regang` (`latex-glove-stretch.wav`) untuk penekanan beban atau `whoosh` pendek (`flash-whoosh.wav`) dipotong rapat `3–4 frame`.

---

## 3. Aturan Pakai di Produksi AveniaSTD

1. **Maksimal 2 SFX per beat** (satu per peristiwa gerak); jangan menumpuk `pop` dan `tick` di frame yang sama.
2. **Level wajib di bawah VO**: hasil stem nyata REA menunjukkan mayoritas SFX referensi duduk di **`-7.5..-14.2 dB` vs puncak VO**, dengan anomali benturan/whip **`-1.3..-1.9 dB`**. Di AveniaSTD, seluruh anomali tersebut **dipangkas ke `-18..-9 dB` relatif terhadap puncak VO** sesuai tabel Bagian 2 agar kejelasan narasi Orus / Format 3 tidak tertutup.
3. **Jeda & *Beat Diam***: beat diam kontras ditulis eksplisit `"hening yang dirancang"` dengan `sfx: []`.
4. **Satu sumber lisensi**: catat setiap berkas SFX yang dipakai di `scene-spec.json` (`assets[]`) dan `manifest.json` (`assets[]`) dengan `source` dan `license` per berkas.
5. **Hierarki Mix VO / BGM / SFX (Kalibrasi REA)**: pada ketiga referensi, VO aktif **`61%–70%`** durasi (di AveniaSTD jeda antar kalimat tetap **`0.85–1.00 s`**), dan *BGM bed* duduk **`-11..-14 dB` di bawah median VO**. Hanya **`0%–50%`** cut jatuh pada ketukan musik (mendekati acak `16%–41%`), menegaskan bahwa ritme cut dan beat digerakkan oleh **alignment VO**, bukan ketukan BGM.

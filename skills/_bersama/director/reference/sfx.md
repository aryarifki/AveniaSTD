# Pola Pemakaian SFX — Director AveniaSTD

Hasil panen **pola pemakaian SFX** dari bedah 3 video referensi (`DhkzA5HhSZC`, `DhU0FM5hT7C`, `DhSpXHShrAn`).

**Aturan sumber & aset:**
- **Yang dipanen hanya pola pemakaiannya** (bunyi apa, gerak pemicu, durasi, dan penempatan relatif terhadap VO), **bukan audio mentah**. Tidak ada audio referensi yang diekstrak atau disimpan di repo.
- **Berkas utama tetap tepat 10 berkas `free-sfx-vol1-*.wav`** di `assets/sfx/` (`assets/sfx/README.md`). Jenis baru di bawah ini seluruhnya dipetakan ke 10 berkas tersebut tanpa menambah berkas audio baru.
- **Peringatan lisensi**: lisensi ke-10 berkas `free-sfx-vol1-*.wav` wajib diverifikasi dan dicatat per berkas di `manifest.json` sebelum distribusi komersial.

> **Catatan alur baru (REA Video):** bedah referensi berikutnya memakai **REA Video** (`skills/_bersama/bedah-video-referensi/SKILL.md`) yang memisahkan trek suara (`stems/vocals.wav`), musik (`stems/music.wav`), dan efek (`stems/effects.wav`), dirangkum di `video/sound.md`. Untuk 3 referensi awal di tabel bawah, angka `Δ vs VO p90` berasal dari **trek campuran** terhadap persentil ke-90 energi VO aktif (`-12.0 dB` pada `DhkzA5HhSZC`, `-12.5 dB` pada `DhU0FM5hT7C`, `-13.1 dB` pada `DhSpXHShrAn`), **bukan** level stem SFX terisolasi. Untuk produksi AveniaSTD, **semua SFX wajib tetap di bawah puncak VO** (`-18..-9 dB` relatif terhadap puncak VO).

---

## 1. Tabel Identifikasi SFX dari 3 Video Referensi

| Kode Reel | Beat & Frame Pemicu | Bunyi yang Teridentifikasi | Gerak / Peristiwa Visual | Durasi Terukur (`ms` / `frame`) | Δ Puncak Campuran vs VO p90 | Jenis SFX | Berkas `free-sfx-vol1-*` Padanan |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| **`DhkzA5HhSZC`** | B01 `f=40–120` (puncak `f=112`) | Klik mekanik flap + *pop* naik | Jam *split-flap* berbalik lalu objek emas loncat | `80 ms` (`2.4f`) | `+2.2 dB` | `tick` / `pop` | `mouse-click.wav` / `button-scrolling.wav` |
| **`DhkzA5HhSZC`** | B02 `f=200–315` (puncak `f=266`) | Flip kertas kalender + geser pena | Kalender meja membalik tanggal & lingkaran tinta tergambar | `90 ms` (`2.7f`) | `+4.6 dB` | `ketik` *(baru)* / `fokus` *(baru)* | `mechanical-keyboard.wav` / `lens-adjustment.wav` |
| **`DhkzA5HhSZC`** | B04 `f=510–585` (puncak `f=531`) | Rentetan *tick* cepat | Kisi kalender menyapu blok tanggal `8 → 27` | `20 ms`/klik (`0.6f`) | `+3.1 dB` | `ketik` *(baru)* | `mechanical-keyboard.wav` |
| **`DhkzA5HhSZC`** | B05 `f=630–730` (puncak `f=633`) | Sabetan coret + *whoosh* pendek | Pil dicoret miring lalu pecah jadi 3 kartu | `140 ms` (`4.2f`) | `+2.6 dB` | `whoosh` | `flash-whoosh.wav` |
| **`DhkzA5HhSZC`** | B06/B08 `f=870–1005` (puncak `f=958`) | Geseran halus + *pop* tag | 3 tuas fader bergerak berlawanan & tag berganti | `150 ms` (`4.5f`) | `+2.3 dB` | `pop` / `whoosh` | `button-scrolling.wav` / `flash-whoosh.wav` |
| **`DhkzA5HhSZC`** | B07 `f=1090–1195` (puncak `f=1132`) | Klik fokus / kedip halus | Mata grafis berkedip, naik, dan pupil melirik 2 kartu | `110 ms` (`3.3f`) | `+3.1 dB` | `fokus` *(baru)* | `lens-adjustment.wav` |
| **`DhkzA5HhSZC`** | B10 `f=1710–1860` (puncak `f=1722`) | Klik saklar / *toggle* tajam | 3 baris *spotlight* bergiliran + saklar/cincin kanan | `30–60 ms` (`1–2f`) | `+2.5 dB` | `klik CTA` / `tick` | `mouse-click.wav` |
| **`DhkzA5HhSZC`** | B11 `f=1895–1985` (puncak `f=1913`) | Tarikan tegang / *stretch* | Dua garis *spread* menganga & titik eksekusi meleset | `100 ms` (`3.0f`) | `+3.3 dB` | `regang` *(baru)* | `latex-glove-stretch.wav` |
| **`DhU0FM5hT7C`** | B02 `f=48–80` (puncak `f=54`) | Retakan / sambaran kontras | Angka tahun terbelah garis retak vertikal | `800 ms` (`24.0f`, ekor gema) | `-1.2 dB` | `regang` *(baru)* / `whoosh` | `latex-glove-stretch.wav` / `flash-whoosh.wav` |
| **`DhU0FM5hT7C`** | B03 `f=120–155` (puncak `f=131`) | Sapuan spidol / fokus kartu | Kartu opini masuk + sapuan stabilo horizontal | `490 ms` (`14.7f`, ekor) | `+2.6 dB` | `fokus` *(baru)* | `lens-adjustment.wav` |
| **`DhU0FM5hT7C`** | B04–B06 `f=255–458` (puncak `f=440`) | Hentakan / *thud* benda jatuh | 3 kartu metrik menyusut jatuh menindih atap rumah | `100 ms` (`3.0f`) | `+5.5 dB` | `regang` *(baru)* / `bentur` *(opsi)* | `latex-glove-stretch.wav` / `flash-whoosh.wav` |
| **`DhU0FM5hT7C`** | B07 `f=650–785` (puncak `f=695`) | *Pop* berirama per papan | Tiang tumbuh + 4 papan panah mekar kiri-kanan | `120–180 ms`/panah (`4–5f`) | `+0.0 dB` | `pop` | `button-scrolling.wav` |
| **`DhU0FM5hT7C`** | B10 `f=1100–1245` (puncak `f=1189`) | Gulir cepat + kunci tegas | Amplop → daftar tagihan → gulungan slot mengunci 1 nama | `170 ms` (`5.1f`) | `+1.6 dB` | `ketik` *(baru)* → `klik CTA` | `mechanical-keyboard.wav` → `mouse-click.wav` |
| **`DhU0FM5hT7C`** | B11 `f=1330–1365` (puncak `f=1345`) | *Charge* / dengung pendek + klik lampu | Rumah gelap menyala terang dari dalam (pivot) | `590 ms` (`17.7f`, *charge* + ekor) | `-0.3 dB` | `isi` *(baru)* | `camera-charging.wav` |
| **`DhU0FM5hT7C`** | B13–B15 `f=1485–1765` (puncak `f=1495`) | Susun bata + *pop* split + koin | Pondasi bata, 1 wadah belah 3, unit samping + koin | `270 ms` (`8.1f`) | `+2.7 dB` | `pop` / `koin` | `button-scrolling.wav` / `digital-counting.wav` |
| **`DhU0FM5hT7C`** | B16 `f=1955–2025` (puncak `f=1974`) | Sapuan bersih memanjang | Plakat beban di atap disapu keluar & genteng baru terpasang | `400 ms` (`12.0f`) | `+2.6 dB` | `whoosh` | `flash-whoosh.wav` |
| **`DhSpXHShrAn`** | B01 `f=48–168` (puncak `f=163`) | *Flip* digit + *whoosh* portal | Tahun berbalik `2026→2027` + *zoom portal* ke bab 01 | `60 ms` (`1.8f`, transien puncak) | `+6.7 dB` | `isi` *(baru)* → `whoosh` | `camera-charging.wav` → `flash-whoosh.wav` |
| **`DhSpXHShrAn`** | B02 `f=225–260` (puncak `f=248`) | Ping/percikan ambang | Pil angka menembus garis ambang memicu percikan | `180 ms` (`5.4f`) | `+5.5 dB` | `tick` / `naik` | `iphone-notification.wav` / `riser-metallic.wav` |
| **`DhSpXHShrAn`** | B04 `f=690–815` (puncak `f=798`) | Rentetan ketik / cetak struk | 4 baris struk keluar bertahap + baris total | `350 ms` (`10.5f`, rangkaian) | `+1.3 dB` | `ketik` *(baru)* | `mechanical-keyboard.wav` |
| **`DhSpXHShrAn`** | B05 `f=865–925` (puncak `f=913`) | Gulir angka digital | Layar 7-segment menggulir kenaikan angka | `490 ms` (`14.7f`, rangkaian) | `+0.5 dB` | `koin` / `naik` | `digital-counting.wav` |
| **`DhSpXHShrAn`** | B06 `f=1225–1275` (puncak `f=1229`) | Tekan / hentak beban | 2 pil bunga jatuh menekan atap rumah garis | `30 ms` (`0.9f`, puncak bentur) | `+6.4 dB` | `regang` *(baru)* | `latex-glove-stretch.wav` |
| **`DhSpXHShrAn`** | B07 `f=1360–1498` (puncak `f=1446`) | *Riser* naik + *whoosh* portal | Gelombang cairan naik + digit `10%→13%` + portal 04 | `30 ms` (puncak) + ekor | `+1.1 dB` | `naik` → `whoosh` | `riser-metallic.wav` → `flash-whoosh.wav` |
| **`DhSpXHShrAn`** | B08 `f=1555–1625` (puncak `f=1577`) | Akumulasi / *build-up* cepat | Titik-titik menyebar berkumpul membentuk piramida | `160 ms` (`4.8f`) | `+2.5 dB` | `naik` | `riser-metallic.wav` |
| **`DhSpXHShrAn`** | B09 `f=1720–1790` (puncak `f=1774`) | Sapuan fokus / *scan* mekanik | Sinar vertikal membalik 3 kartu 180° | `290 ms` (`8.7f`) | `+1.4 dB` | `fokus` *(baru)* | `lens-adjustment.wav` |
| **`DhSpXHShrAn`** | B10 `f=1840–1928` (puncak `f=1919`) | Tarikan serat + *whoosh* portal | Benang kartu ID retak/putus lalu portal bab 05 | `180 ms` (`5.4f`) | `+6.5 dB` | `regang` *(baru)* → `whoosh` | `latex-glove-stretch.wav` → `flash-whoosh.wav` |
| **`DhSpXHShrAn`** | B13 `f=2370–2448` (puncak `f=2424`) | Geser klik pertukaran kartu | 2 kartu bertukar urutan prioritas vertikal | `30 ms` (`0.9f`) | `+0.8 dB` | `pop` / `tick` | `button-scrolling.wav` / `mouse-click.wav` |

---

## 2. Tabel Jenis SFX Baku (6 Lama + 4 Baru) untuk 10 Berkas Utama

| Jenis SFX | Status | Berkas Utama (`assets/sfx/`) | Pemicu Utama di Director / Scene | Durasi Target | Level Relatif vs Puncak VO (AveniaSTD) |
| :--- | :---: | :--- | :--- | :---: | :---: |
| **`tick`** | Lama | `free-sfx-vol1-iphone-notification.wav` | Onset kata kunci, notifikasi, atau percikan ambang (`<= 2 frame` dari `keyword_time_s`) | `1–2 frame` (`33–67 ms`) | **`-18..-15 dB`** |
| **`whoosh`** | Lama | `free-sfx-vol1-flash-whoosh.wav` | Awal `transition_out`, sapuan bersih (`spill_wipe`, `slash_wipe`, `zoom_portal`) | `5–8 frame` (`167–267 ms`) | **`-12..-9 dB`** |
| **`pop`** | Lama | `free-sfx-vol1-button-scrolling.wav` | Kemunculan elemen utama, papan panah `signpost_blame_fan`, pertukaran `card_priority_swap` | `2–4 frame` (`67–133 ms`) | **`-15..-12 dB`** |
| **`naik`** | Lama | `free-sfx-vol1-riser-metallic.wav` | Data/grafik naik, `dot_matrix_swarm` berkumpul, *build-up* sebelum puncak bab | mengikuti gerak (`<= 20 frame`) | **`-14..-11 dB`** |
| **`koin`** | Lama | `free-sfx-vol1-digital-counting.wav` | Angka uang, `digit_morph`, 7-segment roll, akumulasi koin | `2–4 frame` (atau durasi roll) | **`-16..-13 dB`** |
| **`klik CTA`** | Lama | `free-sfx-vol1-mouse-click.wav` | Ajakan penutup, klik saklar/toggle `step_spotlight_widget`, penguncian `slot_reel_lock` | `2–3 frame` (`67–100 ms`) | **`-15..-12 dB`** |
| **`isi`** *(pengisian / charge)* | **Baru** | `free-sfx-vol1-camera-charging.wav` | *Build-up* energi pendek sebelum pivot lampu menyala (`persistent_world_stage`), pra-portal (`zoom_portal`), atau pengisian *countdown* | `6–15 frame` (`200–500 ms`) | **`-16..-12 dB`** |
| **`ketik`** *(mekanik beruntun)* | **Baru** | `free-sfx-vol1-mechanical-keyboard.wav` | Baris keluar `receipt_feed`, sapuan kisi `calendar_range_sweep`, putaran awal `slot_reel_lock`, atau flip `split_flap_countdown` | `2–12 frame` (rangkaian pendek) | **`-17..-14 dB`** |
| **`regang`** *(tegangan fisik / bentur)* | **Baru** | `free-sfx-vol1-latex-glove-stretch.wav` | Tegangan tali `fraying_thread_hang`, celah `spread_gap_widen`, retak `lightning_crack_split`, atau beban `weight_crush_tilt` / `card_drop_to_stage` | `3–8 frame` (`100–267 ms`) | **`-15..-11 dB`** |
| **`fokus`** *(optik / pemindai)* | **Baru** | `free-sfx-vol1-lens-adjustment.wav` | Pergeseran pupil `eye_gaze_shift`, sapuan `highlighter_sweep`, sinar `card_flip_3d` / `scanner_bar_reveal`, atau bingkai `perimeter_draw` | `3–8 frame` (`100–267 ms`) | **`-17..-14 dB`** |

> **Catatan `bentur / thud` dari referensi (`DhU0FM5hT7C` B04–B06, `DhSpXHShrAn` B06):** bunyi hentakan benda jatuh tidak dibuatkan berkas ke-11 karena berkas utama dibatasi 10 `free-sfx-vol1-*`. Di AveniaSTD, pakai `regang` (`latex-glove-stretch.wav`) untuk penekanan beban atau `whoosh` pendek (`flash-whoosh.wav`) dipotong rapat `3–4 frame`.

---

## 3. Aturan Pakai di Produksi AveniaSTD

1. **Maksimal 2 SFX per beat** (satu per peristiwa gerak); jangan menumpuk `pop` dan `tick` di frame yang sama.
2. **Level wajib di bawah VO**: referensi kadang membiarkan puncak campuran naik `+2..+6.7 dB` di atas VO p90. Di AveniaSTD, **semua SFX wajib di bawah puncak VO** sesuai tabel Bagian 2 agar kejelasan narasi Orus / Format 3 tidak tertutup.
3. **Jeda & *Beat Diam***: beat diam kontras ditulis eksplisit `"hening yang dirancang"` dengan `sfx: []`.
4. **Satu sumber lisensi**: catat setiap berkas SFX yang dipakai di `scene-spec.json` (`assets[]`) dan `manifest.json` (`assets[]`) dengan `source` dan `license` per berkas.

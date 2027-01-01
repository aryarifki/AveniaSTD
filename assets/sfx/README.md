# Registri SFX

Dua puluh berkas SFX bersama di `assets/sfx/` (**10 berkas `vol1`** ditetapkan 1 Januari 2027 + **10 berkas `vol2`**). Biner audio tidak masuk repo Git; master biner tersimpan di Google Drive `AveniaSTD/sfx/` dan tercatat ukuran serta `sha256`-nya di `assets/REGISTRI-DRIVE.md`. Titik pakai per beat dicatat di manifest episode.

**Peringatan lisensi**: lisensi seluruh **20 berkas SFX (`vol1` dan `vol2`)** ini **belum terverifikasi** — wajib diverifikasi dan dicatat per berkas di `manifest.json` sebelum distribusi/publikasi komersial.

**Ringkasan aturan aktif** (rincian lengkap, durasi terukur, & panen pola referensi di `skills/_bersama/director/reference/sfx.md`):
- **Pola pembuka baku episode (universal semua format & kanal)**: `free-sfx-vol2-metallic-riser.wav` (`-9..-6 dB`) membangun tegang sebelum hook selesai → `free-sfx-vol2-camera-click.wav` (`-9..-6 dB`) memotong tegas ke gagasan → `free-sfx-vol2-ding.wav` (`-9 dB`) menandai kata kunci hook.
- **Level umum vs puncak VO**: `whoosh` dan `thump` / `bentur` titik data **`-9..-6 dB`**; `tick`, `pop`, `klik CTA` tetap **`-18..-12 dB`**.

## Koleksi vol1 (10 Berkas)

| Berkas | Jenis SFX | Status | Pemicu Utama | Level vs Puncak VO |
| :--- | :--- | :---: | :--- | :---: |
| `free-sfx-vol1-flash-whoosh.wav` | `whoosh` | Lama | Awal `transition_out`, sapuan bersih (`spill_wipe`, `slash_wipe`, `zoom_portal`), `strike_out_cancel` (potong rapat `3–4f`), `liquid_wave_flood`, `timeline_scrub_pan`, transisi rutin gelap↔terang | `-9..-6 dB` |
| `free-sfx-vol1-button-scrolling.wav` | `pop` | Lama | Elemen masuk, papan panah `signpost_blame_fan`, `card_priority_swap`, `radial_reaction_burst`, pengisian kisi ikon | `-15..-12 dB` |
| `free-sfx-vol1-iphone-notification.wav` | `tick` | Lama | Onset kata kunci, notifikasi, percikan ambang (`<= 2 frame` dari `keyword_time_s`), UI *ding* perpindahan tab `persistent_hud_tracker` & konfirmasi fader | `-18..-14 dB` |
| `free-sfx-vol1-digital-counting.wav` | `koin` | Lama | Angka uang, `digit_morph`, 7-segment roll, akumulasi koin | `-16..-13 dB` |
| `free-sfx-vol1-mouse-click.wav` | `klik CTA` | Lama | Ajakan penutup, saklar `step_spotlight_widget`, penguncian `slot_reel_lock` | `-15..-12 dB` |
| `free-sfx-vol1-riser-metallic.wav` | `naik` | Lama | `dot_matrix_swarm` berkumpul (dipadatkan `<= 24 frame` dari `58.5f` referensi), grafik naik, *build-up* sebelum puncak bab | `-14..-10 dB` *(reguler)*; `-9..-6 dB` *(puncak/pembuka)* |
| `free-sfx-vol1-camera-charging.wav` | `isi` | Baru | Pra-portal `zoom_portal` & *build-up* energi pendek sebelum pivot (opsional bila ada *charge* visual; pivot lampu referensi senyap di stem) | `-16..-12 dB` |
| `free-sfx-vol1-mechanical-keyboard.wav` | `ketik` | Baru | Baris keluar `receipt_feed`, sapuan kisi `calendar_range_sweep`, putaran awal `slot_reel_lock`, flip `split_flap_countdown` | `-17..-13 dB` |
| `free-sfx-vol1-latex-glove-stretch.wav` | `regang` | Baru | Celah `spread_gap_widen`, tegangan tali `fraying_thread_hang`, retak `lightning_crack_split`, tekanan/benturan beban `weight_crush_tilt`/`card_drop_to_stage` | `-15..-10 dB` *(regang)*; `-9..-6 dB` *(aksen `thump` data)* |
| `free-sfx-vol1-lens-adjustment.wav` | `fokus` | Baru | Gesekan pena `perimeter_draw`, sapuan sinar `card_flip_3d`/`scanner_bar_reveal`, lirikan `eye_gaze_shift`, sapuan `highlighter_sweep` | `-16..-12 dB` |

## Koleksi vol2 (10 Berkas)

| Berkas | Jenis Baku Padanan | Pemicu Utama | Durasi (Berkas @30fps / Target Pakai) | Level vs Puncak VO |
| :--- | :--- | :--- | :--- | :---: |
| `free-sfx-vol2-metallic-riser.wav` | `naik` | **Pembuka baku**: membangun ketegangan sebelum hook selesai menuju potongan gagasan; juga *build-up* sebelum puncak bab | `1,62 s` (`1615 ms` / `48,5f`; puncak `1471 ms`) · target `<= 24–48f` sesuai panjang hook | `-9..-6 dB` *(pembuka baku)*; `-14..-10 dB` *(build-up reguler)* |
| `free-sfx-vol2-camera-click.wav` | `fokus` / `klik CTA` | **Pembuka baku**: memotong tegas dari hook masuk ke gagasan utama; juga kunci fokus optik / saklar tegas | `0,36 s` (`357 ms` / `10,7f`; puncak `53 ms`) · target `3–11f` | `-9..-6 dB` *(potong pembuka)*; `-16..-12 dB` *(fokus/klik reguler)* |
| `free-sfx-vol2-ding.wav` | `tick` | **Pembuka baku**: menandai tepat onset kata kunci hook (`<= 2 frame` dari `keyword_time_s`); juga penanda kata kunci / UI *ding* | `0,39 s` (`386 ms` / `11,6f`; puncak `6 ms`) · target `3–12f` | `-9 dB` *(kata kunci hook pembuka)*; `-18..-12 dB` *(tick reguler)* |
| `free-sfx-vol2-mouse-click.wav` | `klik CTA` | Ajakan penutup (CTA), saklar `step_spotlight_widget`, penguncian `slot_reel_lock` (lebih rapat dari `vol1`) | `0,15 s` (`154 ms` / `4,6f`; puncak `25 ms`) · target `2–5f` | `-18..-12 dB` *(umum `-15..-12 dB`)* |
| `free-sfx-vol2-iphone-charging.wav` | `isi` | *Build-up* energi / pengisian sebelum pivot atau pra-portal `zoom_portal` bila ada isyarat *charge* visual | `0,94 s` (`944 ms` / `28,3f`; puncak `573 ms`) · target `6–18f` *(potong sesuai gerak)* | `-16..-12 dB` |
| `free-sfx-vol2-mac-typing.wav` | `ketik` | Baris keluar `receipt_feed`, sapuan kisi `calendar_range_sweep`, putaran awal `slot_reel_lock`, flip `split_flap_countdown` (karakter ketik lebih halus dari `vol1`) | `1,14 s` (`1139 ms` / `34,2f`; puncak `176 ms`) · target `3–15f` *(potong pendek)* | `-17..-13 dB` |
| `free-sfx-vol2-gear.wav` | `regang` | Tegangan fisik / mekanisme bergigi (`spread_gap_widen`, `fraying_thread_hang`, `lightning_crack_split`, tekanan beban `weight_crush_tilt`) | `0,70 s` (`700 ms` / `21,0f`; puncak `185 ms`) · target `3–12f` | `-15..-10 dB` *(regang)*; `-9..-6 dB` *(aksen `thump` data)* |
| `free-sfx-vol2-camera-shutter.wav` | `fokus` / `klik CTA` | Bidikan bingkai / kunci bukti visual (`perimeter_draw`, `card_flip_3d`, `eye_gaze_shift`, penguncian klaim/CTA mekanik) | `0,32 s` (`319 ms` / `9,6f`; puncak `137 ms`) · target `3–10f` | `-16..-12 dB` *(fokus/klik CTA)*; `-9..-6 dB` *(variasi potong pembuka)* |
| `free-sfx-vol2-punch-stop-riser.wav` | `naik` | *Riser* cepat berujung henti tegas sebelum potongan gagasan, puncak data, atau *hard punctuation* menuju *Beat Diam* | `0,79 s` (`789 ms` / `23,7f`; puncak `598 ms`) · target `<= 24f` | `-9..-6 dB` *(build-up puncak/pembuka)*; `-14..-10 dB` *(reguler)* |
| `free-sfx-vol2-cinematic-impact.wav` | `bentur` *(peristiwa besar)* | Benturan peristiwa besar, titik balik utama episode, jatuhan beban masif (`weight_crush_tilt` / `card_drop_to_stage`), atau `thump` titik data puncak (hemat, maks 1–2× per episode) | `2,28 s` (`2281 ms` / `68,4f`; puncak `71 ms`) · target `12–30f` *(fade ekor rapi)* | `-9..-6 dB` |

> **Catatan aset & lisensi `vol2`**: biner ke-10 berkas `free-sfx-vol2-*.wav` sudah tersedia di `assets/sfx/` lokal dan Google Drive `AveniaSTD/sfx/` (tidak masuk repo Git). Status lisensi seluruh berkas `vol2` **belum terverifikasi** — sama seperti `vol1` — dan wajib diverifikasi sebelum distribusi/publikasi komersial.

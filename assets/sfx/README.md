# Registri SFX

Sepuluh berkas SFX utama bersama di `assets/sfx/` (ditetapkan Adryan
1 Januari 2027, menggantikan 6 berkas sintesis lama yang sudah dihapus).
Dipakai atas aturan audio otomatis Adryan 31 Desember 2026, titik pakai
per beat dicatat di manifest episode.

**Peringatan lisensi**: lisensi 10 berkas SFX baru ini **belum terverifikasi**
— wajib diverifikasi sebelum distribusi/publikasi komersial.

Daftar berkas, jenis SFX, dan pemicu (rincian durasi & panen pola referensi di `skills/_bersama/director/reference/sfx.md`):

| Berkas | Jenis SFX | Status | Pemicu Utama | Level vs Puncak VO |
| :--- | :--- | :---: | :--- | :---: |
| `free-sfx-vol1-flash-whoosh.wav` | `whoosh` | Lama | Awal `transition_out`, sapuan bersih (`spill_wipe`, `slash_wipe`, `zoom_portal`), `strike_out_cancel` (potong rapat `3–4f`), `liquid_wave_flood`, `timeline_scrub_pan`, transisi rutin gelap↔terang | `-13..-9 dB` |
| `free-sfx-vol1-button-scrolling.wav` | `pop` | Lama | Elemen masuk, papan panah `signpost_blame_fan`, `card_priority_swap`, `radial_reaction_burst`, pengisian kisi ikon | `-15..-11 dB` |
| `free-sfx-vol1-iphone-notification.wav` | `tick` | Lama | Onset kata kunci, notifikasi, percikan ambang (`<= 2 frame` dari `keyword_time_s`), UI *ding* perpindahan tab `persistent_hud_tracker` & konfirmasi fader | `-18..-14 dB` |
| `free-sfx-vol1-digital-counting.wav` | `koin` | Lama | Angka uang, `digit_morph`, 7-segment roll, akumulasi koin | `-16..-13 dB` |
| `free-sfx-vol1-mouse-click.wav` | `klik CTA` | Lama | Ajakan penutup, saklar `step_spotlight_widget`, penguncian `slot_reel_lock` | `-15..-12 dB` |
| `free-sfx-vol1-riser-metallic.wav` | `naik` | Lama | `dot_matrix_swarm` berkumpul (dipadatkan `<= 24 frame` dari `58.5f` referensi), grafik naik, *build-up* sebelum puncak bab | `-14..-10 dB` |
| `free-sfx-vol1-camera-charging.wav` | `isi` | Baru | Pra-portal `zoom_portal` & *build-up* energi pendek sebelum pivot (opsional bila ada *charge* visual; pivot lampu referensi senyap di stem) | `-16..-12 dB` |
| `free-sfx-vol1-mechanical-keyboard.wav` | `ketik` | Baru | Baris keluar `receipt_feed`, sapuan kisi `calendar_range_sweep`, putaran awal `slot_reel_lock`, flip `split_flap_countdown` | `-17..-13 dB` |
| `free-sfx-vol1-latex-glove-stretch.wav` | `regang` | Baru | Celah `spread_gap_widen`, tegangan tali `fraying_thread_hang`, retak `lightning_crack_split`, tekanan/benturan beban `weight_crush_tilt`/`card_drop_to_stage` | `-15..-10 dB` |
| `free-sfx-vol1-lens-adjustment.wav` | `fokus` | Baru | Gesekan pena `perimeter_draw`, sapuan sinar `card_flip_3d`/`scanner_bar_reveal`, lirikan `eye_gaze_shift`, sapuan `highlighter_sweep` | `-16..-12 dB` |

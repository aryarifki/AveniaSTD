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
| `free-sfx-vol1-flash-whoosh.wav` | `whoosh` | Lama | Awal `transition_out`, sapuan bersih (`spill_wipe`, `slash_wipe`, `zoom_portal`) | `-12..-9 dB` |
| `free-sfx-vol1-button-scrolling.wav` | `pop` | Lama | Elemen masuk, papan panah `signpost_blame_fan`, `card_priority_swap` | `-15..-12 dB` |
| `free-sfx-vol1-iphone-notification.wav` | `tick` | Lama | Onset kata kunci, notifikasi, percikan ambang (`<= 2 frame` dari `keyword_time_s`) | `-18..-15 dB` |
| `free-sfx-vol1-digital-counting.wav` | `koin` | Lama | Angka uang, `digit_morph`, 7-segment roll, akumulasi koin | `-16..-13 dB` |
| `free-sfx-vol1-mouse-click.wav` | `klik CTA` | Lama | Ajakan penutup, saklar `step_spotlight_widget`, penguncian `slot_reel_lock` | `-15..-12 dB` |
| `free-sfx-vol1-riser-metallic.wav` | `naik` | Lama | Data/grafik naik, `dot_matrix_swarm` berkumpul, *build-up* sebelum puncak bab | `-14..-11 dB` |
| `free-sfx-vol1-camera-charging.wav` | `isi` | Baru | *Build-up* energi pendek sebelum pivot lampu menyala, pra-portal `zoom_portal`, *charge* sebelum retak | `-16..-12 dB` |
| `free-sfx-vol1-mechanical-keyboard.wav` | `ketik` | Baru | Baris keluar `receipt_feed`, sapuan kisi `calendar_range_sweep`, putaran awal `slot_reel_lock`, flip `split_flap_countdown` | `-17..-14 dB` |
| `free-sfx-vol1-latex-glove-stretch.wav` | `regang` | Baru | Tegangan tali `fraying_thread_hang`, celah `spread_gap_widen`, retak `lightning_crack_split`, tekanan beban `weight_crush_tilt`/`card_drop_to_stage` | `-15..-11 dB` |
| `free-sfx-vol1-lens-adjustment.wav` | `fokus` | Baru | Lirikan `eye_gaze_shift`, sapuan `highlighter_sweep`, sinar `card_flip_3d`/`scanner_bar_reveal`, bingkai `perimeter_draw` | `-17..-14 dB` |

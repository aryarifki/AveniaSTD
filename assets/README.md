# Assets Bersama

Aset di sini dipakai lebih dari satu format, jadi tidak disalin ke
folder format. Alasan tidak disalin: biner hidup di satu folder Drive
`AveniaSTD` dan registrinya di `REGISTRI-DRIVE.md` menyebut jalur per
berkas; salinan ganda memecah sha256 dan menagih ruang dua kali.

| Folder | Isi | Pemakai | Alasan tetap bersama |
|---|---|---|---|
| `fonts/` | Anton, Playfair Display italic, Plus Jakarta Sans 700/800 (SIL OFL 1.1) | Format 2, dan format lain yang butuh ketiganya | satu keluarga font dipakai lintas format; lisensi tercatat per berkas |
| `sfx/` | `flash-whoosh`, `button-scrolling`, `iphone-notification`, `digital-counting`, `mouse-click`, `free-sfx-vol1-riser-metallic`, `camera-charging`, `mechanical-keyboard`, `latex-glove-stretch`, `lens-adjustment` | semua format | kontrak SFX terukur di `skills/_bersama/storyboard-adegan` berlaku lintas format |
| `bg/` | registri latar | — | Format 4 tidak lagi memakai pustaka latar; pemakaian di format lain butuh keputusan Adryan |

Aturan umum: hanya aset berlisensi bersih yang tercatat per berkas
(path, source, license) di manifest episode dan di registri folder ini.
Aset tanpa catatan lisensi tidak dipakai.

Aset yang hanya dipakai satu format disalin ke
`styles/format-N/assets/` dan dicatat di manifest format itu.

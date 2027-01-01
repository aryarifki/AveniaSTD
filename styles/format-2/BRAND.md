# BRAND — Format 2 `poster-kinetik`

Panduan brand ini **hanya memuat fakta** dari
`styles/format-2/README.md` dan
`styles/format-2/skills/poster-editorial-kinetik/SKILL.md`. Tidak ada
identitas baru yang dikarang di sini.

## Identitas

- **Nomor format**: 2
- **Nama gaya**: poster-kinetik
- **Kanal**: jaritangan — psikologi uang, orang kedua.
- **Vonis**: LULUS, Adryan, 30 Desember 2026 23.44 WIB.
- **Pilot**: "Rahasia uang tidak bocor", 1080x1920, 30fps, 30 detik,
  tepat 900 frame, tanpa VO.
- **Janji visual**: poster editorial kinetik dengan satu kata kunci
  besar per beat, ruang negatif dominan, dan satu lingkaran oranye
  yang berpindah peran antar beat.

## Palet dan peran

| Hex | Peran | Larangan |
|---|---|---|
| `#f7f3ea` | latar putih tulang | bukan warna tinta atau aksen |
| `#141414` | tinta teks | bukan warna latar penuh |
| `#111111`–`#1a1a1a` | latar satu-satunya beat kontras penuh (maks 1 per video, `contrast_cut` pra-penutup) | dilarang jadi latar utama |
| `#ff5a00` | aksen oranye, tepat 1 elemen dominan per beat | lebih dari 1 elemen oranye dominan per beat dilarang |

Ruang negatif dominan `>= 45%` luas kanvas.

## Tipografi

| Font | Berkas | Lisensi | Peran |
|---|---|---|---|
| Anton | `../../assets/fonts/anton.woff2` | SIL OFL 1.1, Copyright 2020 The Anton Project Authors | kata kunci display, uppercase, `letter-spacing -1px..0px`, `line-height 0.96..1.02` |
| Playfair Display italic 700 | `../../assets/fonts/playfair-700i.woff2` | SIL OFL 1.1, Copyright 2017 The Playfair Display Project Authors, Reserved Font Name "Playfair Display" | aksen kontras, maks 2–3 beat per video |
| Plus Jakarta Sans 700 | `../../assets/fonts/jakarta-700.woff2` | SIL OFL 1.1, Copyright 2020 The Plus Jakarta Sans Project Authors | frasa pengantar dan sub-teks |
| Plus Jakarta Sans 800 | `../../assets/fonts/jakarta-800.woff2` | SIL OFL 1.1, Copyright 2020 The Plus Jakarta Sans Project Authors | badan tebal |

Wajib dimuat dari berkas lokal (`@font-face` lokal di HyperFrames). Fallback Arial
atau Georgia dilarang.

## Sistem visual

- Kanvas `1080x1920` @ `30fps`, HyperFrames native (DOM/SVG/Canvas + GSAP timeline ter-seek `hf-seek`).
- Zona aman teks: `x = 86..994`, `y = 260..1536` (`>= 260px` atas bebas
  HUD, `<= 1536px` bawah bebas caption).
- Maksimal 1 kata kunci besar per beat, maksimal 3 baris total, ruang
  sekitar teks `>= 80px`.
- Koreografi morph: subjek visual berbeda dan bermakna tiap beat,
  elemen lama bertransformasi ke elemen baru, garis lengkung tipis
  menghubungkan subjek–lingkaran–kata kunci.
- Penutup: blueprint (grid tipis `90px x 90px` `rgba(20,20,20,0.10)`).

## HUD dan elemen jangkar

HUD tetap, `parallax = 0.0`:

- **Barcode atas**: `x = 460..620` (`cx 0.50`, `w 0.15`), `y = 64..104`,
  `opacity 0.85`.
- **Label kanal di bawah barcode**: `JARITANGAN STUDIO`, horizontal,
  rata tengah (`cx 0.50`), `y = 112..136` tepat di bawah barcode,
  `18–22px`, `letter-spacing 6px`, `opacity 0.7`.
- **Label tepi vertikal dihapus**: `PSIKOLOGI UANG` dan label tepi kanan
  lama tidak dipakai lagi; teks kategori kanal hilang dari frame.
- **Orbital Bezier hairline arcs**: 1–2 garis, `stroke rgba(20,20,20,0.12)`,
  `strokeWidth 2px`, tanpa isi, lapisan latar `parallax 0.35`.

Jangkar: `anchor_element.wujud = "lingkaran"`, lingkaran oranye
`#ff5a00` yang berubah peran antar beat (latar subjek `r 220..300`,
cincin iris `stroke 6..12`, bola penanda `r 38..65`, geometri aksen).

## Zona, transisi, aksen

- **4 zona** (`composition_zone`): `A_teks_atas`, `B_teks_bawah`,
  `C_teks_tengah`, `D_split_diagonal`; tidak boleh sama 2 beat
  berurutan.
- **7 transisi** (`transition_out.type`, `5–12 frame`, tanpa
  crossfade): `zoom_portal` (10–12f), `split_curtain` (7–10f),
  `ring_iris` (5–8f), `slash_wipe` (6–8f), `contrast_cut` (8f),
  `flash_blur` (6–8f), `spill_wipe` (8–12f);
  tidak > 2 kali berturut-turut.
- **5 aksen kata kunci** (`keyword_accent`): `orange_text`,
  `caret_wipe`, `selection_box`, `tilted_pill`, `strikethrough_slash`;
  tidak > 2 kali berturut-turut.

## Kamera

- Satu gerakan bermotif per beat, tidak statis: `dolly_in`, `truck`,
  `tilt`, `pan`, `dolly_out`, `orbit_2d`.
- Parallax 4 lapisan bersama (`bg_far 0.35x`, `anchor_mid 0.75x`,
  `subject_fg 1.00x`, `hud_fixed 0.00x`).
- Urutan master "Gaji Naik, Gaya Ikut Naik": dolly-in, truck-kanan,
  tilt-naik, pan-kiri, dolly-out, orbit-2d, truck-kiri, dolly-in,
  pan-kanan, tilt-turun, orbit-2d, dolly-in, dolly-out.

## Suara

- VO Jaritangan: Orus (`gemini-3.8-flash-tts`), `125–140` kpm, jeda
  `0,85–1,00` detik; beat mengikuti alignment kata sebenarnya,
  toleransi kata kunci `<= 3 frame`.
- Tanpa caption karaoke/kalimat berjalan bakar.
- SFX mengikuti kontrak terukur lintas format di
  `skills/_bersama/storyboard-adegan`.

## Larangan bocor dari format lain

- Karakter koin/syal teal/latar navy Format 1 dilarang masuk poster.
- Dongker gradient, grid 90px, glow biru, kartu `#12233F` Format 4
  dilarang; Format 2 tidak memakai tema gelap data-science.
- Teknik dunia 3D realistis Format 5 dilarang ditempel ke sini.
- Lebih dari satu aksen oranye dominan per segmen; foto stok atau aset
  gaya kanal lain; label beat/segmen/nomor internal di teks layar;
  janji kaya; rekomendasi produk.
- Penyalinan aset, teks, atau brand video referensi.

## Skill yang mengikat format ini

- Skill gaya:
  `styles/format-2/skills/poster-editorial-kinetik/SKILL.md`
- Skill bersama: `skills/_bersama/gerak-hemat`,
  `skills/_bersama/prinsip-gerakan-kamera`,
  `skills/_bersama/narasi-panduan-singkat`,
  `skills/_bersama/storyboard-adegan`,
  `skills/_bersama/perancang-vo-narasi`,
  `skills/_bersama/pencari-perancang-konten`,
  `skills/_bersama/bedah-video-referensi` (metode)

## Pohon keputusan penempatan skill

Tiga pertanyaan, dijawab berurutan; satu "ya" cukup menahan skill di
level format.

1. Menyebut warna, font, HUD, atau jangkar khas satu format? Ya →
   skill per format.
2. Format lain rusak kalau aturan ini diterapkan padanya? Ya → skill
   per format.
3. Tetap masuk akal tanpa menyebut nama format? Tidak → skill per
   format. Ya → skill bersama.

Contoh dari format ini: barcode, `#ff5a00`, 7 transisi, 5 aksen, 4
zona → per format (skill ini). Angka frame gerak, rig kamera,
alignment VO, kontrak SFX → bersama. Gaya baru lahir lewat pilot dan
vonis mata Adryan.

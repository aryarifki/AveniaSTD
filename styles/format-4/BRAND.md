# BRAND — Format 4 `infografis-data`

Panduan brand ini **hanya memuat fakta** dari
`styles/format-4/README.md` dan
`styles/format-4/skills/infografis-data-kinetik/SKILL.md`. Tidak ada
identitas baru yang dikarang di sini.

## Identitas

- **Nomor format**: 4
- **Nama gaya**: infografis-data
- **Kanal**: jaritangan — psikologi uang, orang kedua.
- **Vonis**: LULUS, Adryan, 30 Desember 2026 23.44 WIB.
- **Pilot**: "jajan kecil jadi dana darurat", 1080x1920, 30fps,
  30 detik, tepat 900 frame, tanpa VO.
- **Janji visual**: data digambar sebagai adegan dinamis, bukan slide
  statis; angka konsisten dan bisa diaudit.

## Palet dan peran (pembaruan 1 Jan 2027)

Palet resmi Format 4 mengikuti referensi brand sheet `styles/format-4/assets/format4-brand-sheet.html` dan token CSS di `styles/format-4/kit/format4-theme.css` (menggantikan tema biru dongker `#0D2142` / `#12233F` sebelumnya):

| Warna | Kode | Peran | Larangan |
|---|---|---|---|
| Obsidian Base | `#1A0C12` | dasar latar gelap, kedalaman bayangan, teks di atas isian coral/peach solid | dilarang jadi warna teks di atas latar gelap |
| Burnt Crimson | `#6D261F` | midtone mesh latar & bayangan hangat kaca | dilarang jadi warna teks badan utama |
| Signal Coral | `#F15A3A` | **hanya teks besar** (`>= 24px` / `>= 18.66px bold`) di atas obsidian, border, bar, dan isian stempel (teks obsidian) | **dilarang untuk font kecil**; maksimal satu elemen coral dominan per beat |
| Warm Peach | `#FF9B77` | gradien cahaya, kicker/eyebrow dan label **hanya di atas obsidian/crimson** | **dilarang** di atas coral, peach, atau sheen terang; bukan latar penuh tanpa kedalaman gelap |
| Cream Highlight | `#FFE2D2` | teks utama dan nilai kontras tinggi di atas obsidian/crimson & pantulan spekular tepi kaca | dilarang jadi latar blok solid terang penuh |

- **Latar resmi**: `.f4-bg-mesh` (radial glow hangat `#1A0C12 → #6D261F → #F15A3A → #FF9B77`), tetap sepanjang video, ditambah grid `90px` halus beraksen liquid glass (`.f4-bg-grid`) dan vignette hangat (`.f4-bg-vignette`). **Glow mesh terang wajib digeser ke tepi/sudut di luar zona teks utama** (`x = 80..1000, y = 140..1650`), atau blok teks di atas mesh wajib diberi scrim obsidian (`.f4-text-scrim`).

### Kontras Font Wajib Format 4 (WCAG 2.1)

Ambang baca: **teks kecil `>= 4,5:1`**, **teks besar (`>= 24px` normal atau `>= 18,66px` bold) `>= 3,0:1`**.

Aturan mengikat:
1. **Teks utama & nilai**: wajib cream (`#FFE2D2`) di atas obsidian (`#1A0C12`) atau crimson (`#6D261F`). Kartu liquid glass wajib digelapkan lapisan obsidian **minimal 70%** (`--f4-glass-surface`: dasar `rgba(26,12,18,0.78–0.86)`).
2. **Kicker & label peach (`#FF9B77`)**: **hanya** di atas obsidian/crimson atau kartu kaca gelap (`>= 70%` obsidian); **dilarang** peach di atas coral, peach, atau sheen terang.
3. **Coral (`#F15A3A`)**: **hanya teks besar** di atas obsidian/kaca gelap atau warna border/bar; **dilarang** untuk font kecil.
4. **Stempel**: pilih salah satu — teks **cream** dengan **border coral** di **kaca gelap** (`.f4-stamp--dark`), **atau** teks **obsidian** di atas **isian coral/peach solid** (`.f4-stamp--coral` / `.f4-stamp--peach`).
5. **Glow mesh & scrim**: glow terang dijauhkan dari zona teks atau diberi `.f4-text-scrim` (`rgba(26,12,18,0.76)`).
6. **Watermark**: ukuran **`24px`**, warna cream (`#FFE2D2`) dengan **opacity `0,72`**.

| Kombinasi Resmi (Teks / Latar) | Rasio | Ambang | Status |
|---|---|---|---|
| Cream `#FFE2D2` / Obsidian `#1A0C12` | `15,44:1` | `4,5:1` | LOLOS |
| Cream `#FFE2D2` / Crimson `#6D261F` | `8,76:1` | `4,5:1` | LOLOS |
| Cream `#FFE2D2` / Kaca gelap 78% (di atas Crimson) | `12,34:1` | `4,5:1` | LOLOS |
| Cream `#FFE2D2` / Kaca gelap 78% (terburuk di atas Peach) | `8,58:1` | `4,5:1` | LOLOS |
| Peach `#FF9B77` / Obsidian `#1A0C12` | `9,23:1` | `4,5:1` | LOLOS |
| Peach `#FF9B77` / Crimson `#6D261F` | `5,24:1` | `4,5:1` | LOLOS |
| Peach `#FF9B77` / Kaca gelap 78% (terburuk di atas Peach) | `5,13:1` | `4,5:1` | LOLOS |
| Coral `#F15A3A` (teks besar) / Obsidian `#1A0C12` | `5,67:1` | `3,0:1` | LOLOS |
| Coral `#F15A3A` (teks besar) / Kaca gelap 78% (di atas Peach) | `3,15:1` | `3,0:1` | LOLOS |
| Stempel Cream `#FFE2D2` / Kaca gelap 82% border Coral | `9,43–13,70:1` | `4,5:1` | LOLOS |
| Stempel Obsidian `#1A0C12` / Isian Coral `#F15A3A` | `5,67:1` | `4,5:1` | LOLOS |
| Stempel Obsidian `#1A0C12` / Isian Peach `#FF9B77` | `9,23:1` | `4,5:1` | LOLOS |
| Watermark `24px` Cream `opacity 0,72` / Obsidian `#1A0C12` | `8,28:1` | `4,5:1` | LOLOS |
| ~~Peach / Coral atau Coral / Peach atau Coral / Cream~~ | `1,63–2,72:1` | — | **DILARANG** |

## Tipografi (3 font)

- **Font utama**: `Helvetica Neue` (Regular `400`, Medium `500`, Semibold `600`) untuk judul, subjudul, dan teks badan. *Catatan lisensi*: komersial — bila berkas `.woff2` berlisensi belum tersedia di repo, gunakan CSS stack fallback (`Inter`, `-apple-system`, `Segoe UI`, `Arial`).
- **Pendamping 01 (Editorial Accent)**: `Instrument Serif` (*italic*, SIL OFL 1.1) untuk penekanan kata kunci emosional dan simpulan reflektif di dalam headline.
- **Pendamping 02 (Data & Tabular)**: `JetBrains Mono` (`tabular-nums`, SIL OFL 1.1) untuk angka Rupiah format Indonesia (`Rp4.800.000`), kode hex, metrik, sumbu grafik, dan label sumber agar sejajar presisi saat bergerak.

## Sistem visual & Liquid Glass UI (Wajib)

**Aturan wajib**: setiap **grid** dan **ilustrasi/diagram** yang muncul di Format 4 wajib memiliki aksen **liquid glass** (mengikuti 6 prinsip di `format4-brand-sheet.html`):

1. **Transparency** — permukaan kaca gelap berlapis obsidian **>= 70%** (`rgba(26,12,18,0.78–0.86)`) dengan tepi spekular tipis (`rgba(255,226,210,0.34)`).
2. **Blur** — pemisahan visual jelas lewat `backdrop-filter: blur(22px) saturate(145%)` (`.f4-glass-card`, `.f4-glass-pill`).
3. **Depth** — hierarki bidang lewat inset highlight (`inset 0 1.5px 0 rgba(255,226,210,0.42)`) dan bayangan hangat.
4. **Light** — pantulan sudut dan kilau diagonal tipis (`<= 0,06–0,08` di area teks agar tidak menurunkan kontras), serta aksen bola kaca spekular (`.f4-glass-orb`) dengan kaustik coral.
5. **Layering** — plat kaca bertumpuk/tumpang tindih (`.f4-glass-plate`), badge nomor bulat (`.f4-glass-badge-num`), dan batang data kaca (`.f4-glass-bar`).
6. **Motion** — transisi halus natural mengikuti easing liquid (`cubic-bezier(0.22, 1, 0.36, 1)`) atau kurva GSAP bersih.

- Zona aman teks: `x = 80..1000`, `y = 140..1650`.
- Variasi antar beat datang dari infografis hidupnya, bukan pergantian background.
- Label "Contoh ilustrasi, bukan data survei" wajib tampil di segmen data.

## Diagram hidup per beat

- Batang hari/bulan kaca (`.f4-glass-bar`) masuk stagger `2–4 frame`.
- Garis akumulasi naik; toples terisi 12 lapisan; penghitung angka (`JetBrains Mono`, `tabular-nums`) bergerak lalu berhenti di nilai final.
- Minimal 1 beat diam `>= 45 frame` sesudah angka final.
- Contoh angka pilot: Rp20.000/hari x 20 hari = Rp400.000/bulan x 12 = Rp4.800.000/tahun.

## HUD dan elemen jangkar

- HUD tetap: label sumber (`.f4-glass-pill`), watermark kanal **`24px` cream `opacity: 0,72`** (`.f4-watermark`), `parallax = 0.0`.
- `anchor_element.wujud`: kartu data liquid glass (`.f4-glass-card`) atau glow radial hangat.
- Tidak memakai barcode atau label tepi vertikal Format 2.

## Zona, transisi, aksen

- **4 zona** (`composition_zone`): `kartu_atas_teks_bawah`,
  `teks_atas_kartu_bawah`, `angka_tengah`, `split_data_teks`;
  bergantian, tidak sama 2 beat berurutan.
- **4 transisi** (`transition_out.type`): `crossfade_lembut`
  (`14–21 frame`; satu-satunya izin crossfade di repo, karena data
  berganti nilai bukan berganti panggung), `geser_kartu`, `grid_wipe`,
  `glow_iris`.
- **4 aksen** (`keyword_accent`): `angka_besar_coral`,
  `label_sumber_pil`, `garis_naik_coral`, `sorotan_kartu`.

## Kamera

- `dolly_in` halus, `truck` mengikuti arah data naik, `hold` hanya pada
  beat diam.
- Lapisan gaya ini: `bg_far` gradient + grid + glow `0.35x`;
  `anchor_mid` kartu + titik data `0.75x`; `subject_fg` angka/diagram
  `1.00x`; `hud_fixed` label sumber `0.00x`.

## Suara

- VO Jaritangan: Orus (`gemini-3.8-flash-tts`), `125–140` kpm, jeda
  `0,85–1,00` detik.
- SFX mengikuti kontrak terukur lintas format di
  `skills/_bersama/storyboard-adegan` (`naik.wav` untuk data naik,
  `koin.wav` untuk angka uang).
- Tanpa caption karaoke bakar.

## Larangan bocor dari format lain

- Palet putih tulang, satu oranye `#ff5a00`, lingkaran oranye jangkar,
  barcode, 7 transisi Format 2 dilarang di sini.
- Karakter koin/syal teal/latar navy Format 1 dilarang masuk kartu data.
- Teknik dunia 3D realistis Format 5 dilarang ditempel ke sini.
- Data contoh dilarang diklaim sebagai data survei atau fakta lapangan;
  label sumber wajib.
- Infografis statis tanpa gerak data; label beat/segmen internal; janji
  kaya; rekomendasi produk.

## Skill yang mengikat format ini

- Skill gaya:
  `styles/format-4/skills/infografis-data-kinetik/SKILL.md`
- Karakter (bila muncul): `styles/format-1/skills/animasi-karakter-bergerak/SKILL.md`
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

Contoh dari format ini: gradient dongker, grid 90px, kartu `#12233F`,
`crossfade_lembut 14–21 frame`, label sumber → per format. Angka frame
gerak, rig kamera, alignment VO, kontrak SFX → bersama. Gaya baru
lahir lewat pilot dan vonis mata Adryan.

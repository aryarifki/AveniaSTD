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

## Palet dan peran

| Warna | Peran | Larangan |
|---|---|---|
| `linear-gradient(160deg,#0D2142,#0A1834 / #0A1628,#06101F)` | satu latar dongker tetap sepanjang video | dilarang berganti background per beat; dilarang pustaka latar per beat |
| `rgba(56,189,248,0.10)` | grid data halus `90px`, bergeser pelan | dilarang jadi warna teks |
| glow radial biru | cahaya bernapas di latar | dilarang jadi aksen utama per beat |
| `#12233F` | kartu panggung angka/diagram | dilarang jadi latar penuh |
| coral | satu aksen per beat | lebih dari satu aksen coral dominan dilarang |
| kuning koin | aksen nilai uang | bukan warna teks badan |
| teks terang | kontras tinggi di atas dongker | bukan teks gelap di atas dongker |

README gaya juga menyebut "latar hijau tua dalam #0c2b26, aksen kuning
koin, krem, satu aksen coral" sebagai ciri pilot tahap 1; seksi
"Koreksi background" (31 Des 2026) menetapkan dongker gradient sebagai
aturan yang berlaku. Dua catatan itu dibiarkan apa adanya di README
gaya; yang mengikat adalah aturan koreksi.

## Tipografi

- **Custom font**: belum dipilih (antrean perkaya vonis Adryan 30 Des
  2026); masuk hanya dengan lisensi tercatat per berkas.
- Angka: format Indonesia dengan titik ribuan (`Rp4.800.000`), ukuran
  besar, satu angka utama per beat.
- Font bersama `assets/fonts/` belum ditetapkan untuk format ini.

## Sistem visual

- Grid data halus `90px`, glow radial biru bernapas, titik data
  paralaks berdrift lambat, scrim dongker dan vignette supaya teks
  tetap kontras tinggi.
- Zona aman teks: `x = 80..1000`, `y = 140..1650`.
- Variasi antar beat datang dari infografis hidupnya, bukan
  pergantian background.
- Label "Contoh ilustrasi, bukan data survei" wajib tampil di segmen
  data.

## Diagram hidup per beat

- Batang hari/bulan masuk stagger `2–4 frame`.
- Garis akumulasi naik; toples terisi 12 lapisan; penghitung angka
  bergerak lalu berhenti di nilai final.
- Minimal 1 beat diam `>= 45 frame` sesudah angka final.
- Contoh angka pilot: Rp20.000/hari x 20 hari = Rp400.000/bulan x 12
  = Rp4.800.000/tahun.

## HUD dan elemen jangkar

- HUD tetap: label sumber dan label kanal bila ada, `parallax = 0.0`.
- `anchor_element.wujud`: kartu data `#12233F` atau glow radial.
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
- Dunia 3D realistis `#121418` + lime `#c6f367` kandidat Format 5
  dilarang ditempel ke sini.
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

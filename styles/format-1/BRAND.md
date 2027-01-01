# BRAND — Format 1 `karakter`

Panduan brand ini **hanya memuat fakta** dari
`styles/format-1/README.md` dan
`styles/format-1/skills/animasi-karakter-bergerak/SKILL.md`. Tidak ada
identitas baru yang dikarang di sini; kalau dua berkas itu berubah,
berkas ini ikut berubah.

## Identitas

- **Nomor format**: 1
- **Nama gaya**: karakter
- **Kanal**: jaritangan — psikologi uang, orang kedua, hangat dan
  menusuk pelan, contoh dompet sehari-hari.
- **Vonis**: LULUS, Adryan, 30 Desember 2026 23.44 WIB.
- **Pilot**: "Gaji Masuk, Kok Cepat Habis?", 1080x1920, 30fps, 30 detik,
  tepat 900 frame, tanpa VO.
- **Janji visual**: karakter baru dari primitif SVG/DOM HyperFrames yang konsisten di
  semua segmen — bukan maskot atau aset kanal lama.

## Palet dan peran

| Warna | Peran | Larangan |
|---|---|---|
| krem/kuning koin | badan karakter | bukan warna latar |
| teal | syal karakter | bukan warna teks atau aksen data |
| navy dalam | latar, tanah, koin-koin | bukan warna karakter |

Angka hex persis tidak tercatat di README gaya maupun skill gaya;
belum ada palet hex resmi untuk format ini. Jangan mengarang hex di
sini — kalau butuh terkunci, putuskan di README gaya lalu salin.

## Tipografi

- **Custom font**: belum dipilih (antrean perkaya vonis Adryan 30 Des
  2026). Font hanya masuk dengan lisensi tercatat per berkas di
  registri aset, sesudah vonis mata Adryan pada sampel.
- Font bersama yang tersedia di `assets/fonts/` (Anton, Playfair
  Display italic, Plus Jakarta Sans) belum ditetapkan untuk format ini.

## Sistem visual

- Karakter dibangun dari primitif SVG/DOM HyperFrames: badan bulat krem/kuning koin,
  mata besar, pipi, antena berujung bintang kecil, lengan/kaki kapsul,
  syal teal.
- Latar navy dalam, tanah, koin-koin.
- Zona aman teks: `x 80–1000`, `y 140–1650`.
- Delapan prinsip karakter tercatat per segmen: anticipation, arcs,
  staging, exaggeration, secondary action, smear frame, timing, moving
  hold.

## HUD dan elemen jangkar

- Tidak ada HUD tetap yang ditetapkan untuk format ini.
- Jangkar komposisi (`anchor_element`) format ini: tanah/latar navy
  sebagai panggung (lihat tabel lapisan di
  `skills/_bersama/prinsip-gerakan-kamera`).

## Kamera

- `dolly_in` dan `dolly_out` dipakai di pilot.
- Rig 4 lapisan bersama: `bg_far 0.35x`, `anchor_mid 0.75x`,
  `subject_fg 1.00x`, `hud_fixed 0.00x`.

## Suara

- VO Jaritangan: Orus (`gemini-3.8-flash-tts`), `125–140` kata per
  menit, jeda antar kalimat `0,85–1,00` detik, jalur
  `tools/vo-gemini.py`.
- Tanpa caption karaoke bakar kecuali Adryan meminta untuk episode itu.

## Larangan bocor dari format lain

- HUD barcode dan label tepi vertikal Format 2 dilarang di sini.
- Palet putih tulang + satu oranye jenuh `#ff5a00` milik Format 2.
- Dongker gradient `#0D2142→#06101F`, grid 90px, kartu `#12233F`,
  glow biru milik Format 4.
- Teknik dunia 3D realistis (Format 5) dilarang di sini.
- Maskot atau aset kanal lama dilarang; karakter wajib baru dari
  primitif SVG/DOM HyperFrames.
- Label internal, nomor segmen, nama prinsip, istilah produksi dilarang
  tampil di layar.
- Janji kaya, rekomendasi produk, sinyal beli/jual dilarang.

## Skill yang mengikat format ini

- Skill gaya: `styles/format-1/skills/animasi-karakter-bergerak/SKILL.md`
- Skill bersama: `skills/_bersama/gerak-hemat`,
  `skills/_bersama/prinsip-gerakan-kamera`,
  `skills/_bersama/narasi-panduan-singkat`,
  `skills/_bersama/storyboard-adegan`,
  `skills/_bersama/perancang-vo-narasi`,
  `skills/_bersama/pencari-perancang-konten`
- Metode bedah referensi: `skills/_bersama/bedah-video-referensi`

## Pohon keputusan penempatan skill

Tiga pertanyaan, dijawab berurutan. Satu jawaban "ya" sudah cukup
untuk menahan skill di level format.

1. **Apakah skill ini menyebut warna, font, HUD, atau jangkar yang
   khas satu format?** Ya → skill per format
   (`styles/format-N/skills/`).
2. **Apakah format lain rusak kalau aturan ini diterapkan padanya?**
   Ya → skill per format.
3. **Apakah aturan ini tetap masuk akal tanpa menyebut nama format
   mana pun?** Tidak → skill per format. Ya → skill bersama
   (`skills/_bersama/`).

Contoh hasil: palet dan HUD → per format; angka frame gerak, rig
kamera, alignment VO, kontrak SFX → bersama.

Gaya baru (termasuk varian visual baru) lahir lewat pilot dan vonis
mata Adryan; tidak ada gaya yang masuk lewat penambahan aturan ke
skill yang sudah ada.

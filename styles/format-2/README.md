# Gaya Poster Kinetik — jaritangan

> **Format 2** · kanal `jaritangan` · gaya `poster-kinetik`
> Folder `styles/format-2/` · skill gaya `skills/poster-editorial-kinetik/` · brand `BRAND.md`

**Vonis: LULUS**, Adryan, 30 Desember 2026 23.44 WIB.

## Rujukan pilot

- Scene contoh tidak disimpan di repo (keputusan Adryan 31 Des 2026).
- Pilot: "Rahasia uang tidak bocor", 1080x1920, 30fps, 30 detik,
  tepat 900 frame, tanpa VO.
- Skill dipakai: `poster-editorial-kinetik`
  (`skills/poster-editorial-kinetik/SKILL.md` di folder gaya ini),
  `gerak-hemat`, `narasi-panduan-singkat`.

## Ciri gaya (dari brief pilot)

- Putih tulang, hitam, satu oranye jenuh. Satu lingkaran oranye jangkar
  berpindah antar segmen lewat arcs dengan anticipation menyusut sebelum
  pindah. Barcode kecil, label kanal di bawah barcode, penutup blueprint.
- Hook rahasia + janji jumlah dibayar poin bernomor, kata kunci besar per
  segmen (BOCOR, PERTAMA, RUPIAH, 10 MENIT, SADARNYA), simpulan
  bukan-X-tapi-Y.
- Easing, stagger kata dan elemen, satu gerak utama per segmen, beat diam
  ditahan sesudah gerak selesai. Metafora primitif hitam-putih dibuat
  sendiri.

## Aturan terkunci dari pilot

- Lebih dari satu aksen oranye dominan per segmen dilarang.
- Foto stok atau aset gaya kanal lain dilarang; metafora dibuat sendiri.
- Label beat, segmen, nomor internal dilarang di teks layar.
- Janji kaya atau rekomendasi produk dilarang.
- Brief terukur lulus preflight sebelum render; QC angka sesudah render.

## Antrean perkaya (vonis Adryan 30 Des 2026)

- Custom font: belum dipilih. Font masuk hanya dengan lisensi tercatat
  per berkas di registri aset, vonis mata Adryan pada sampel.
- Animasi transisi antar beat: belum dirancang. Dirancang memakai
  `prinsip-gerakan-kamera` dan `gerak-hemat`, lingkaran jangkar sebagai
  benang merah transisi, sampel sebelum render penuh.

## Aturan perkaya gerak dan penempatan (audit banding 31 Des 2026)

Teguran Adryan: penempatan visual, variasi animasi keluar-masuk, dan
visual poster-kinetik masih kaku, belum secair dan sekaya Format 2
repo Wealthnest. Audit banding master "Gaji Naik, Gaya Ikut Naik"
lawan kit kinetik Format 2 Wealthnest (tekniknya diambil, aset, teks,
dan gaya persisnya tidak):

- Temuan kita: semua elemen masuk satu jurus (naik + pudar), semua
  beat keluar satu jurus (pudar grup), kata pengantar stagger satu
  arah, kata kunci selalu skala dari bawah, teks selalu kiri-bawah
  pada top yang sama, visual selalu tengah, satu-satunya gerak antar
  beat lingkaran jangkar. Frame tenang monoton.
- Temuan pembanding: tujuh mode masuk kata (pop overshoot, rise/drop
  blur, slide kiri/kanan blur, wipe blok aksen, pudar), sepuluh
  varian masuk elemen (pop, naik, kiri, kanan, diagonal, putar, zoom,
  jatuh), enam jurus keluar serah-terima (susut naik, susut jatuh,
  geser kiri, geser kanan, susut dasar, susut hilang) dengan
  desaturasi dan blur, retensi konteks menyusut-mengabu, tangga tipe
  pahlawan/besar/standar, penempatan teks bervariasi atas/tengah/
  kanan, lapisan pendukung keluar searah blok teksnya.

Aturan perkaya yang mengikat gaya ini:

- Mode masuk kata dirotasi di dalam satu baris; kata kunci masuk
  bergantian arah antar beat dan boleh didahului wipe blok oranye
  (teks di atas blok memakai warna pasangan terang).
- Mode masuk elemen visual dirotasi antar elemen dan beat; dua beat
  berurutan tidak berbagi arah masuk dominan yang sama.
- Keluar beat memakai jurus serah-terima dirotasi enam jurus, dua
  beat berurutan tidak sama; keluar di jeda akhir beat menyusut +
  desaturasi + blur ringan, hilang sebelum beat berikut mapan.
  Lapisan pendukung keluar sekeluarga arah dengan bloknya.
- Penempatan teks dan visual tidak monoton satu titik: top, skala
  kata kunci, dan posisi visual bervariasi antar beat mengikuti
  ruang negatif, tetap di zona aman dan satu fokus per beat.
- Lapisan pendukung hidup: cincin putus-putus mengelilingi jangkar
  berputar pelan, titik/tanda parallax bergerak lambat di latar,
  elemen lama boleh menjadi elemen baru antar beat (batang, toples,
  koin yang sama berlanjut) supaya transisi cair, bukan potong.
- Lingkaran oranye jangkar tetap ciri gaya dan benang merah; satu
  aksen oranye dominan per beat tetap berlaku, wipe kata kunci
  dihitung aksen beat itu.

## Keputusan font (Adryan, 31 Des 2026)

Font disamakan dengan Format 2 Wealthnest: Anton untuk kata kunci
display, Playfair Display italic untuk aksen simpulan, Plus Jakarta
Sans 700/800 untuk frasa pengantar dan badan. Ketiganya SIL OFL 1.1,
tercatat per berkas di `assets/fonts/README.md`. Tampilan teks tetap
poster-kinetik AveniaSTD yang lega, satu kata kunci besar per beat
dan ruang negatif besar; typography caption Format 2 yang penuh dan
sesak tidak diikuti. Antrean custom font di atas tertutup oleh
keputusan ini.

## Koreografi morph referensi @saungmedia (audit 31 Des 2026)

Teguran Adryan: transisi elemen dan perpindahan frame masih kaku,
animasi, peletakan elemen, dan font tidak sedinamis video referensi
@saungmedia, padahal video itu yang dibedah menjadi skill
`poster-editorial-kinetik`. Audit jujur: skill awal menangkap sistem
visualnya (putih tulang, hitam, satu oranye, lingkaran jangkar,
barcode, label vertikal, kata kunci per beat, penutup blueprint),
tetapi koreografi geraknya tidak ikut tertangkap utuh dan tidak
diterapkan di master. Koreografi hidup di gaya kanal ini; enam skill
awal tidak diubah.

Yang hilang di master sebelum koreksi: elemen keluar sebagai grup
pudar/susut lalu elemen baru masuk dari nol, bukan berubah bentuk
jadi elemen berikutnya; subjek visual berulang keluarga yang sama
(toples/kartu/batang) dan selalu di tengah; lingkaran oranye hanya
berpindah posisi, tidak bertransformasi fungsi; teks selalu
kiri-bawah ukuran tetap; tidak ada garis lengkung penghubung antar
elemen dan kata; ritme kata hanya stagger masuk, kata tidak
berpindah posisi/ukuran mengikuti ucapan.

Koreografi yang mengikat gaya ini:

- Tiap beat subjek visual berbeda dan bermakna dari kalimatnya
  (kolase/metafora primitif kode sendiri), bukan satu keluarga
  elemen diulang. Subjek berganti tiap beat.
- Transisi antar beat adalah morph: elemen lama bergerak, berputar,
  dan berubah skala/bentuk menuju posisi dan wujud elemen baru,
  elemen baru lahir dari keadaan akhir elemen lama. Pudar grup
  sebagai transisi utama dilarang.
- Lingkaran oranye bertransformasi fungsi antar beat: jangkar latar,
  bola kecil penunjuk, diagram lingkaran/pie, cincin, pegas/jejak
  gerak, sorotan. Ia benang merah yang berubah peran, bukan dekorasi
  yang hanya bergeser.
- Teks dinamis per kata: frasa pengantar dan kata kunci berpindah
  posisi, ukuran, dan arah masuk antar beat mengikuti ucapan dan
  ruang negatif; font display/aksen/badan dipakai bergantian peran
  (kata kunci Anton besar, aksen Playfair italic, pengantar Plus
  Jakarta Sans), tetap lega satu kata kunci dominan per beat.
- Garis lengkung penghubung tipis menghubungkan subjek, lingkaran,
  dan kata kunci, digambar mengikuti gerak beat.
- Barcode dan label kanal di bawah barcode tetap sebagai penanda seri;
  penutup blueprint. Tanpa caption karaoke.

## Gerakan kamera mengalir (teguran Adryan 31 Des 2026)

Kamera tidak statis: satu gerakan bermotif per beat memakai
prinsip-gerakan-kamera (dolly in/out, truck, pan, tilt, orbit 2D),
easing masuk-keluar, kecepatan mengikuti tempo narasi beat,
parallax antar lapisan (latar bergerak lebih lambat dari subjek dan
teks), kamera mengalir mengikuti subjek dan kata kunci. Nama
gerakan per beat dicatat di storyboard/scene. Urutan master
"Gaji Naik, Gaya Ikut Naik": dolly-in, truck-kanan, tilt-naik,
pan-kiri, dolly-out, orbit-2d, truck-kiri, dolly-in, pan-kanan,
tilt-turun, orbit-2d, dolly-in, dolly-out.

## Perkaya Format 2 dari bedah @kokoh_cheng (31 Des 2026)
Referensi `kokoh_cheng` (720x1280, 30fps, 89,8s, 2694 frame) dibedah
dengan `bedah-video-referensi`. Diambil sistemnya, bukan isi, teks,
logo, atau paletnya; palet tetap Format 2 (`#f7f3ea`, `#141414`,
`#ff5a00`). Yang masuk:
- **Label kanal pindah**: `JARITANGAN STUDIO` horizontal tepat di bawah
  barcode (`cx 0.50`, `y = 112..136`); label tepi vertikal kiri/kanan
  dihapus, `PSIKOLOGI UANG` tidak lagi tampil di frame.
- **2 transisi baru** (total 7): `flash_blur` (6–8f, kilat terang +
  zoom blur) dan `spill_wipe` (8–12f, bidang oranye naik dari bawah
  bertepi gelombang). Keduanya memakai `#ff5a00` dan dihitung satu
  aksen oranye beat itu.
- **Penghitung angka dan efek gerak ringan** masuk ke skill bersama
  `gerak-hemat` (seksi 4–5): count-up 8–14 frame berhenti di nilai
  final, blur hanya di jendela transisi, glow hanya di titik potong.
- **Potong antar-bab menempel beat audio** masuk `gerak-hemat` seksi 3.
Yang sengaja tidak diambil: palet `#f2f2f2/#09060a/#c60d2a`, grid 60px,
watermark lingkaran, HUD bab `XX / 05` dan arc progres, logo kanan atas.

# Brief — Master Tahap 1 Poster Kinetik: Dana Darurat Mulai dari Satu Hari

- Kanal: jaritangan · Akun: instagram-jaritangan.studio · Gaya: poster-editorial-kinetik (Format 2, gaya resmi `poster-kinetik`)
- Templat gaya: `scenes/pilot-tahap1/poster-kinetik/`; topik dana darurat, berbeda dari pilot.
- Janji hook: dana darurat bisa dimulai dari biaya satu hari, tanpa menunggu langsung besar.
- Perubahan penonton: dari merasa dana darurat harus langsung besar sehingga tidak pernah mulai, menjadi berani mulai dari biaya satu hari dan mengulanginya tiap gajian.

## Spesifikasi persis

- Resolusi: 1080x1920 · fps: 30
- Durasi target: 30 detik = tepat 900 frame (6 beat x 5 detik)
- Audio: sample rate 48000 Hz, tepat 1440000 sampel per kanal pada brief;
  master visual tahap ini TANPA VO/audio, jadi QC-AUDIO gagal diharapkan
  dan dilaporkan apa adanya, tanpa trek diam tambahan.
- Suara VO: Orus, digenerate induk dari kontrak berkas di `00_plan/`
  (`teks-ucap.txt` + `catatan-pengarahan.md` terpisah). Backsound: tidak
  ada pada tahap ini.

## Segmen

| Mulai | Akhir | Kalimat narasi | Kata kunci | Prinsip gerak |
|---|---|---|---|---|
| 0 | 5 | Dana darurat tidak harus langsung besar. | BESAR | easing, arcs |
| 5 | 10 | Mulai saja dari biaya satu hari. | SATU HARI | easing, stagger |
| 10 | 15 | Sisihkan kecil, tapi jangan disentuh. | JANGAN DISENTUH | anticipation, beat-diam |
| 15 | 20 | Ulangi tiap gajian, tanpa menunggu sisa. | TIAP GAJIAN | stagger, arcs |
| 20 | 25 | Yang kecil dan rutin akan menumpuk. | MENUMPUK | stagger, easing |
| 25 | 30 | Tenang itu dibangun, bukan ditunggu. | DIBANGUN | stagger, beat-diam |

Satu lingkaran oranye jangkar berpindah antar segmen lewat arcs dengan
anticipation menyusut sebelum pindah. Putih tulang/hitam/oranye saja.
Satu gerak utama per segmen, kata muncul stagger, masa diam ditahan
sesudah gerak selesai. Metafora primitif hitam-putih dibuat sendiri:
toples dana, cincin target kosong, kotak kalender satu hari, tanda
larangan, koin masuk toples, tumpukan koin, blok bata penutup blueprint.

Contoh ilustrasi hitungan (kartu ide, tidak tampil sebagai patokan di
teks layar): biaya harian Rp50.000 x 30 hari = Rp1.500.000 target awal.

## Larangan eksplisit

- Janji kaya atau rekomendasi produk.
- Label beat, segmen, atau nomor internal di teks layar.
- Lebih dari satu aksen oranye dominan per segmen.
- Foto stok atau aset gaya kanal lain.
- Angka contoh ilustrasi ditampilkan sebagai patokan wajib di teks layar.
- Catatan pengarahan ikut terkirim sebagai teks ucap VO.

## Aset dan lisensi

| Berkas | Sumber | Lisensi |
|---|---|---|
| dibuat-di-raea | dibuat-sendiri | milik sendiri |

## Kriteria verifikasi akhir

- Jumlah frame persis 900, resolusi 1080x1920, 30 fps.
- QC-AUDIO gagal diharapkan karena master visual tanpa audio pada tahap
  ini; laporkan apa adanya. VO Orus menyusul dari induk.
- Keyframe tiap segmen diperiksa mata, teks layar bersih label internal.
- Beat diam memang dirancang; freezedetect dilaporkan apa adanya.
- Status mesin (preflight/QC) terpisah dari status persetujuan Adryan
  (`PENDING` sampai vonis mata/telinga masuk).

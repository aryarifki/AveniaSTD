# Aturan Terkunci

Aturan produksi yang masih berlaku, dibawa sebagai data konfigurasi.
Sumber: catatan produksi Adryan (MEMORY.md per 30 Des 2026). Mengubah
aturan di sini butuh keputusan Adryan; analisis cakupan dulu (satu/beberapa/
semua kanal), jangan bocorkan aturan satu kanal ke kanal lain.

Delapan kanal: Jaritangan, Berkas Warga, Mesin Bantu, Meja Pikiran,
Anatomi Pasar, Pintu Sunyi, Arsip Waktu, Format 3.

## VO

- Model: gemini-3.8-flash-lite-tts. Satu generate langsung kirim tanpa
  audit, Adryan menyetujui atau menolak; telinga Adryan satu-satunya penilai.
  ElevenLabs ditolak.
- Suara per kanal: Jaritangan Orus; Berkas Warga Kore (terkunci sejak
  ep03); Mesin Bantu Achird (tercatat ep3); Meja Pikiran Sulafat;
  Anatomi Pasar Rasalgethi (terkunci); Pintu Sunyi Algieba; Arsip Waktu
  Orus (bawaan); Format 3 Sulafat, sekali take, kloning suara dilarang.
- Hukum jeda VO universal (dikunci 2026-12-15, Jaritangan+Vexy): dari
  alignment kata sebenarnya sebelum vonis/render, pembuka +0,70 detik,
  batas kalimat/bagian +0,45, sebelum penutup +0,65 di atas jeda alami,
  tanpa time-stretch. Take tanpa jeda bukan kandidat final.
- QC awal VO: kata pertama persis kalimat pertama naskah, tanpa sisa
  director's notes.

## Posting

- Posting serentak Instagram+Facebook (dikunci 2026-12-18, Jaritangan dan
  Format 3 di repo ini): satu crosspost, verifikasi dua permukaan,
  laporkan dua URL; susulan Page hanya bila crosspost terbukti tidak
  tembus. Unggahan IG lewat konektor tidak menembus crosspost, manual
  lewat aplikasi menembus; jangan klaim serentak tanpa dua URL.
- Hashtag 3-5 tertarget (IG/FB/TikTok maks 5, YouTube 2-3).

## Visual

- Intro hanya Vexy (8 detik, mulai episode kedua, video pertama tidak
  diubah); Jaritangan tanpa intro.
- Watermark kanan atas logo kecil + nama channel, tujuh kanal Vexy+
  Jaritangan mulai produksi sesudah vonis 2026-12-17.
- Teks layar hanya teks penonton; label beat/adegan/berkas/istilah
  produksi dilarang di frame termasuk transisi; audit mata sebelum
  render penuh.
- Clickbait jujur; tanpa kata "Selanjutnya" di transisi; vonis sampel
  bukan persetujuan cacat. Stok bebas lisensi hanya niche Sejarah;
  niche lain dilarang PPT/statis, animasi dinamis per beat, hening+masuk
  lembut sesudah intro/transisi.
- Pola ruanganpsikologi (Jaritangan, Format 3, enam niche Vexy): hook
  2 detik, label konsep, daftar bernomor, save-bait+gantungan seri, CTA
  komen satu kata, janji seri; tolak manipulasi/klaim tanpa jangkar;
  satu ajakan simpan; aturan visual terkunci menang.

## Audio

- Backsound Jaritangan/Vexy generate flowmusic.app per video, dinamis
  per bab; tidak cocok generate baru. Khusus semua niche Vexy (dikunci
  2026-12-21, Jaritangan tidak): backsound wajib tegang mengacak emosi,
  aset Flow dulu lalu generate baru, teks VO disesuaikan sebelum generate.
- Musik Vox dihapus, jangan pakai.
- SFX tayang wajib lisensi bersih tercatat per berkas, CC0 utama.

## Render

- Mesin: RAEA terpin (mulai 0.3.0). InstaBox pekerja resmi, VM cadangan,
  deb-arya hanya perintah eksplisit (dan raea tidak punya build Linux
  ARM64, jadi deb-arya tertutup untuk render raea).
- Keluaran raea di-encode ulang ffmpeg ke master final (CRF terkendali)
  sampai saklar encoder raea terbukti; ukuran berkas masuk QC.
- Sebelum render penuh: buka pilot lulus niche itu, cek warisan aturan,
  sampel 30 detik, preflight lulus. QC pasca-render: freezedetect +
  teks/caption/stok.

## Khas kanal

- Jaritangan: kanal psikologi uang, logo sidik jari. Gaya semua kanal
  dirombak total besar-besaran atas keputusan Adryan 30 Desember 2026:
  Format 1 Maskot / 2 Kinetik / 4 Infografis Data Dinamis dan 62 gaya
  Vexy adalah warisan lama yang gugur, bukan sistem aktif dan bukan
  templat; sistem gaya baru menunggu Adryan, gaya baru masuk hanya
  sesudah pilot lulus vonis matanya. Pra-produksi Gemini web/app
  kecuali Adryan memerintahkan GRIM menulis langsung; wajib jangkar
  terverifikasi, sisanya PERLU VERIFIKASI GRIM.
- Berkas Warga: membahas masalah dan alur hukum penyelidikan sampai
  keputusan hakim, bukan berkas/dokumen.
- Mesin Bantu: Android+AI, tolak menyempit.
- Format 3: orang pertama, roasting frontal bertegangan bingkai besar
  di awal, VO vonis dulu baru render, serang logika bukan orang,
  boneka panel berhenti khusus Format 3.

---
name: perancang-vo-narasi
description: Merancang narasi dan VO dua kanal AveniaSTD, jaritangan psikologi uang dan format3 satir orang pertama. Naskah per beat selaras brief terukur, kontrak berkas teks ucap dan catatan pengarahan terpisah, teknik sambung jeda anti klik, alignment kata, status mesin terpisah dari vonis telinga Adryan. Dipakai di workflow 01-02 sesudah kartu ide disetujui.
---

# Perancang VO dan Narasi

Basis rancangan: struktur agent lain yang dibandingkan 30 Desember
2026, dibersihkan atas keputusan Adryan 31 Desember 2026 menjadi dua
kanal dan tanpa aturan produksi lama. Suara VO jaritangan: Orus
(Gemini TTS), diputuskan Adryan 31 Desember 2026 memakai suara
jaritangan sebelumnya. Suara format3 belum dipilih; generate VO
format3 menunggu vonis suara Adryan dan, bila berbayar, persetujuan
biayanya.

## Profil narasi dua kanal

Kerangka bersama hanya tulangnya: janji hook dibayar isi, satu
kalimat satu beat, kata kunci dipegang. Suara, sudut pandang, tempo,
dan kosakata per kanal berbeda.

| Kanal | Profil | Pola hook |
|---|---|---|
| jaritangan | Psikologi uang, orang kedua, hangat dan menusuk pelan | Masalah yang terasa di kantong, janji jumlah atau tesis bukan-X-tapi-Y |
| format3 | Orang pertama, satir roasting frontal bertegangan | Bingkai besar di awal, klaim asli dibedah logikanya |

Struktur panduan singkat mengikuti skill narasi-panduan-singkat.
Klaim `PERLU VERIFIKASI` dari kartu ide tidak masuk naskah; data
contoh ilustrasi disebut sebagai contoh.

## Kontrak berkas

Di artifact episode, workflow 01-02:

- `00_plan/naskah-beat.json`: naskah terstruktur per beat, selaras
  segmen brief terukur: id beat, rentang detik, kalimat ucap, kata
  kunci, maksud beat.
- `00_plan/teks-ucap.txt`: hanya kata yang diucapkan, persis urutan
  naskah. Ini satu-satunya masukan teks ke generate VO.
- `00_plan/catatan-pengarahan.md`: nada, tempo, penekanan, dan
  arahan rasa. Berkas terpisah, tidak pernah ikut terkirim sebagai
  teks ucap.
- `01_audio/vo-mentah.wav`: hasil generate apa adanya.
- `01_audio/vo-final.wav`: sesudah jeda dan QC, yang dipakai render.
- `01_audio/alignment.json`: timestamp per kata dari VO final.

Kata pertama VO wajib persis kalimat pertama naskah; sisa catatan
pengarahan terbaca adalah cacat yang menggagalkan take.

## Menulis untuk telinga

- Kalimat pendek satu gagasan, kata kunci dekat akhir kalimat.
- Angka ditulis sebagaimana dibaca, dengan konteksnya; singkatan
  dan istilah dijelaskan bahasa awam pada kemunculan pertama.
- Hitungan kata diperiksa lawan durasi segmen brief sebelum
  generate; naskah kepanjangan dipotong di naskah, bukan dipercepat
  di audio.
- Satu ajakan penutup, selaras janji hook; tidak menumpuk ajakan.

## Jeda dan sambungan audio

Durasi jeda dirancang per episode di naskah beat dan dinilai telinga
Adryan, bukan angka warisan. Teknik menyambungnya:

- Potong dan sambung hanya di titik hening terukur pada gelombang
  audio, bukan di tengah kata.
- Micro-fade 5-10 ms di tiap tepi sambungan supaya tidak klik.
- Jeda dinyatakan dalam detik dan jumlah sampel pada sample rate
  brief, supaya total sampel tetap tepat durasi kali sample rate.
- Tanpa time-stretch untuk mengejar durasi; yang diubah naskah atau
  rancangan jedanya, lalu alignment dihitung ulang dari VO final.

## Alignment dan QC suara

- Timestamp per kata untuk beat diambil dari VO final dengan
  whisper.cpp; beat visual mengikuti alignment sebenarnya, bukan
  perkiraan naskah dan bukan pembagian durasi sama rata.
- QC suara dengan faster-whisper: transkrip balik dibandingkan
  teks ucap, kalimat hilang atau dobel dan kata pertama salah
  adalah GAGAL mekanis.
- Status mesin preflight VO `LULUS` / `GAGAL` /
  `TIDAK BISA DIPERIKSA` terpisah dari vonis telinga Adryan
  `PENDING` / `APPROVED` / `REJECTED`. Render penuh menunggu vonis
  telinga APPROVED.

## Musik dan SFX

Lapisan sesudah VO final, tidak menutupi kata. Setiap berkas musik
dan SFX lisensinya tercatat per berkas di manifest sebelum dipakai;
generate berbayar butuh persetujuan Adryan. Rasa musik adalah vonis
telinga Adryan, bukan klaim mesin.

## Larangan

- Mengirim catatan pengarahan sebagai teks ucap, atau mencampur
  keduanya dalam satu berkas.
- Generate VO sebelum suara kanal dipilih Adryan, atau generate
  berbayar tanpa persetujuan biaya.
- Memasukkan klaim belum terverifikasi, janji hasil keuangan, atau
  serangan pribadi Format3 ke naskah.
- Time-stretch, sambungan di tengah kata, jeda tanpa hitungan
  sampel, alignment dari VO mentah dipakai untuk VO final.

## Jalur generate VO jaritangan

Jalur VO disamakan dengan Jaritangan Studio atas perintah Adryan
31 Desember 2026: alat `tools/vo-gemini.py`, Gemini TTS REST, suara
Orus, WAV 24 kHz mono 16-bit, gaya pengarahan narator edukasi
keuangan dibungkus blok DIRECTOR'S NOTES terpisah dari TRANSCRIPT.
API key dari env `GEMINI_API_KEY` atau ekstraksi programatis
`~/telegram_bot.py`; key tidak pernah dicetak, ditulis, atau
dilaporkan.

## Karakter, model, dan kecepatan VO jaritangan

Hasil audit 31 Desember 2026 melawan VO Jaritangan Studio nyata
terakhir (Dana Pinjol dan Dividen). VO studio: 130-133 kata per
menit dihitung dari durasi total, jeda antar kalimat rata-rata
0,90-0,93 detik. Master tahap 1 yang memakai model fallback hanya
104-109 kata per menit dengan jeda 0,61-0,80 detik, dan telinga
Adryan menilai karakter, ekspresi, dan kecepatannya beda. Master
yang memakai model utama 127 kata per menit, paling dekat studio.

Aturannya:

- Model wajib jaritangan: `gemini-3.8-flash-tts`, suara Orus, gaya
  pengarahan yang sama dengan studio: narator edukasi keuangan,
  nada tegas tenang percaya diri seperti mentor membongkar
  kesalahan berpikir, tempo sedang, artikulasi jelas, jeda singkat
  di akhir kalimat.
- Dilarang diam-diam mengganti model. Model fallback
  `gemini-2.5-flash-preview-tts` dan `gemini-3.1-flash-tts-preview`
  mengubah karakter, ekspresi, dan kecepatan VO, jadi bukan
  pengganti setara. Bila model utama membaca teks gaya dengan
  lantang atau gagal, take itu GAGAL: laporkan ke Adryan dan minta
  vonisnya sebelum generate ulang, termasuk bila usulnya memakai
  model lain. Model yang benar-benar menghasilkan VO wajib dicatat
  di `01_audio/VO-STATUS.md` dan manifest.
- Kecepatan target VO jaritangan: 125-140 kata per menit dari
  durasi total VO. Di luar rentang itu take dilaporkan ke Adryan
  sebagai beda karakter, bukan diterima diam-diam dan bukan
  diperbaiki time-stretch.
- Jeda antar kalimat dituju sekitar 0,85-1,00 detik. Jeda yang jauh
  lebih rapat membuat VO terasa mengejar; yang diubah naskah atau
  sambungan jedanya dari alignment sebenarnya, bukan kecepatan
  audio.
- Kata pertama VO persis kata pertama naskah, tanpa sisa catatan
  pengarahan.

## Sinkronisasi VO dan video

Audit master tahap 1 membuktikan beat visual dibagi sama rata
3,0-3,5 detik per segmen, bukan mengikuti ucapan: kalimat terakhir
poster mulai diucap 14,91 detik padahal beat-nya baru mulai 17,50
detik, kata kunci DIBANGUN selesai diucap sebelum beat-nya tampil.
Itu dilarang.

- Batas beat visual diambil dari alignment kata sebenarnya pada VO
  final. Pembagian durasi sama rata per segmen dilarang sebagai
  pengganti alignment.
- Kata kunci beat tampil selaras ucapannya, toleransi maksimal
  3 frame pada 30 fps. Elemen visual yang menyebut angka atau kata
  kunci tidak tampil jauh sebelum atau sesudah kata itu diucap.
- Durasi master mengikuti VO final beserta jeda penutup yang
  dirancang; naskah atau beat yang diubah sesudah VO berarti
  alignment dihitung ulang.

## Caption

Caption karaoke, caption kalimat berjalan, dan teks caption yang
dibakar ke video DILARANG kecuali Adryan memintanya untuk episode
itu. Alignment kata adalah alat sinkronisasi beat, bukan izin
menampilkan caption. Teks layar yang boleh tampil tanpa permintaan
caption hanya teks gaya yang memang dirancang storyboard, misalnya
kata kunci poster dan label data infografis.

Bila Adryan meminta caption, bentuknya mengikuti permintaannya;
usulan bawaan caption kalimat utuh yang berganti per kalimat tanpa
sorotan kata berjalan, dan keputusan bentuknya vonis mata Adryan
sebelum render penuh.

## Durasi menyesuaikan isi

Keputusan Adryan 31 Desember 2026: durasi tidak ditetapkan angka
tetap. Naskah ditulis sampai janji hook terbayar utuh, hook, poin
dengan contoh, simpulan, CTA, bukan dipotong mengejar angka dan
bukan dipanjangkan mengisi angka. Jumlah kata naskah adalah
turunan kedalaman isi; perkiraan durasi dihitung dari jumlah kata
pada kecepatan target kanal dan dilaporkan sebelum generate.
Konten master siap unggah yang naskahnya hanya cukup untuk durasi
pilot adalah naskah belum utuh, bukan master yang efisien. Durasi
hasil akhir dilaporkan bersama alasan isinya: berapa poin, contoh
apa, dan kenapa isi itu butuh durasi tersebut.

## Perancangan audio sejak naskah (keputusan Adryan 31 Des 2026)

Backsound dan SFX dirancang otomatis menyesuaikan tema, narasi, dan
ilustrasi konten, sejak menyusun teks narasi, bukan ditempel di akhir:

- Mood backsound diturunkan dari tema dan emosi naskah (mis. bocor
  halus: tegang ringan berdenyut; solusi: hangat dan lega), tempo
  mengikuti kecepatan VO, dinamika per bab mengikuti beat, bukan satu
  loop datar sepanjang video.
- Sumber backsound generate per video bila jalurnya tersedia; bila
  tidak, aset berlisensi bersih tercatat per berkas atau dibuat
  sendiri dan dicatat sebagai milik sendiri. Lisensi tidak dikarang.
- Titik SFX diturunkan dari kata, beat, dan ilustrasi: whoosh hanya
  transisi sungguhan, pop/klik pada elemen masuk, koin/ding pada
  angka dan kata kunci uang, naik/turun mengikuti arah data. SFX
  tidak menandai setiap kata.
- Level backsound dan SFX di bawah VO, ucapan tidak tenggelam;
  ducking di bawah kalimat, naik di jeda dan penutup. Peak dan RMS
  akhir diperiksa QC angka.
- Setiap berkas audio tayang tercatat di manifest: path, sumber,
  lisensi, titik pakai per beat. CC0 diutamakan untuk SFX.

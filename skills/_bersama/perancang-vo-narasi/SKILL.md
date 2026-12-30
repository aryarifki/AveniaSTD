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

- Timestamp per kata untuk caption dan beat diambil dari VO final
  dengan whisper.cpp; beat visual mengikuti alignment sebenarnya,
  bukan perkiraan naskah.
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
31 Desember 2026: alat `tools/vo-gemini.py`, Gemini TTS REST, model
utama `gemini-3.8-flash-tts` dengan fallback
`gemini-2.5-flash-preview-tts` lalu `gemini-3.1-flash-tts-preview`,
suara Orus, WAV 24 kHz mono 16-bit, gaya pengarahan narator edukasi
keuangan dibungkus blok DIRECTOR'S NOTES terpisah dari TRANSCRIPT.
API key dari env `GEMINI_API_KEY` atau ekstraksi programatis
`~/telegram_bot.py`; key tidak pernah dicetak, ditulis, atau
dilaporkan. Cek kewajaran durasi wajib: durasi jauh di atas perkiraan
jumlah kata berarti teks gaya mungkin ikut terbaca, periksa ASR dan
generate ulang dengan model fallback yang patuh gaya. Alignment kata
whisper.cpp dari VO final untuk caption.

---
name: perancang-vo-narasi
description: Merancang narasi dan VO AveniaSTD, dari kartu ide menjadi naskah per beat selaras brief terukur, director's notes terpisah, suara Gemini TTS per kanal, hukum jeda VO universal dari alignment, satu generate tanpa audit, QC awal VO, caption per kata, backsound dan SFX. Dipakai workflow 01-02; pasangan narasi-panduan-singkat.
---

# Perancang VO dan Narasi

Mengubah kartu ide lulus uji (skill pencari-perancang-konten)
menjadi naskah yang enak diucapkan dan VO yang siap divonis telinga
Adryan. Struktur ceritanya milik skill narasi-panduan-singkat:
hook adalah janji, tiap poin satu jawaban, simpulan membayar janji
dengan kata-kata hook. Skill ini mengurus bunyinya: kalimat untuk
telinga, suara per kanal, jeda, caption, dan lapisan audio lain.

## Profil narasi per kanal, gaya tiap kanal berbeda

Koreksi Adryan 30 Desember 2026: gaya narasi tiap kanal dan konten
berbeda. Yang bersama hanya tulangnya: janji hook dibayar isi, satu
kalimat satu beat, kata kunci di akhir kalimat. Suara, sudut
pandang, tempo, kosakata, dan bentuk hook mengikuti profil kanal.
Satu gaya narasi untuk semua kanal adalah cacat, bukan efisiensi.

Profil awal hasil rombakan, vonis Adryan yang menguncinya:

| Kanal | Sudut pandang dan rasa | Kosakata dan bentuk | Suara |
|---|---|---|---|
| jaritangan | Psikologi uang, orang kedua, hangat dan menusuk pelan | Contoh dompet sehari-hari, hook masalah yang terasa di kantong | Orus |
| berkas-warga | Masalah dan alur hukum penyelidikan sampai keputusan hakim, tegas dan jernih | Istilah hukum dijelaskan bahasa awam, urutan alur proses | Kore |
| mesin-bantu | Android + AI, tutorial praktis langkah demi langkah | Nada teman teknisi, langkah bernomor yang bisa diikuti | Achird, catatan ep3 |
| meja-pikiran | Pikiran, filsafat, psikologi, reflektif dan bertanya | Tempo lebih pelan, pertanyaan dibuka lalu dijawab bertahap | Sulafat |
| anatomi-pasar | Pasar modal dan data, analitis | Angka disebut dengan konteksnya, sebab-akibat terukur | Rasalgethi |
| pintu-sunyi | Horor sunyi, hemat kata | Jeda dan hening bagian dari narasi, kalimat seperlunya | Algieba |
| arsip-waktu | Sejarah, naratif kronologis | Jangkar tahun dan sumber disebut, urutan waktu jelas | Belum terkunci, perlu vonis Adryan |
| format3 | Orang pertama, satir roasting frontal bertegangan | Serang logika bukan orang, bingkai besar di awal, kloning suara dilarang | Sulafat |

Profil kanal juga disimpan sebagai konfigurasi kanal di
`channels/<kanal>/channel.yaml` (`profil_narasi`), dan brief
terukur menunjuk profil kanal itu di baris identitasnya. Mengubah
profil satu kanal tidak mengubah kanal lain; analisis cakupan
dulu, satu/beberapa/semua, dan vonis Adryan yang mengunci.

## Naskah per beat, selaras brief terukur

- Satu segmen brief terukur sama dengan satu kalimat narasi sama
  dengan satu beat visual. Segmen, kalimat, dan beat tidak boleh
  beda hitungan.
- Kalimat pendek 8–16 kata, satu gagasan, kata kunci di akhir
  kalimat supaya gerak dan teks layar mendarat bersama bunyinya.
- Durasi dirancang dari kata: tempo sekitar 2 kata per detik,
  video singkat 25–50 detik berarti sekitar 55–110 kata. Naskah
  yang kepanjangan dipotong di naskah, bukan dipercepat di VO.
- Angka ditulis sebagaimana dibaca: "seratus empat puluh rupiah",
  bukan "Rp140", kecuali angka itu memang harus terbaca persis dan
  director's notes menyuruh membacanya digit per digit. Singkatan
  dieja atau dihindari; nama asing diberi ejaan bantu di director's
  notes, bukan di teks ucap.
- Fakta berjangkar dan konsep tetap terpisah bahasanya: fakta
  dinyatakan, konsep ditandai sebagai cara memandang. Jangkar yang
  masih PERLU VERIFIKASI tidak masuk naskah.

## Menulis untuk telinga

- Baca keras-keras dalam kepala: kalimat yang membuat napas habis
  atau lidah tersandung akan tersandung juga di TTS.
- Kata sehari-hari mengalahkan istilah; istilah konsep boleh satu
  per poin dan langsung dijelaskan dengan bahasa penonton.
- Pengulangan kata kunci hook di simpulan itu disengaja, itu
  pembayaran janjinya.
- CTA satu kalimat janji seri, disesuaikan identitas kanal, satu
  ajakan simpan saja. Hashtag dan metadata bukan bagian naskah.

## Director's notes terpisah dari teks ucap

- Teks ucap hanya berisi kata yang benar-benar diucapkan. Arahan
  nada, tempo, penekanan, dan ejaan bantu hidup di berkas
  director's notes terpisah, tidak pernah dicampur ke teks ucap.
- Alasannya keras: sisa director's notes pernah terbaca sebagai
  kata pertama VO. Pemisahan berkas membuat kecelakaan itu tidak
  bisa terjadi, bukan sekadar diingatkan.
- Director's notes menyebut: suara kanal, rasa keseluruhan satu
  kalimat, penekanan per kata kunci, tempat napas yang
  direncanakan, dan kata yang rawan salah baca.

## Suara per kanal, terkunci

Model gemini-3.8-flash-lite-tts. Suara: Jaritangan Orus, Berkas
Warga Kore, Mesin Bantu Achird, Meja Pikiran Sulafat, Anatomi Pasar
Rasalgethi, Pintu Sunyi Algieba, Arsip Waktu Orus, Format 3 Sulafat
sekali take. ElevenLabs ditolak. Kloning suara Format 3 dilarang.
Suara kanal lain tidak dipinjam tanpa keputusan Adryan; pengecualian
dicatat sebagai pengecualian bernama, bukan kebiasaan baru.

## Satu generate, gerbang telinga

- VO satu generate langsung kirim tanpa audit untuk Jaritangan dan
  Vexy. Adryan menyetujui atau menolak; telinga Adryan satu-satunya
  penilai rasa. Format 3: vonis VO dulu, baru render.
- Yang diperiksa sebelum kirim hanya QC awal mekanis, bukan rasa:
  kata pertama persis kalimat pertama naskah, tidak ada sisa
  director's notes, tidak ada kalimat hilang atau dobel, berkas
  utuh dan durasinya masuk akal lawan hitungan kata.
- Take yang ditolak Adryan digenerate ulang dari naskah yang sama
  atau naskah diperbaiki dulu bila masalahnya di kata, bukan di
  suara. Jangan menambal VO dengan potongan take lain diam-diam.

## Hukum jeda VO universal

Dikunci 15 Desember 2026 untuk Jaritangan dan Vexy, berlaku sebagai
bawaan AveniaSTD:

- Jeda dihitung dari alignment kata sebenarnya, bukan tebakan
  durasi, dan diterapkan sebelum vonis dan sebelum render.
- Pembuka ditambah 0,70 detik, batas kalimat/bagian ditambah 0,45
  detik, sebelum penutup ditambah 0,65 detik, semuanya di atas jeda
  alami take.
- Tanpa time-stretch: jeda adalah hening yang disisipkan, tempo
  ucap tidak diubah.
- Take tanpa jeda bukan kandidat final, sebagus apa pun bunyinya.
- Beat visual dan caption mengikuti waktu sesudah jeda, bukan
  sebelumnya. Alignment dihitung ulang sesudah jeda diterapkan.

## Caption dan alignment

- whisper.cpp untuk timing: timestamp per kata yang menjadi sumber
  beat, caption per kata, dan titik mendarat kata kunci.
- faster-whisper untuk QC suara: memeriksa kata yang benar-benar
  terucap lawan naskah, menangkap kata hilang, dobel, atau salah
  baca yang lolos dari telinga sekilas.
- Caption menampilkan kata sebagaimana naskah, waktunya dari
  alignment. Kata kunci caption selaras kata kunci brief dan teks
  layar storyboard.
- Teks layar hanya teks penonton; label beat, nomor internal, dan
  istilah produksi tidak pernah masuk caption atau frame.

## Backsound dan SFX, lapisan terpisah

- Backsound generate flowmusic.app per video, dinamis per bab;
  tidak cocok, generate baru, bukan dipaksa. Semua niche Vexy:
  backsound wajib tegang mengacak emosi, aset Flow dulu baru
  generate baru, dan teks VO disesuaikan sebelum generate.
  Jaritangan tidak kena aturan tegang itu. Musik Vox dilarang.
- Backsound tidak menelan VO: kata kunci harus tetap terbaca
  telinga di atas musiknya, periksa di mix, bukan di berkas terpisah.
- SFX hanya lisensi bersih tercatat per berkas di manifest, CC0
  utama. SFX menandai gerak yang memang terjadi, bukan menghias
  tiap transisi.
- Urutan lapisan: VO lulus vonis dulu, jeda diterapkan, alignment
  dihitung, baru backsound dan SFX dipasang mengikuti beat.
  Musik yang dibuat sebelum VO final akan melawan tempo finalnya.

## Masukan dan keluaran antar tahap

- Masukan workflow 01: kartu ide lulus uji dan brief terukur.
- Keluaran workflow 01: naskah per beat di `00_plan/SCRIPT.md`,
  director's notes terpisah, segmen brief terisi kalimat final.
- Keluaran workflow 02: VO di `01_audio/` sesudah jeda, alignment
  kata, caption, catatan suara dan generate di manifest.
- Gerbang Adryan: vonis telinga atas VO satu generate itu. Render
  tidak berjalan sebelum vonis untuk Format 3, dan take tanpa jeda
  tidak diajukan sebagai final untuk kanal mana pun.

## Larangan

- Director's notes di dalam teks ucap, dalam bentuk apa pun.
- ElevenLabs, kloning suara, suara kanal lain tanpa keputusan.
- Time-stretch untuk mengejar durasi; potong kata atau terima
  durasi yang jujur.
- Audit rasa VO oleh GRIM menggantikan telinga Adryan; QC mekanis
  saja sebelum kirim.
- Angka dan singkatan yang dibaca TTS secara menebak.

## Pemeriksaan sebelum VO digenerate

- Segmen brief, kalimat, dan beat sama hitungannya, kata kunci di
  akhir kalimat.
- Hitungan kata masuk akal lawan durasi target.
- Teks ucap bersih dari arahan; director's notes berkas terpisah.
- Suara sesuai kanal, jangkar terverifikasi, konsep tertandai.

## Pemeriksaan sesudah VO, sebelum render

- Kata pertama persis kalimat pertama naskah, tanpa sisa arahan.
- Jeda universal diterapkan dari alignment, tanpa time-stretch.
- Caption per kata dari whisper.cpp, QC kata faster-whisper bersih
  atau selisihnya tercatat.
- Backsound dan SFX berlisensi tercatat, VO tetap di atas musik.

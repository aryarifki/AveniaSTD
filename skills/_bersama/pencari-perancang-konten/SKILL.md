---
name: pencari-perancang-konten
description: Mencari dan merancang konten AveniaSTD per kanal, dari sumber ide sampai kartu ide siap brief terukur. Uji kelayakan satu topik sempit, janji hook bisa dibayar, jangkar fakta terverifikasi, pemisahan fakta dan konsep, antrean dan prioritas. Dipakai di workflow 01 sebelum naskah; pasangan narasi-panduan-singkat dan bedah-video-referensi.
---

# Pencari dan Perancang Konten

Tahap paling depan pipa: memutuskan episode apa yang layak dibuat,
untuk kanal mana, dengan gaya apa, sebelum satu kalimat naskah
ditulis. Keluaran skill ini bukan naskah, melainkan kartu ide yang
cukup lengkap untuk langsung menjadi brief terukur
(`workflow/01-riset-naskah/BRIEF-TERUKUR.md`). Ide yang tidak lulus
uji kelayakan tidak masuk antrean, sebagus apa pun kedengarannya.

Delapan kanal: Jaritangan (psikologi uang), Berkas Warga (masalah
dan alur hukum penyelidikan sampai keputusan hakim, bukan dokumen),
Mesin Bantu (Android+AI, tolak menyempit), Meja Pikiran, Anatomi
Pasar, Pintu Sunyi, Arsip Waktu, Format 3 (orang pertama, roasting
logika bukan orang). Aturan khas kanal di `docs/ATURAN-TERKUNCI.md`
dan `channels/<kanal>/channel.yaml`; jangan bocorkan aturan satu
kanal ke kanal lain.

## Sumber ide, urut kepercayaan

1. **Janji seri episode sebelumnya.** Gantungan seri yang sudah
   diucapkan ke penonton adalah utang; episode berikutnya yang
   membayar utang itu didahulukan dari ide baru.
2. **Pertanyaan penonton.** Komentar, CTA satu kata episode lalu,
   dan pertanyaan berulang adalah bukti permintaan, bukan tebakan.
3. **Data dan berita berjangkar.** Angka resmi, putusan, peraturan,
   laporan, dan peristiwa yang bisa ditunjuk sumbernya. Tiap ide
   dari sini wajib membawa jangkarnya sejak kartu ide.
4. **Bedah referensi.** Video atau karya orang lain dibedah dengan
   skill bedah-video-referensi: sistemnya diambil, isinya diganti
   milik kanal kita. Referensi bukan sumber fakta.
5. **Pengamatan sendiri.** Pengalaman dan kegelisahan Adryan sah
   sebagai bahan, terutama Format 3, tetapi klaim faktual di
   dalamnya tetap butuh jangkar atau ditandai konsep.

Pra-produksi Jaritangan biasanya lewat Gemini web/app kecuali
Adryan memerintahkan GRIM menulis langsung; skill ini tetap yang
menilai hasilnya. Ide dari mana pun masuk lewat pintu yang sama:
kartu ide dan uji kelayakan.

## Kanal dulu, baru bentuk hook

Gaya narasi tiap kanal berbeda (koreksi Adryan 30 Desember 2026).
Pencari konten memilih kanal dulu, baru bentuk hook, sudut pandang,
tempo, dan kosakata mengikuti profil narasi kanal itu di skill
perancang-vo-narasi dan `channels/<kanal>/channel.yaml`
(`profil_narasi`). Hook yang sama bunyinya untuk Jaritangan dan
Pintu Sunyi adalah tanda kanal belum dipilih. Kartu ide menyebut
profil narasi kanal yang dipakai, dan brief terukur menunjuk
profil yang sama.

## Uji kelayakan, semua harus lulus

- **Satu topik sempit.** Satu video satu pertanyaan. Bila kartu ide
  butuh kata "dan juga" untuk menjelaskan isinya, pecah jadi dua
  kartu.
- **Janji hook bisa dibayar.** Hook ditulis di kartu, dan tiap poin
  adalah satu jawaban atas janji itu, mengikuti skill
  narasi-panduan-singkat. Poin yang tidak menjawab hook dibuang ke
  kartu lain.
- **Jangkar fakta terverifikasi.** Setiap angka, nama, tanggal, dan
  klaim sebab-akibat punya sumber yang bisa dibuka. Yang belum
  terverifikasi ditandai **PERLU VERIFIKASI** di kartu dan tidak
  boleh naik jadi naskah sebelum diverifikasi.
- **Fakta dan konsep terpisah.** Yang berjangkar dinyatakan sebagai
  fakta; yang merupakan tafsir, kerangka berpikir, atau pendapat
  ditandai konsep di kartu dan nanti di naskah. Konsep tidak boleh
  menyamar jadi fakta demi hook yang lebih keras.
- **Beda dari episode lalu.** Bukan pengulangan topik, sudut, atau
  sidik jari tata letak episode sebelumnya di kanal yang sama.
  Sekuel sah bila membayar janji seri, bukan bila mengulang.
- **Kanal dan gaya jelas.** Kartu menyebut satu kanal, satu akun
  tujuan, dan gaya di `channels/<kanal>/styles/` yang akan dipakai,
  atau menyatakan gaya baru yang butuh pilot dan vonis mata Adryan
  dulu. Ide bagus untuk kanal yang salah tetap ide yang salah.
- **Bisa divisualkan.** Tiap poin punya bayangan adegan yang
  bergerak, bukan daftar poin sebagai panggung utama. Poin yang
  hanya bisa ditampilkan sebagai teks adalah poin yang belum
  dirancang.
- **Risiko klaim tercatat.** Janji kaya, rekomendasi beli/jual,
  nasihat hukum atau medis yang menyamar jadi kepastian, dan
  serangan ke orang adalah risiko yang ditulis di kartu, bukan
  ditemukan belakangan di preflight.

## Kartu ide, keluaran wajib

Satu kartu per ide, disimpan di antrean kanal, berisi:

- Kanal, akun tujuan, gaya yang diusulkan.
- Janji hook satu kalimat dan perubahan penonton satu kalimat.
- Poin-poin jawaban hook, urut, masing-masing satu kalimat, dengan
  kata kunci calonnya.
- Jangkar fakta per poin: sumber, tanggal, dan status verifikasi;
  penanda PERLU VERIFIKASI bila belum.
- Penanda fakta lawan konsep per poin.
- Risiko klaim dan cara menghindarinya.
- Hubungan dengan seri: membayar janji episode mana, membuka
  gantungan apa.
- Perkiraan durasi dan bentuk: vertikal singkat, episode panjang
  ber-chunk, atau Short turunan.

Kartu yang lengkap langsung bisa diisi menjadi `BRIEF.md` dan
`brief.json` terukur tanpa riset ulang. Kartu yang masih butuh
riset dinyatakan begitu, bukan dipoles seolah siap.

## Antrean dan prioritas

- Antrean per kanal, bukan satu tumpukan campur. Fokus produksi
  mengikuti keputusan Adryan; kanal lain bergilir, bukan berebut.
- Urutan prioritas: utang janji seri, pertanyaan penonton yang
  berulang, momen data/berita yang jendelanya sempit, baru ide
  evergreen.
- Ide bermomen dicatat tanggal kedaluwarsanya; lewat tanggal,
  kartu dinilai ulang, bukan diproduksi karena sudah terlanjur ada.
- Saat Adryan bertanya mau produksi apa, tawarkan satu rekomendasi
  utama dari antrean beserta alasannya dan satu cadangan, bukan
  daftar panjang tanpa vonis. Keputusan akhir Adryan.

## Masukan dan keluaran antar tahap

- Masukan: janji seri dan CTA episode sebelumnya, komentar
  penonton, sumber data/berita, hasil bedah referensi, arahan
  Adryan.
- Keluaran ke workflow 01: kartu ide lulus uji, siap menjadi brief
  terukur dan naskah lewat skill perancang-vo-narasi.
- Gerbang Adryan: pilihan topik dan gaya adalah keputusannya.
  Skill ini menyaring dan merekomendasikan, tidak memproduksi
  diam-diam.

## Larangan

- Mengarang fakta, angka, kutipan, atau sumber. Tidak tahu
  dinyatakan tidak tahu.
- Mengangkat ide tanpa jangkar menjadi naskah dengan label
  PERLU VERIFIKASI masih menempel.
- Menyalin isi, aset, atau kata referensi; sistemnya saja yang
  diambil.
- Clickbait yang janjinya tidak dibayar isi. Clickbait jujur saja.
- Menambah kanal, niche, atau gaya baru tanpa keputusan Adryan;
  analisis cakupan dulu, satu/beberapa/semua.

## Pemeriksaan sebelum lanjut ke brief

- Kartu lengkap: hook, poin jawaban, kata kunci, jangkar, risiko.
- Semua PERLU VERIFIKASI sudah terverifikasi atau poinnya dibuang.
- Kanal, akun, gaya terisi dan sesuai aturan khas kanal itu.
- Beda dari episode lalu dan hubungan serinya jelas.
- Satu rekomendasi utama siap diajukan ke Adryan.

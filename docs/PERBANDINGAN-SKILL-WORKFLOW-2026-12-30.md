# Perbandingan Tiga Skill Workflow, 30 Desember 2026

Versi kita (`skills/_bersama/pencari-perancang-konten`,
`perancang-vo-narasi`, `storyboard-adegan`) lawan rancangan agent
lain dari prompt yang sama, dikirim Adryan sebagai PDF 24 halaman
"AveniaSTD — Tiga Skill Workflow". Keputusan Adryan 31 Desember
2026 00.01 WIB: simpan perbandingannya saja, skill tidak diubah.
Dokumen ini bahan panen bila nanti diputuskan menggabungkan.

## Vonis ringkas

Ketiga skill gabung, basis versi kita. Mereka menang di skema dan
keter-auditan mesin; kita menang di aturan terkunci, pengecualian
per kanal, dan penilaian kreatif.

| Skill | Vonis | Alasan |
|---|---|---|
| pencari-perancang-konten | Gabung, basis kita | Mereka kuat skema dan antiduplikasi, kita kuat penilaian editorial dan antrean nyata |
| perancang-vo-narasi | Gabung, basis kita | Mereka kuat kontrak berkas dan teknik sambung jeda, kita kuat aturan produksi terkunci sebenarnya |
| storyboard-adegan | Gabung, basis kita, panen terbanyak | Skema beat mereka jauh lebih bisa diaudit mesin, tetapi gaya visual per kanal mereka karangan yang melanggar rombak total |

## Yang ada di mereka, tidak ada di kita

Pencari konten: tabel jangkar fakta wajib per kanal (nomor/tahun
peraturan dan pasal, versi OS dan tanggal uji, cut-off dan
denominator pasar, fiksi lawan kisah nyata, teks klaim asli format3);
uji kejenuhan hook/sub-tema sama maksimal dua kali berurutan; status
tahan verifikasi dengan opsi buang klaim atau tahan kartu; contoh
kartu ide terisi, pemetaan field ke manifest, tabel preflight tahap
rencana.

VO/narasi: kontrak berkas bernama persis (naskah per beat terstruktur,
teks ucap dan director's notes dua berkas, VO mentah dan VO berjeda
dua berkas); teknik sambung jeda potong di titik hening terukur,
micro-fade 5-10 ms anti klik, jeda dinyatakan dalam sampel; tabel
profil kanal berkolom tempo, kosakata, pola hook; blokir generate VO
arsip-waktu sebagai status mesin.

Storyboard: skema beat terstruktur lengkap (rentang frame dan sampel,
jangkar kata, teks layar, tata letak, kamera dan gerak berparameter,
shader, transisi, zona aman, isyarat audio, aset, rujukan fakta,
kriteria verifikasi, contoh beat terisi); interval frame setengah
terbuka dan konversi sampel ke frame eksplisit; zona aman berangka
margin atas 15%, bawah 20%, samping 8%; aturan memilih sampel beat
hook, terpadat, penutup, gerak terkompleks; slot sampul dan draf
metadata sejak storyboard.

## Yang ada di kita, tidak ada di mereka

Pencari konten: urutan kepercayaan sumber ide (utang janji seri,
pertanyaan penonton, data berjangkar, bedah referensi, pengamatan
sendiri); uji bisa divisualkan; risiko klaim di kartu sejak awal;
pra-produksi Jaritangan Gemini web kecuali diperintah tulis langsung;
satu rekomendasi utama plus cadangan; analisis cakupan
satu/beberapa/semua sebelum menambah kanal/gaya.

VO/narasi: model TTS persis dan pengecualian suara per episode;
aturan backsound sebenarnya (Flow per video, wajib tegang khusus
Vexy, Vox dilarang, VO dulu baru musik); jeda dari alignment kata
sebenarnya dan alignment dihitung ulang sesudah jeda; QC awal
mekanis spesifik; CTA satu ajakan simpan; angka ditulis sebagaimana
dibaca; hitungan kata lawan durasi.

Storyboard: sidik jari tata letak tidak berulang; daftar poin bukan
panggung; stok hanya Sejarah; warisan intro hanya Vexy mulai episode
kedua dan watermark; transisi hanya bila tempat benar berubah, tanpa
"Selanjutnya"; sampel diperiksa sebagai penonton ukuran ponsel;
vonis sampel bukan persetujuan cacat; kamera wajib bermotif; maksimal
dua prinsip menonjol per beat.

## Kepatuhan dan pelanggaran mereka

Keduanya patuh hampir semua aturan terkunci. Tiga kelebihan tangan
mereka: gaya visual per kanal dikarang (melanggar rombak total, gaya
baru hanya sesudah pilot lulus vonis mata); arsip-waktu diblokir
render penuh padahal yang belum terkunci hanya suaranya; persetujuan
generate berbayar teredaksi sebagai gerbang tiap VO. Contoh kartu ide
mereka mengutip peraturan tertentu sebagai jangkar terverifikasi
padahal ilustrasi, berbahaya bila ditiru sebagai fakta.

Temuan untuk kita: skill perancang-vo-narasi kita tidak konsisten
soal suara arsip-waktu, tabel profil bilang belum terkunci, seksi
suara terkunci bilang Orus. Belum dibetulkan, menunggu keputusan
Adryan.

## Keter-auditan mesin

Mereka menang: skema manifest kanonis nama field persis, status
persetujuan terpisah dari status preflight, contoh JSON terisi, tabel
preflight per tahap. Cacat mereka: rumus total frame pembulatan ke
atas dari total sampel audio, bertabrakan brief terukur kita yang
menuntut frame tepat durasi kali fps dan sampel tepat durasi kali
sample rate; selisih harus gagal, bukan dibulatkan. Penomoran tahap
artifact mereka beda dari kontrak kita yang sudah terbukti di pilot,
tidak diadopsi.

## Tiga keputusan rancangan mereka, penilaian kita

1. Skema manifest kanonis plus rumus frame pembulatan: setuju separuh,
   skema dan interval setengah terbuka layak panen, rumus tidak.
2. Pemisahan keras sinyal mesin dan gerbang vonis manusia: setuju
   penuh, layak panen sebagai penegasan dua keluarga status.
3. Kontrak 1:1 berbasis sampel audio sampai primitif gerak: setuju
   sebagai arah dengan batas, panen field-nya bukan kewajiban mengisi
   semuanya; scene spec tetap sumber primitif.

## Daftar panen bila nanti digabung

Pencari konten: tabel jangkar fakta per kanal; uji kejenuhan dua kali
berurutan; status tahan verifikasi opsi buang klaim/tahan kartu;
contoh kartu terisi dan pemetaan field ke manifest kontrak kita.

VO/narasi: kontrak berkas bernama; teknik sambung jeda anti klik dan
jeda dalam sampel; blokir generate VO arsip-waktu sebagai status
mesin sekalian membetulkan inkonsistensi suara arsip-waktu; kolom pola
hook per kanal.

Storyboard: skema beat terstruktur interval setengah terbuka, jangkar
kata, rujukan fakta, isyarat audio, kriteria verifikasi per beat;
zona aman berangka per platform; aturan memilih sampel; slot sampul
dan draf metadata sejak storyboard; pemisahan status mesin dan status
persetujuan di ketiga skill.

Dipertahankan dari kita: utang janji seri dan urutan kepercayaan
sumber ide, uji bisa divisualkan, risiko klaim di kartu, backsound
Flow dan tegang Vexy, jeda dari alignment sebenarnya, warisan intro
dan watermark, stok hanya Sejarah, sidik jari tata letak, transisi
hanya saat tempat berubah, gerbang gaya baru lewat pilot bervonis
mata.

Ditolak dari mereka: gaya visual per kanal karangan, blokir render
arsip-waktu, rumus frame pembulatan, penomoran tahap artifact mereka,
contoh jangkar fakta ilustrasi yang tampak terverifikasi.

## Keputusan akhir pembersihan, 31 Desember 2026

Adryan mengoreksi arah: rombak total berarti aturan produksi lama
tidak dibawa, dan enam kanal YouTube dianggap tidak ada. Keputusan
31 Desember 2026 00.06 WIB: tinggal Jaritangan dan Format 3, aturan
lama dibuang.

Yang dieksekusi sesudah keputusan itu: enam folder kanal dihapus;
aturan lama dibuang dari dokumen, workflow, konfigurasi kanal, dan
skill; tiga skill workflow diganti basisnya dengan rancangan agent
lain yang dibersihkan menjadi dua kanal, tanpa gaya visual karangan
per kanal, tanpa penomoran tahap artifact mereka, tanpa rumus frame
pembulatan, dan tanpa aturan lama. Tiga gaya pilot Jaritangan tetap
resmi dengan nama AveniaSTD: karakter, poster-kinetik,
infografis-data. Suara VO kedua kanal belum dipilih, menunggu vonis
Adryan.

Dokumen ini dipertahankan sebagai riwayat keputusan; nama kanal dan
aturan lama di dalamnya adalah catatan sejarah, bukan aturan aktif.

Koreksi Adryan 31 Desember 2026 00.11 WIB: enam skill sebelum tiga
skill workflow (poster-editorial-kinetik, gerak-hemat,
narasi-panduan-singkat, bedah-video-referensi,
animasi-karakter-bergerak, prinsip-gerakan-kamera) tidak boleh diubah
sama sekali, di repo maupun salinan global. Rujukan lama di dalamnya,
bila ada, adalah sisa yang disengaja atas perintah itu.

## Catatan perapihan struktur skill (31 Des 2026)
Keputusan Adryan 31 Des 2026: skill milik satu gaya pindah ke folder
gayanya. `poster-editorial-kinetik` ke
`channels/jaritangan/styles/poster-kinetik/skills/`,
`animasi-karakter-bergerak` ke
`channels/jaritangan/styles/karakter/skills/`, skill gaya baru
`infografis-data-kinetik` di
`channels/jaritangan/styles/infografis-data/skills/`.
`skills/_bersama/` tinggal tujuh skill lintas format. Aturan
koreografi khas Format 2 (4 zona, 5 transisi, 5 aksen kata kunci,
beat kontras, koreografi morph) pindah dari `storyboard-adegan` ke
skill gaya Format 2; `storyboard-adegan` tinggal kontrak kolom dan
rujukan cakupan. Nama skill tidak lagi dipakai sebagai nama gaya;
contoh brief memakai nama gaya `poster-kinetik`.

## Catatan struktur folder (31 Des 2026)
Keputusan Adryan 31 Des 2026: `channels/` diganti `styles/`, satu
folder per format bernomor. Jalur di catatan lama adalah riwayat;
jalur aktif sekarang `styles/format-1` (karakter), `styles/format-2`
(poster-kinetik), `styles/format-3` (kanal @suararumput.bergoyang,
gaya belum dipilih), `styles/format-4` (infografis-data),
`styles/format-5` (kandidat tema gelap berkartu). Konfigurasi kanal
dan akun pindah ke `config/<kanal>/`. Artifact, aset, kit, tools, dan
skill per format tinggal di folder formatnya; yang lintas format tetap
di `skills/_bersama/`, `tools/`, `assets/`. `scenes/` dan `kit/` akar
dihapus.

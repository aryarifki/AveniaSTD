# QC Preflight

Gerbang mekanis SEBELUM render. Dikunci sejak 2026-12-11 (Wealthnest) dan
2026-12-12 (Vexy): QC digeser ke depan, tidak ada render penuh sebelum
preflight lulus. Pemeriksa ditulis ulang di `tools/preflight.py` melawan
scene spec JSON (`00_plan/scene-spec.json`), bukan props Remotion atau
HTML HyperFrames. QC pasca-render tetap jalan sebagai verifikasi.
Rasa (ilustrasi terasa hidup, kamera terasa sinematik, vibes musik)
tetap vonis mata/telinga Adryan.

Status per pemeriksaan: `LULUS` / `GAGAL` / `TIDAK BISA DIPERIKSA`
(dengan alasan). Kode keluar: 0 = tidak ada GAGAL, 1 = ada GAGAL,
2 = masukan tidak terbaca.

## Daftar periksa

Dari Wealthnest:
- ZONA-AMAN: tiap elemen teks/visual di dalam zona aman platform
  scene spec (x_min/x_max/y_min/y_max).
- KATA-TERLARANG: janji kaya/cuan, rekomendasi beli/jual, sinyal,
  tanpa risiko, dan sejenisnya di teks layar + metadata.
- NOMOR-INTERNAL: nomor video internal, label beat/adegan/berkas, dan
  istilah produksi bocor ke teks layar.
- HASHTAG: 3-5 tertarget bila metadata terbit ada.
- TEKS-KOSONG: elemen teks tanpa isi.

Dari Vexy:
- SIDIK-JARI: sidik jari tata letak per segmen tidak berulang
  berurutan dan tidak dipakai lebih dari dua segmen.
- KAMERA: gerakan kamera terdaftar tiap segmen/beat.
- PANGGUNG: daftar poin bukan panggung utama segmen; panggung
  ilustrasi/animasi hidup terdaftar.
- BEAT-ALIGNMENT: beat berasal dari alignment kata sebenarnya
  (source=alignment) dan waktunya menaik.
- LISENSI: tiap aset punya source + license tercatat.

Belum diotomatiskan (tetap manual/sampel): lebar tinta font nyata per
font kanal, dominansi ilustrasi yang terasa, audit mata frame sampel.

## Brief terukur (sebelum render)

Prinsip diadaptasi dari format brief terukur code2video-nano
(Apache 2.0). Tiap episode punya `00_plan/brief.json` pendamping
`BRIEF.md` (templat `workflow/01-riset-naskah/BRIEF-TERUKUR.md`),
diaudit alat yang sama:

`python3 tools/preflight.py artifacts/<kanal>/<ep>/00_plan/brief.json`

- BRIEF-IDENTITAS: kanal, akun, gaya, janji hook terisi.
- BRIEF-FRAME: frames tepat durasi x fps. BRIEF-SAMPEL: audio_samples
  tepat durasi x sample rate. BRIEF-RESOLUSI: width/height ada.
- BRIEF-SEGMEN: segmen berurutan tanpa celah/tumpang tindih, mulai 0,
  berakhir tepat di durasi target.
- BRIEF-KATA-KUNCI / BRIEF-PRINSIP / BRIEF-NARASI: tiap segmen punya
  kata kunci, prinsip gerak yang disebut namanya, kalimat narasi.
- BRIEF-LARANGAN: larangan eksplisit tidak kosong.
  BRIEF-ASET: aset berlisensi tercatat.

Contoh: `scenes/contoh/brief.json` (lulus) dan
`scenes/contoh/brief-cacat.json` (wajib gagal).

## Gerbang angka QC (sesudah render)

`python3 tools/qc-angka.py <master> 00_plan/brief.json --out-dir 04_qc/keyframes`

Memeriksa master lawan brief dengan ffprobe/ffmpeg: QC-RESOLUSI,
QC-FPS, QC-FRAME (jumlah frame persis), QC-DURASI, QC-SAMPLE-RATE,
QC-SAMPEL (jumlah sampel per kanal, toleransi dari
`verification.toleransi_sampel`, bawaan 2048 untuk padding AAC),
QC-PEAK dan QC-RMS (batas dB dari `verification` brief), dan
QC-KEYFRAME mengekstrak keyframe tengah tiap segmen untuk audit mata.
Status dan kode keluar sama seperti preflight. Gerbang ini menambah,
bukan mengganti, freezedetect dan sweep frame QC pasca-render.

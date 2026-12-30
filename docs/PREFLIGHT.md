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

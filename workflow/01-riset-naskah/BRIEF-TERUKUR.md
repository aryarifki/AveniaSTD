# Brief Terukur — format brief episode yang bisa diaudit mesin

Prinsip diadaptasi dari format brief terukur code2video-nano
(Apache 2.0), ditulis ulang untuk AveniaSTD. Brief naratif saja tidak
cukup: brief episode wajib membawa angka persis yang bisa diperiksa
mesin sebelum render (preflight) dan sesudah render (gerbang angka QC),
supaya "30 detik" berarti tepat 900 frame dan 1.440.000 sampel audio,
bukan kira-kira.

Dua berkas per episode di `styles/format-N/artifacts/<ep>/00_plan/`:

- `BRIEF.md` — brief manusiawi mengikuti templat di bawah.
- `brief.json` — pendamping mesinnya, skema sama dengan contoh di
  skema di bawah. Angka di dua berkas harus sama;
  `brief.json` yang diaudit alat.

Pemeriksaan: `python3 tools/preflight.py 00_plan/brief.json` sebelum
render, `python3 tools/qc-angka.py <master> 00_plan/brief.json`
sesudah render. Lihat `docs/PREFLIGHT.md`.

Sebelum render penuh: `python3 tools/cek-versi.py --format format-N
--brief 00_plan/brief.json`, hasilnya masuk `brief.json` pada kunci
`cek_versi` dan di manifest. Alat hanya melapor; versi tertinggal
diputuskan pengguna, pin versi dihormati. Update terjadwal tengah malam
tetap berlaku.

**Wajib dari gerbang pilot (1 Jan 2027)**: brief wajib mencantumkan
**daftar transisi dan detail satu-satu** secara eksplisit. Tidak ada
transisi maupun detail yang boleh disederhanakan saat coding.

## Templat

```markdown
# Brief — <judul episode>

- Format: <styles/format-N> · Kanal: <kanal> · Akun: <akun tujuan terbit> ·
  Gaya: <nama gaya format itu>
- Profil narasi: <profil_narasi kanal di config/<kanal>/channel.yaml;
  gaya narasi tiap kanal berbeda, skill perancang-vo-narasi>
- Janji hook: <satu kalimat janji yang dibayar seluruh isi>
- Perubahan penonton: <satu kalimat, penonton berubah dari apa jadi apa>

## Spesifikasi persis

- Resolusi: <lebar>x<tinggi> · fps: <fps>
- Durasi target: <detik> detik = tepat <durasi*fps> frame
- Audio: sample rate <Hz>, tepat <durasi*sample_rate> sampel per kanal
- Suara VO: <belum dipilih, menunggu vonis Adryan> · Musik/SFX: <sumber + lisensi tercatat>

## Segmen

| Mulai | Akhir | Kalimat narasi | Kata kunci | Prinsip gerak/karakter |
|---|---|---|---|---|
| 0,0 | 4,0 | ... | ... | anticipation, staging |
| ... | ... | ... | ... | ... |

Segmen berurutan tanpa celah dan tanpa tumpang tindih, menutup durasi
penuh dari 0 sampai durasi target. Satu segmen satu kalimat narasi,
kata kunci di akhir kalimat, prinsip gerak disebut namanya bersama
geraknya (skill gerak-hemat; prinsip karakter di
`styles/format-1/skills/animasi-karakter-bergerak`
bila episode memakai karakter).

## Larangan eksplisit

- <hal yang tidak boleh ada di episode ini, minimal satu, konkret>

## Aset dan lisensi

| Berkas | Sumber | Lisensi |
|---|---|---|
| ... | ... | ... |

## Kriteria verifikasi akhir

- Jumlah frame dan sampel audio persis seperti spesifikasi.
- Peak audio tidak melewati <dB>, RMS di antara <dB> dan <dB>.
- Keyframe tiap segmen diperiksa mata, teks layar bersih label internal.
- <kriteria khas episode ini>
```

## Contoh terisi singkat (vertikal 30 detik)

- Format: `styles/format-2` (poster-kinetik) ·
  Kanal: jaritangan · Akun: instagram-jaritangan.studio ·
  Gaya: poster-kinetik (nama gaya = folder `styles/format-N/`, bukan
  nama skill; skill gayanya `poster-editorial-kinetik`)
- Janji hook: rahasia membuat uang tidak bocor di akhir bulan.
- Spesifikasi: 1080x1920, 30fps, 30 detik = tepat 900 frame;
  audio 48.000 Hz = tepat 1.440.000 sampel per kanal.

| Mulai | Akhir | Kalimat narasi | Kata kunci | Prinsip |
|---|---|---|---|---|
| 0 | 4 | Gaji baru masuk, tapi akhir bulan selalu kosong. | kosong | staging, exaggeration |
| 4 | 11 | Masalahnya bukan penghasilanmu yang kecil. | kecil | anticipation |
| 11 | 18 | Uang bocor lewat pengeluaran yang tidak terasa. | bocor | arcs, secondary action |
| 18 | 25 | Pisahkan kebutuhan dan keinginan sejak hari pertama. | pertama | timing, moving hold |
| 25 | 30 | Bukan soal seberapa besar gaji, tapi seberapa sadar mengelolanya. | mengelolanya | moving hold |

- Larangan: tidak ada janji kaya, tidak ada rekomendasi produk,
  tidak ada label beat atau nomor internal di layar.
- Aset: lingkaran oranye dan grid dibuat sendiri di HyperFrames (SVG/DOM), milik sendiri.
- Verifikasi: tepat 900 frame, tepat 1.440.000 sampel, peak maks
  -1 dB, RMS antara -40 dan -10 dB, keyframe lima segmen bersih.

Versi mesin brief hidup di artifact episode `00_plan/brief.json`;
contoh brief tidak disimpan di repo (keputusan Adryan 31 Des 2026).
Brief cacat (frame salah hitung, segmen bolong) wajib GAGAL di preflight.

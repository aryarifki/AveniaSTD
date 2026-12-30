# AveniaSTD

Repo tunggal workflow produksi video Adryan. Mesin render utama **RAEA**
(terpin 0.3.0), menggantikan HyperFrames (Vexy) dan Remotion (Wealthnest/
Jaritangan). Dibangun 30 Desember 2026; repo lama `aryarifki/Vexy` dan
`aryarifki/Wealthnestidn` tetap hidup sampai pilot membuktikan jalur baru,
penghapusan adalah langkah paling akhir.

Yang dibawa dari sistem lama hanya dua: **cara menangani artifact** dan
**QC preflight** (ditulis ulang melawan scene spec RAEA). Aturan produksi
terkunci masuk sebagai data konfigurasi. Sisanya mulai dari awal. **Gaya
semua kanal dirombak total besar-besaran** atas keputusan Adryan 30 Desember
2026: Format 1/2/4 Jaritangan dan 62 gaya Vexy gugur sebagai sistem aktif,
tidak dibawa dan tidak jadi templat. `channels/<kanal>/styles/` mulai
kosong; gaya baru hanya masuk sesudah pilot lulus vonis mata Adryan,
menunggu sistem gaya baru dari Adryan.

Delapan kanal: Jaritangan, enam niche Vexy (Berkas Warga, Mesin Bantu,
Meja Pikiran, Anatomi Pasar, Pintu Sunyi, Arsip Waktu), dan Format 3
(Suararumput Bergoyang).

## Peta folder

```
AveniaSTD/
├── channels/            # per kanal, dipisah rapi
│   └── <kanal>/
│       ├── channel.yaml # identitas kanal + aturan khas
│       ├── accounts/    # per akun platform, hanya config terbit
│       ├── styles/      # gaya dirombak total; kosong, gaya baru sesudah pilot lulus vonis mata
│       └── episodes/    # penunjuk ke artifacts/<kanal>/
├── skills/_bersama/     # sembilan skill lintas kanal: poster-editorial-kinetik, gerak-hemat, narasi-panduan-singkat, bedah-video-referensi, animasi-karakter-bergerak, prinsip-gerakan-kamera, pencari-perancang-konten, perancang-vo-narasi, storyboard-adegan
├── kit/                 # primitif adegan RAEA bersama lintas kanal
├── scenes/contoh/       # scene spec contoh + adegan raea contoh
├── workflow/            # pipa 01-07, satu README per tahap
├── tools/               # preflight.py, manifest.py, gabung.py, setup-raea.sh
├── docs/                # ATURAN-TERKUNCI, ARTIFACT, PREFLIGHT
├── assets/              # hanya aset berlisensi tercatat per berkas
└── artifacts/           # gitignored kecuali README; per kanal per episode
    └── <kanal>/<ep-id>_<slug>/  manifest.json + 00_plan..05_publish
```

Kode bersama tidak diduplikasi per akun: akun hanya config terbit di
`channels/<kanal>/accounts/`, gaya hanya di `channels/<kanal>/styles/`,
primitif bersama di `kit/`.

## Cara kerja singkat

1. Episode lahir di `artifacts/<kanal>/<ep-id>_<slug>/` (lihat docs/ARTIFACT.md).
2. Tahap workflow 01-07 berjalan berurutan, manifest diperbarui tiap tahap.
3. Tidak ada render penuh sebelum `tools/preflight.py` lulus (docs/PREFLIGHT.md).
4. Render RAEA: InstaBox pekerja utama, VM cadangan. deb-arya tidak bisa
   menjalankan raea (tidak ada build Linux ARM64).
5. QC pasca-render terukur, lalu paket terbit; crosspost IG+FB diverifikasi
   dua permukaan dan dilaporkan dua URL.

## Status

Kerangka awal. Belum terbukti: pilot vertikal Jaritangan, pilot panjang
Vexy ber-chunk, pilot 3D/rays. Repo lama jangan dihapus sebelum ketiganya
lulus dan dua produksi sukses per jalur terbit dari repo ini.

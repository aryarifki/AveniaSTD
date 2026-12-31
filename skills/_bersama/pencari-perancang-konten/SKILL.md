---
name: pencari-perancang-konten
description: Mencari dan merancang konten dua kanal AveniaSTD, jaritangan psikologi uang dan format3 satir orang pertama. Kartu ide terstruktur, jangkar fakta per kanal, uji kejenuhan, brief terukur di 00_plan, status mesin terpisah dari persetujuan Adryan. Dipakai di workflow 01 sebelum naskah, VO, dan storyboard.
---

# Pencari dan Perancang Konten

Basis rancangan: struktur agent lain yang dibandingkan 30 Desember
2026, dibersihkan atas keputusan Adryan 31 Desember 2026 menjadi dua
kanal dan tanpa aturan produksi lama. Yang dipertahankan dari sistem
sebelumnya hanya kontrak artifact dan QC preflight.

Keluaran tahap ini: kartu ide dan brief terukur di
`styles/format-N/artifacts/<ep-id>_<slug>/00_plan/`, tercatat di
`manifest.json`, siap dinilai Adryan lalu diteruskan ke
perancang-vo-narasi dan storyboard-adegan. Workflow 01, artifact
`00_plan` sampai `05_publish` sesuai docs/ARTIFACT.md.

## Dua kanal, dipilih dulu

- `jaritangan`: psikologi uang, orang kedua, hangat dan menusuk
  pelan, contoh dompet sehari-hari.
- `format3`: satir orang pertama, roasting frontal bertegangan,
  serang logika bukan orang.

Kanal dipilih sebelum hook dirancang; bentuk hook mengikuti profil
narasi kanal itu. Ide yang tidak jelas kanalnya belum jadi kartu.

## Sumber ide

Pertanyaan dan keluhan penonton, data atau peristiwa berjangkar,
pengamatan sendiri, dan bedah referensi dengan skill
bedah-video-referensi. Sistem referensi boleh dipelajari, isi, aset,
dan kata referensi tidak disalin. Satu kartu satu topik sempit yang
janjinya bisa dibayar isi dalam durasi target.

## Jangkar fakta

Setiap klaim faktual dicatat empat unsur: klaim, sumber, tanggal
cek, status `TERVERIFIKASI` atau `PERLU VERIFIKASI`. Klaim
`PERLU VERIFIKASI` tidak naik naskah. Dua jalan keluar bila jangkar
tidak kunjung terverifikasi: buang klaimnya, atau tahan kartunya di
`00_plan`.

Jangkar wajib per kanal:

- Jaritangan: angka uang punya hitungan yang bisa diaudit dan
  konteksnya (per hari, per bulan, per tahun); data contoh ilustrasi
  dilabeli contoh, bukan data survei; produk atau layanan keuangan
  disebut dengan nama resmi dan tanggal ceknya; janji hasil dan
  rekomendasi beli/jual dilarang.
- Format3: teks klaim asli yang disatirkan dicatat apa adanya dengan
  sumber dan tanggalnya; bedakan fakta, kutipan, dan tafsir satir;
  sasaran adalah logika klaim, bukan pribadi orang.

Konsep dan opini ditandai sebagai konsep, tidak menyamar jadi fakta.

## Uji kejenuhan dan duplikasi

- Bentuk hook atau sub-tema yang sama maksimal dua episode
  berurutan di kanal yang sama; yang ketiga wajib ganti sudut.
- Kartu dibandingkan dengan episode dan kartu sebelumnya di kanal
  itu: topik, hook, kata kunci, dan simpulan tidak mengulang tanpa
  sudut baru yang dinyatakan.
- Ide harus bisa divisualkan sebagai adegan bergerak, bukan hanya
  daftar poin di layar.

## Kartu ide terstruktur

Kartu disimpan `00_plan/kartu-ide.json` plus ringkasan terbaca
`00_plan/KARTU-IDE.md`, field minimal:

```json
{
  "id": "", "channel": "jaritangan|format3", "style": "",
  "hook_promise": "", "points": [""],
  "keywords": [""], "duration_s": 30,
  "anchors": [{"claim": "", "source": "", "checked_at": "",
               "status": "TERVERIFIKASI|PERLU VERIFIKASI"}],
  "risks": [""], "status_plan": "DRAF|SIAP_VONIS|TAHAN_VERIFIKASI"
}
```

`format` wajib menyebut nomor format (`styles/format-N/`); `style`
hanya gaya resmi format itu di `styles/format-N/README.md` atau
`pilot-baru` bila episode ini pilot gaya. Gaya baru tidak dianggap
resmi sebelum pilotnya lulus vonis mata Adryan.

## Brief terukur dan manifest

Kartu yang lolos uji menjadi `00_plan/BRIEF.md` dan
`00_plan/brief.json` mengikuti
`workflow/01-riset-naskah/BRIEF-TERUKUR.md`: segmen menutup durasi
penuh tanpa celah, frames tepat durasi kali fps, audio_samples tepat
durasi kali sample rate, kata kunci dan prinsip gerak per segmen,
larangan eksplisit, aset berlisensi tercatat. Tidak ada pembulatan
toleran; angka tidak pas berarti brief gagal preflight.

Pemetaan ke manifest: kanal, episode, slug, judul, `master_spec`,
jangkar fakta, aset dan lisensi, beban biaya, status tahap.
Dua keluarga status tidak dicampur:

- Status mesin: hasil preflight `LULUS` / `GAGAL` /
  `TIDAK BISA DIPERIKSA` per pemeriksaan.
- Status persetujuan: `PENDING` / `APPROVED` / `REJECTED` untuk
  vonis Adryan. Mesin lulus bukan berarti Adryan menyetujui, dan
  sebaliknya.

## Gerbang dan larangan

- Satu rekomendasi utama diajukan ke Adryan beserta alasannya, bukan
  daftar tanpa penilaian. Naskah penuh menunggu kartu disetujui,
  kecuali Adryan memerintahkan jalan langsung.
- Generate berbayar dan posting butuh persetujuan Adryan.
- Dilarang mengarang fakta, angka, sumber, atau tanggal cek;
  mengutip contoh ilustrasi seolah terverifikasi; menjanjikan hasil
  keuangan; menyerang pribadi di Format3.
- Pemeriksaan sebelum lanjut: kanal dan gaya jelas, janji hook
  terbayar poin, semua jangkar inti TERVERIFIKASI, uji kejenuhan
  lulus, brief terukur lulus `tools/preflight.py`.

## Durasi menyesuaikan isi

Keputusan Adryan 31 Desember 2026: durasi tidak ditetapkan angka
tetap. Durasi diturunkan dari isi konten, bukan isi dipaksa masuk
angka. Kartu ide menetapkan kedalaman isi lebih dulu: janji hook,
jumlah poin, contoh yang membuktikan tiap poin, simpulan, dan CTA,
lalu perkiraan durasi dihitung dari perkiraan jumlah kata naskah
pada kecepatan target kanal. Kartu yang isinya belum cukup untuk
terasa utuh belum jadi kartu master, seberapa pun pas durasinya.
Pilot boleh pendek karena tugasnya membuktikan gaya; konten master
siap unggah wajib terasa utuh, hook terbayar, poin bercontoh,
simpulan kembali ke hook, dan tidak boleh lebih pendek dari pilot
tanpa alasan isi yang dinyatakan di kartu.

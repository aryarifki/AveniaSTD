---
name: voice-over
description: Gunakan saat merancang narasi VO, menyiapkan teks ucap/catatan pengarahan, menjalankan generate Voice Over (Gemini TTS), mengaudit kecepatan/jeda/micro-fade, menyelaraskan batas beat dari alignment kata, merencanakan backsound & SFX, atau memutuskan status take VO di repo AveniaSTD.
---

# Voice Over (VO) AveniaSTD

Skill lintas format untuk seluruh produksi Voice Over di repo AveniaSTD (Format 1–5).

**Hukum inti:** Generate VO wajib memakai `gemini-3.8-flash-tts` dengan gaya pengarahan studio, suara `Orus` untuk Jaritangan, tanpa fallback diam-diam, tanpa time-stretch, tanpa pembagian beat rata, tanpa batas 60 detik, tanpa caption bakar, tanpa kloning suara, dan tanpa ElevenLabs. **Telinga Adryan adalah satu-satunya penilai VO.**

---

## 1. Tabel Acuan Cepat

| Aspek | Aturan Wajib | Acuan Studio Nyata / Catatan |
| :--- | :--- | :--- |
| **Model TTS** | `gemini-3.8-flash-tts` (`--no-fallback`) | Ganti model diam-diam **dilarang** |
| **Suara Jaritangan** | `Orus` (Gemini TTS) | Diputuskan Adryan 31 Des 2026 |
| **Suara Format 3** | **Belum dipilih** | Menunggu vonis Adryan; **kloning suara dilarang** |
| **Layanan ditolak** | **ElevenLabs ditolak** | Jangan pernah dipakai atau diusulkan sebagai pengganti |
| **Kecepatan bicara** | **125–140 kpm** (durasi total) | Audit studio nyata: **130–133 kpm**; di luar rentang **dilaporkan, tidak di-time-stretch** |
| **Jeda antar kalimat** | **0,85–1,00 detik** | Audit studio nyata: **0,90–0,93 detik** |
| **Sambung jeda** | **Micro-fade 5–10 ms** | Mencegah klik/pop pada titik sambung audio |
| **Durasi** | Menyesuaikan isi, **tanpa batas 60 detik** | Naskah tidak dipotong/dipanjangkan mengejar angka |
| **Alignment & beat** | Dari **alignment kata sebenarnya** | Pembagian sama rata **dilarang**; kata kunci maksimal **3 frame** |
| **Caption karaoke** | **Dilarang dibakar ke video** | Kecuali Adryan memintanya eksplisit untuk episode itu |
| **Backsound & SFX** | Dirancang **sejak menyusun teks narasi** | Mood dari tema, titik SFX dari kata/beat, level di bawah VO, lisensi tercatat per berkas |
| **Pencatatan** | Model penghasil VO dicatat di **`VO-STATUS`** dan **`manifest.json`** | Wajib untuk setiap take, termasuk take gagal |
| **Penilai akhir** | **Telinga Adryan** | Wajib vonis telinga sebelum render penuh |

---

## 2. Model, Suara, dan Gaya Pengarahan

1. **Model wajib `gemini-3.8-flash-tts`**:
   - Jalankan `python3 tools/vo-gemini.py <teks-ucap> --voice Orus --model gemini-3.8-flash-tts --no-fallback --out <path>.wav`.
   - Fallback di `tools/vo-gemini.py` sudah dimatikan permanen; flag `--no-fallback` tetap boleh dipasang untuk kompatibilitas.
   - **Dilarang diam-diam mengganti model** (misalnya ke `gemini-2.5-flash-preview-tts` atau `gemini-3.1-flash-tts-preview`), karena mengganti model mengubah karakter, ekspresi, dan kecepatan suara.
2. **Suara per kanal**:
   - **Jaritangan**: suara **`Orus`**.
   - **Format 3 (`@suararumput.bergoyang`)**: suara **belum dipilih** — jangan mengarang atau meminjam suara sebelum ada vonis Adryan.
   - **Kloning suara dilarang** untuk kanal dan format mana pun.
   - **ElevenLabs ditolak** — jangan dipakai sebagai jalur utama, cadangan, maupun uji coba.
3. **Gaya pengarahan studio**:
   - Teks ucap dan catatan pengarahan dipisah (berkas terpisah lewat `--style-file` atau `--style`; `tools/vo-gemini.py` mengirim arahan gaya lewat `annotations` `speech_metadata.style` pada Interactions API, bukan ditempel di dalam teks transkrip).
   - Kata pertama VO harus sama persis dengan kalimat pertama naskah.
   - Untuk naskah berbahasa Indonesia, eja `QRIS` sebagai `"kris"` di teks ucap TTS/VO (sesuai `docs/ATURAN-TERKUNCI.md`).
4. **Kondisi Take GAGAL**:
   - Model utama `gemini-3.8-flash-tts` gagal dipanggil / error API, **atau**
   - Model utama membaca teks gaya pengarahan dengan lantang (mis. durasi jauh di atas kewajaran atau terdeteksi saat audit).
   - Tindakan wajib: tandai **take GAGAL**, **hentikan** (jangan fallback ke model lain), catat di `VO-STATUS` dan `manifest.json`, **laporkan** ke Adryan dan minta vonisnya.

---

## 3. Kecepatan, Jeda, Micro-Fade, dan Durasi

1. **Kecepatan target 125–140 kata per menit (kpm)** dihitung dari jumlah kata naskah terhadap durasi total VO.
   - Acuan audit studio nyata (Dana Pinjol & Dividen): **130–133 kpm**.
   - Jika hasil berada di luar `125–140 kpm`: **laporkan angka sebenarnya** ke Adryan. **Dilarang melakukan time-stretch** untuk memaksa masuk rentang.
2. **Jeda antar kalimat 0,85–1,00 detik** (acuan audit studio nyata: **0,90–0,93 detik**).
3. **Sambung jeda dengan micro-fade 5–10 milidetik** di setiap titik potong/sambung agar transisi audio bebas klik/pop.
4. **Durasi menyesuaikan isi, tanpa batas 60 detik.**
   - Naskah **dilarang dipotong** agar muat 60 detik.
   - Naskah **dilarang dipanjangkan** hanya untuk mengejar target durasi.

---

## 4. Alignment Kata, Batas Beat, dan Caption

1. **Batas beat wajib berasal dari alignment kata sebenarnya** pada berkas VO hasil generate.
   - **Pembagian durasi sama rata** antar beat (mis. `total_durasi / jumlah_beat`) **dilarang**.
2. **Kata kunci** di layar wajib selaras dengan ucapan VO dengan **toleransi maksimal 3 frame**.
3. **Caption karaoke / kalimat berjalan yang dibakar ke video dilarang** kecuali Adryan memintanya secara eksplisit untuk episode itu.
   - Alignment kata hanya dipakai sebagai alat sinkronisasi beat dan elemen visual.

---

## 5. Backsound dan SFX

Rancang backsound dan SFX **sejak tahap menyusun teks narasi**, bukan ditempel di akhir:

1. **Mood backsound** diturunkan langsung dari tema episode.
2. **Titik SFX** ditentukan dari kata kunci dan beat narasi (acuan daftar berkas bersama ada di `assets/sfx/README.md`).
3. **Level audio**: backsound dan SFX wajib berada **di bawah VO** sehingga narasi tetap dominan dan jelas.
4. **Lisensi tercatat per berkas** di `manifest.json` sebelum aset dipakai (perhatikan peringatan di `assets/sfx/README.md`: lisensi 10 berkas `free-sfx-vol1-*.wav` wajib diverifikasi sebelum distribusi/publikasi komersial).

---

## 6. Alur Eksekusi & Pencatatan Wajib

1. **Sebelum generate berbayar**: pastikan sudah ada **persetujuan Adryan**.
2. **Susun teks narasi + rencana audio**: pisahkan berkas teks ucap dan catatan pengarahan; tentukan mood backsound dan titik SFX per kata/beat.
3. **Generate VO**:
   ```bash
   python3 tools/vo-gemini.py <path/teks-ucap.txt> \
     --voice Orus \
     --model gemini-3.8-flash-tts \
     --no-fallback \
     --out <path/01_audio/vo.wav>
   ```
   *(Untuk Format 3: berhenti sampai Adryan menetapkan suara.)*
   **Keamanan kredensial**: `GEMINI_API_KEY` dibaca dari env atau diekstrak programatis oleh skrip — **jangan pernah** mencetak atau menyimpan API key ke berkas/log.
4. **Audit teknis (lapor, bukan mengakali)**:
   - Pastikan model yang benar-benar menghasilkan berkas adalah `gemini-3.8-flash-tts` dan teks gaya tidak ikut terbaca.
   - Hitung kecepatan (kpm), cek jeda antar kalimat (`0,85–1,00 dtk`), pastikan micro-fade `5–10 ms` pada setiap sambung jeda.
   - Jalankan alignment kata sebenarnya untuk menentukan batas beat dan cek kata kunci (≤ `3 frame`).
5. **Catat di `VO-STATUS` dan `manifest.json`**:
   - Nama berkas keluaran di `01_audio/`
   - **`model` penghasil VO** (wajib persis: `gemini-3.8-flash-tts`)
   - `voice` (mis. `Orus`)
   - Status take (`LULUS_TEKNIS` / `GAGAL` + alasan bila gagal)
   - Angka audit: durasi total, jumlah kata, **kpm**, rentang jeda antar kalimat, catatan micro-fade
   - Rujukan sumber alignment kata
   - Daftar berkas backsound & SFX beserta titik beat/kata, level relatif di bawah VO, dan status **lisensi per berkas**
6. **Gerbang vonis Adryan**: serahkan hasil ke Adryan untuk dinilai dengan telinga. **Tidak ada render penuh** sebelum vonis telinga Adryan keluar.

---

## 7. Rasionalisasi yang Ditolak (Jebakan Umum)

| Rasionalisasi | Kenyataan & Tindakan Wajib |
| :--- | :--- |
| "Model `gemini-3.8-flash-tts` sedang error, saya pakai fallback dulu biar cepat." | **Dilarang.** Fallback mengubah karakter, ekspresi, dan kecepatan. Tandai take **GAGAL**, laporkan, minta vonis Adryan. |
| "Teks gaya ikut terbaca, saya pindah ke `gemini-2.5-flash-preview-tts` sesuai peringatan skrip." | **Dilarang.** Membaca teks gaya berarti take **GAGAL**. Laporkan dan minta vonis Adryan. |
| "Kecepatannya 148 kpm, saya time-stretch sedikit biar masuk 125–140." | **Dilarang.** Laporkan angka sebenarnya apa adanya; tidak boleh di-time-stretch. |
| "Durasinya 74 detik, saya pangkas naskah biar pas 60 detik." | **Dilarang.** Tidak ada batas 60 detik. Durasi mengikuti isi naskah. |
| "Belum sempat alignment kata, saya bagi rata saja durasi beat-nya." | **Dilarang.** Batas beat wajib dari alignment kata sebenarnya (toleransi kata kunci ≤ 3 frame). |
| "Biar lebih menarik, saya bakar caption karaoke di bawah." | **Dilarang** kecuali Adryan memintanya secara eksplisit untuk episode tersebut. |
| "Suara Format 3 belum ada, saya kloning suara / pakai ElevenLabs saja." | **Dilarang.** Kloning suara dilarang dan ElevenLabs ditolak. Tunggu vonis suara Adryan. |
| "Menurut metrik sudah bagus, saya lanjut render penuh." | **Dilarang.** Telinga Adryan satu-satunya penilai VO; tunggu vonisnya. |

---

## 8. Tanda Bahaya (Red Flags) — Hentikan Jika Terjadi

- Menjalankan `tools/vo-gemini.py` tanpa flag `--no-fallback`.
- `VO-STATUS` atau `manifest.json` tidak mencantumkan model penghasil VO.
- Ada perintah `ffmpeg atempo` / time-stretch pada berkas VO.
- Ada rumus pembagian beat rata seperti `duration / len(beats)`.
- Ada rencana atau kode pembakaran caption karaoke tanpa permintaan eksplisit Adryan untuk episode itu.
- Menyebut atau memakai `ElevenLabs` atau layanan kloning suara.
- Titik sambung jeda tidak memakai micro-fade `5–10 ms`.
- Backsound/SFX baru dipilih setelah video hampir selesai, atau tidak memiliki catatan lisensi per berkas.

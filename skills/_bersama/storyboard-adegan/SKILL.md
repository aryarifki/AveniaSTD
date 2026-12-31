---
name: storyboard-adegan
description: Skema scene-spec.json dan aturan koreografi storyboard adegan RAEA (1080x1920, 30fps). Mewajibkan parameter terukur untuk zona tata letak dinamis, transisi mekanis (5-12 frame), rig kamera parallax, dan alignment kata VO sebenarnya.
---

# Storyboard Adegan

Storyboard di AveniaSTD adalah **`00_plan/scene-spec.json`** yang menjadi sumber kebenaran langsung bagi kode adegan RAEA (`adegan.tsx`). Setiap parameter visual, gerak, transisi, dan kamera wajib tertulis sebagai angka/nama teknik yang bisa dieksekusi tanpa menebak.

---

## 1. Skema Beat Terstruktur (`scene-spec.json`)

Setiap beat wajib mengisi seluruh field berikut:

```json
{
  "id": "b1",
  "in_frame": 0,
  "out_frame": 122,
  "in_sample": 0,
  "out_sample": 195200,
  "word_anchor": { "first": "gaji", "last": "juga?", "keyword": "HABIS", "keyword_time_s": 2.58 },
  "screen_text": {
    "intro": "gaji naik, tapi tetap",
    "keyword": "HABIS",
    "sub": "di akhir bulan juga?",
    "keyword_accent": "tilted_pill"
  },
  "composition_zone": "B_subjek_atas_teks_bawah",
  "anchor_circle": { "cx": 540, "cy": 560, "r": 250, "mode": "solid_behind" },
  "camera": {
    "move": "dolly_in",
    "purpose": "menekankan paradoks hook lalu masuk portal",
    "scale_from": 1.0,
    "scale_to": 1.05,
    "pan_x": 0,
    "pan_y": 0,
    "parallax": true
  },
  "motion_principles": ["easing_out_back", "stagger_3f", "hold_55pct"],
  "transition_out": {
    "type": "zoom_portal",
    "duration_frames": 10,
    "anchor_carry": "huruf O / pusat toples",
    "direction": "in_center"
  },
  "safe_zone": { "x_min": 86, "x_max": 994, "y_min": 260, "y_max": 1536 },
  "audio_cue": "whoosh_masuk + tick_on_keyword",
  "assets": [],
  "fact_refs": [],
  "verify": ["keyword HABIS muncul <= 3f dari t=2.58s", "zona B tidak tabrakan dengan b2"]
}
```

---

## 2. Aturan Kontrak Timing & VO

- **Interval setengah terbuka `[in_frame, out_frame)`**: beat berikutnya mulai tepat di `out_frame` beat ini, tanpa celah dan tanpa tumpang tindih. Beat terakhir berakhir tepat di total `frames` brief.
- **Durasi menyesuaikan isi**: Tidak ada batas durasi maksimal tetap; jumlah beat mengikuti gagasan naskah.
- **VO Terkunci**: Suara Orus (`gemini-3.8-flash-tts`), `130–133 wpm`, jeda kalimat `0,90–0,93 detik`.
- **Alignment Kata Sebenarnya**: `keyword_time_s` berasal dari timestamp kata sebenarnya (toleransi `<= 3 frame` = `0.10s`). Tanpa caption karaoke bakar.
- **Backsound & SFX**: `audio_cue` dirancang sejak menyusun teks narasi dan menempel pada peristiwa gerak (`transition_out` dan onset `keyword`).

- **Isyarat audio per beat**: Wajib terisi dari rancangan narasi skill `perancang-vo-narasi`: mood dan dinamika backsound bab itu, titik SFX pada kata/ilustrasi beat itu, dan level relatif terhadap VO. Beat tanpa isyarat audio dinyatakan hening yang dirancang.
- **Gaya resmi kanal**: Mengikuti `channels/<kanal>/styles/`; gaya yang belum lulus pilot bervonis mata Adryan dinyatakan pilot.

---

## 3. Aturan Anti-Monoton Storyboard (Wajib Lolos Sebelum Coding RAEA)

1. **Variasi `composition_zone`**: Tidak boleh ada 2 beat berurutan yang memakai nilai `composition_zone` yang sama (`A_teks_atas`, `B_teks_bawah`, `C_teks_tengah`, `D_split_diagonal`).
2. **Variasi `transition_out.type`**: Tidak boleh memakai `crossfade` / pudar di tempat. Wajib memilih dari 5 transisi mekanis (`zoom_portal`, `split_curtain`, `ring_iris`, `slash_wipe`, `contrast_cut`) dengan `duration_frames` antara `5–12 frame`. Tidak boleh memakai transisi yang sama > 2 kali berturut-turut.
3. **Variasi `keyword_accent`**: Bergantian antara `orange_text`, `caret_wipe`, `selection_box`, `tilted_pill`, dan `strikethrough_slash`.
4. **Rig Kamera Aktif**: Maksimal 2 beat boleh memakai `camera.move: "hold"`; sisanya wajib memiliki `scale_from/to` atau `pan_x/y` dengan `parallax: true`.
5. **Minimal 1 Beat Diam + 1 Beat Kontras Penuh**: Tandai minimal 1 beat sebagai *Beat Diam* (`hold >= 45 frame`) dan opsional 1 beat pra-penutup sebagai *Contrast Cut* gelap penuh sebelum penutup blueprint.

---

## 4. Sampel & Gerbang Sebelum Render Penuh

- **Sampel Wajib**: Periksa beat hook (`b1`), transisi pertama (`b1 -> b2`), 1 beat diagram/stagger terpadat, dan penutup (`last-1 -> last`).
- **Status terpisah**: Status mesin `tools/preflight.py` (`LULUS`/`GAGAL`/`TIDAK BISA DIPERIKSA`) terpisah dari vonis mata Adryan (`PENDING`/`APPROVED`/`REJECTED`). Render penuh menunggu preflight lulus dan sampel `APPROVED`.
- **Teks Layar Bersih**: Hanya teks penonton (`intro`, `keyword`, `sub`, label ilustrasi bila ada angka contoh). Dilarang menampilkan ID beat, nama teknik, atau klaim `PERLU VERIFIKASI`.

---

## 5. Sampul, Metadata, dan Aset

- **Sampul & metadata**: Slot sampul dan draf metadata (frame sampul, judul, teks sampul persis) ditentukan sejak storyboard; metadata final dan posting menunggu persetujuan Adryan di workflow 07.
- **Aset berlisensi**: Setiap aset, termasuk font, lisensinya tercatat per berkas sebelum render; aset berbayar butuh persetujuan Adryan. Dilarang mengubah `05_publish` yang sudah terbit.
- **Koreografi morph poster-kinetik**: Subjek visual berbeda dan bermakna tiap beat, elemen lama bertransformasi ke elemen baru, lingkaran jangkar berubah fungsi antar beat, teks berpindah posisi/skala mengikuti ucapan, dan transisi pudar grup dilarang. Rincian gaya hidup di `channels/jaritangan/styles/poster-kinetik/README.md`.

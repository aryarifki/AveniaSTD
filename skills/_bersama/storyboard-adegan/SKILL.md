---
name: storyboard-adegan
description: Skema scene-spec.json dan kontrak storyboard adegan HyperFrames + GSAP (1080x1920, 30fps) lintas kanal. Mewajibkan kolom anchor_element, composition_zone, transition_out, camera, audio_cue, serta daftar transisi dan detail satu-satu.
---

# Storyboard Adegan (HyperFrames + GSAP)

Storyboard di AveniaSTD adalah **`00_plan/scene-spec.json`** yang menjadi sumber kebenaran langsung bagi komposisi adegan HyperFrames (`index.html` + GSAP timeline ter-seek lewat `hf-seek`). Setiap parameter visual, gerak, transisi, dan kamera wajib tertulis sebagai angka/nama teknik yang bisa dieksekusi tanpa menebak.

Skill ini hanya mengatur **kontrak dan kolom lintas format**. Aturan koreografi khas gaya (wujud jangkar, daftar zona, daftar transisi, daftar aksen kata kunci, HUD) hidup di skill gaya masing-masing di `styles/format-N/skills/`. Daftar gaya resmi per format: `styles/README.md`.

---

## 1. Skema Beat Terstruktur (`scene-spec.json`)

Setiap beat wajib mengisi seluruh field berikut. Nilai yang contohnya bergantung gaya bertanda `»`; nilainya diambil dari skill gaya episode itu, bukan ditentukan skill ini.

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
    "keyword_accent": "» dari skill gaya"
  },
  "composition_zone": "» dari skill gaya",
  "anchor_element": {
    "wujud": "» dari skill gaya, mis. lingkaran",
    "cx": 540,
    "cy": 560,
    "r": 250,
    "mode": "» dari skill gaya, mis. solid_behind"
  },
  "camera": {
    "move": "dolly_in",
    "purpose": "menekankan paradoks hook",
    "scale_from": 1.0,
    "scale_to": 1.05,
    "pan_x": 0,
    "pan_y": 0,
    "parallax": true
  },
  "motion_principles": ["easing_out_back", "stagger_3f", "hold_55pct"],
  "transition_out": {
    "type": "» dari skill gaya / katalog gerak-hemat",
    "duration_frames": 10,
    "anchor_carry": "elemen pembawa antar beat",
    "direction": "in_center",
    "clip_path_from_to": "bentuk awal & akhir sepadan bila memakai clip-path"
  },
  "details": ["daftar detail visual dan ilustrasi satu-satu untuk beat ini"],
  "safe_zone": { "x_min": 86, "x_max": 994, "y_min": 260, "y_max": 1536 },
  "audio_cue": "whoosh_masuk + tick_on_keyword",
  "assets": [],
  "fact_refs": [],
  "verify": ["keyword HABIS muncul <= 3f dari t=2.58s", "anchor_element tetap di zona aman sepanjang beat", "bukti gerak frame demi frame transisi keluar"]
}
```

- `anchor_element` adalah nama generik jangkar komposisi. Wujudnya milik gaya: Format 2 jangkarnya lingkaran oranye, gaya lain boleh bukan lingkaran. Field `wujud` wajib menyebut wujud yang dipakai skill gaya.
- `safe_zone` milik gaya masing-masing; angka di atas contoh Format 2, bukan angka wajib semua gaya.

---

## 2. Aturan Kontrak Timing & VO

- **Interval setengah terbuka `[in_frame, out_frame)`**: beat berikutnya mulai tepat di `out_frame` beat ini, tanpa celah dan tanpa tumpang tindih. Beat terakhir berakhir tepat di total `frames` brief.
- **Durasi menyesuaikan isi**: Tidak ada batas durasi maksimal tetap; jumlah beat mengikuti gagasan naskah.
- **VO Terkunci**: Suara Orus (`gemini-3.8-flash-tts`), `125–140 wpm` (ideal `130–133 wpm`), jeda kalimat **`0,90–0,93 detik`**. Pengucapan `QRIS` ditulis **`kris`** pada input TTS.
- **Alignment Kata Sebenarnya**: `keyword_time_s` berasal dari timestamp kata sebenarnya (toleransi `<= 3 frame` = `0.10s`). Tanpa caption karaoke bakar.
- **Data grafis wajib masuk narasi**: setiap angka/data grafis di layar wajib disebut dan selaras dengan kalimat VO.
- **Backsound & SFX**: `audio_cue` dirancang sejak menyusun teks narasi dan menempel pada peristiwa gerak (`transition_out` dan onset `keyword`).
- **Isyarat audio per beat**: Wajib terisi dari rancangan narasi skill `perancang-vo-narasi`: mood dan dinamika backsound bab itu, titik SFX pada kata/ilustrasi beat itu, dan level relatif terhadap VO. Beat tanpa isyarat audio dinyatakan hening yang dirancang.
- **Gaya resmi format**: Mengikuti `styles/format-N/`; gaya yang belum lulus pilot bervonis mata Adryan dinyatakan pilot.

---

## 3. Aturan Anti-Monoton & Gerbang Pilot (Wajib Lolos Sebelum Coding HyperFrames)

Aturan ini mewajibkan **kolomnya terisi dan bervariasi**; daftar nilai sah tiap kolom milik skill gaya episode itu. Storyboard tidak menetapkan wujud zona, transisi, atau aksen.

1. **Variasi `composition_zone`**: Tidak boleh ada 2 beat berurutan yang memakai nilai yang sama. Nilai sah diambil dari daftar zona di skill gaya episode itu.
2. **Variasi `transition_out.type`**: Tidak boleh memakai `crossfade` / pudar di tempat (kecuali gaya yang skill-nya mengizinkan, mis. Format 4 `crossfade_lembut`). Wajib memilih nama transisi dari daftar di skill gaya episode itu / katalog `gerak-hemat` dengan `duration_frames` antara `5–12 frame` (`20–24 frame` untuk `liquid_wave_flood`). Transisi yang sama tidak boleh dipakai lebih dari 2 kali berturut-turut. **Satu transisi selesai sebelum beat berikutnya masuk** (beat lama wajib `autoAlpha: 0, visibility: "hidden"` di batas akhir transisi; overlap hanya yang dirancang eksplisit di katalog).
3. **Variasi `keyword_accent`**: Nilai bergantian; daftar aksen sah milik skill gaya episode itu, dan aksen yang sama tidak dipakai lebih dari 2 beat berturut-turut.
4. **Rig Kamera Aktif**: Maksimal 2 beat boleh memakai `camera.move: "hold"`; sisanya wajib memiliki `scale_from/to` atau `pan_x/y` dengan `parallax: true` (`0.35 / 0.75 / 1.0`). Angka rig dipegang skill `prinsip-gerakan-kamera`.
5. **Beat Diam**: Tandai minimal 1 beat sebagai *Beat Diam* (`hold >= 45 frame`).
6. **Daftar Transisi dan Detail Satu-Satu**: Brief produksi dan `scene-spec.json` wajib merinci seluruh transisi dan detail visual satu-satu; **tidak ada transisi atau detail yang boleh disederhanakan** saat coding.
7. **`clipPath` `fromTo` Sepadan**: Bila transisi atau reveal memakai CSS `clip-path`, wajib pakai `gsap.fromTo()` dengan bentuk awal dan akhir sepadan.
8. **Subjek Ilustrasi Wajib per Frame**: Subjek utama wajib tampil dan terbaca di setiap frame (termasuk selama transisi dan hold).

---

## 4. Kontrak SFX Terukur (Lintas Format)

SFX mekanis, jadi angkanya berlaku di semua gaya. Berkas lisensi tercatat per berkas di manifest sebelum dipakai (registri `assets/sfx/`).

| Jenis | Pemicu | Durasi | Level relatif | Berkas registri |
|---|---|---|---|---|
| **tick** | onset kata kunci, toleransi `<= 2 frame` dari `keyword_time_s` | `1–2 frame` (`0,03–0,07 s`) | `-18..-15 dB` di bawah puncak VO | `free-sfx-vol1-iphone-notification.wav` / `free-sfx-vol1-mouse-click.wav` |
| **whoosh** | awal `transition_out`, tumpang tindih transisi | `5–8 frame` (`0,17–0,27 s`) | `-12..-9 dB` di bawah puncak VO | `free-sfx-vol1-flash-whoosh.wav` |
| **pop** | kemunculan objek baru, elemen masuk utama | `2–4 frame` (`0,07–0,13 s`) | `-15..-12 dB` di bawah puncak VO | `free-sfx-vol1-button-scrolling.wav` |
| **naik** | data/angka bergerak naik, penghitung berhenti | mengikuti durasi gerak data | `-14..-11 dB` di bawah puncak VO | `free-sfx-vol1-riser-metallic.wav` / `free-sfx-vol1-digital-counting.wav` |
| **koin** | angka uang muncul | `2–4 frame` | `-16..-13 dB` di bawah puncak VO | `free-sfx-vol1-digital-counting.wav` |
| **klik CTA** | satu ajakan penutup | `2–3 frame` | `-15..-12 dB` di bawah puncak VO | `free-sfx-vol1-mouse-click.wav` |

- **Aturan level**: puncak semua SFX wajib di bawah puncak VO beat itu; SFX tidak boleh menutupi kata. Angka dB di atas relatif terhadap puncak VO, bukan angka mutlak master.
- **Aturan tempo**: tick menempel onset kata, bukan awal beat; whoosh menutup transisi, bukan membuka beat; pop dan tick pada beat yang sama dilarang menumpuk.
- **Jumlah**: maksimal 2 SFX per beat, satu SFX per peristiwa gerak. Beat tanpa SFX dinyatakan hening yang dirancang.
- **Larangan**: SFX per frame atau berdenyut terus-menerus, SFX tanpa titik tempel tercatat di `audio_cue`, berkas SFX tanpa lisensi tercatat.

---

## 5. Sampel & Gerbang Sebelum Render Penuh

- **Sampel Wajib**: Periksa beat hook (`b1`), **bukti bergerak frame demi frame tiap transisi** (minimal strip berturutan untuk `b1 -> b2` dan setiap jenis transisi yang dipakai), 1 beat diagram/stagger terpadat, dan penutup (`last-1 -> last`).
- **Status terpisah**: Status mesin `tools/preflight.py` (`LULUS`/`GAGAL`/`TIDAK BISA DIPERIKSA`) terpisah dari vonis mata Adryan (`PENDING`/`APPROVED`/`REJECTED`). Render penuh menunggu preflight lulus dan sampel `APPROVED`.
- **Gerbang cek versi (wajib)**: Sebelum render penuh jalankan `python3 tools/cek-versi.py --format format-N --brief 00_plan/brief.json`. Tabel terpasang/terbaru/status (HyperFrames, skill episode itu lawan commit terbaru repo, Node, ffmpeg, Chromium) dicatat di brief dan manifest. Alat hanya melapor: versi tertinggal dilaporkan, keputusan update milik pengguna, tidak ada update diam-diam di tengah produksi, pin versi dihormati.
- **Teks Layar Bersih & Watermark**: Hanya teks penonton (`intro`, `keyword`, `sub`, label ilustrasi bila ada angka contoh). Watermark kanal tampil kecil dan redup. Dilarang menampilkan ID beat, nama teknik, atau klaim `PERLU VERIFIKASI`.

---

## 6. Sampul, Metadata, dan Aset

- **Sampul & metadata**: Slot sampul dan draf metadata (frame sampul, judul, teks sampul persis) ditentukan sejak storyboard; metadata final dan posting menunggu persetujuan Adryan di workflow 07.
- **Aset berlisensi**: Setiap aset, termasuk font, lisensinya tercatat per berkas sebelum render; aset berbayar butuh persetujuan Adryan. Dilarang mengubah `05_publish` yang sudah terbit.

---

## 7. Rujukan Cakupan Gaya

Aturan koreografi khas gaya (wujud `anchor_element`, daftar `composition_zone`, daftar `transition_out.type`, daftar `keyword_accent`, HUD tetap, palet, tipografi, angka `safe_zone`, penutup) hidup di skill gaya masing-masing:

| Gaya | Skill gaya |
|---|---|
| Format 1 `karakter` | `styles/format-1/skills/animasi-karakter-bergerak/SKILL.md` |
| Format 2 `poster-kinetik` | `styles/format-2/skills/poster-editorial-kinetik/SKILL.md` |
| Format 4 `infografis-data` | `styles/format-4/skills/infografis-data-kinetik/SKILL.md` |
| Format 5 `dunia-3d-realistis` | `styles/format-5/skills/dunia-3d-realistis/SKILL.md` |

Gaya yang belum punya skill gaya belum boleh dirender penuh; bikin skill gayanya dulu dari README gaya, atau tanya Adryan.

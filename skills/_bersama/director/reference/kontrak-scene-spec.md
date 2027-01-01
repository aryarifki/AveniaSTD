# Kontrak `scene-spec.json` & `brief.json` — Director AveniaSTD

Dokumen ini menyambungkan keputusan kreatif Director ke alat pemeriksa yang sudah ada (`tools/preflight.py`, `tools/cek-versi.py`, `tools/qc-angka.py`, `workflow/01-riset-naskah/BRIEF-TERUKUR.md`). **Jangan menambah gerbang QC baru.**

> **Peringatan skema kritis:** `tools/preflight.py` membedakan berkas dengan `if "spec" in spec:` (baris 121).
> - **`00_plan/brief.json` WAJIB memiliki kunci top-level `"spec"`.**
> - **`00_plan/scene-spec.json` DILARANG memiliki kunci top-level `"spec"`.** Gunakan `"canvas"` untuk informasi resolusi, fps, durasi, total frame, dan mesin render.

---

## 1. Skema `00_plan/scene-spec.json` (Keluaran Utama Director)

Contoh skema kanonik untuk satu beat (simbol `»` diisi dari skill gaya episode `styles/format-N/skills/`):

```json
{
  "metadata": {
    "episode": "ep01",
    "slug": "judul-singkat",
    "title": "Judul episode bersih tanpa janji kaya atau rekomendasi",
    "format": "format-N",
    "channel": "jaritangan",
    "style": "» nama gaya folder styles/format-N/",
    "cover_slot": { "frame": 45, "cover_text": "TEKS SAMPUL PERSIS" }
  },
  "canvas": {
    "engine": "hyperframes",
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "total_frames": 540,
    "audio_sample_rate": 48000,
    "total_samples": 864000
  },
  "safe_zone": {
    "x_min": 86,
    "x_max": 994,
    "y_min": 260,
    "y_max": 1536
  },
  "assets": [
    {
      "path": "assets/sfx/free-sfx-vol1-flash-whoosh.wav",
      "source": "assets/sfx/README.md (koleksi vol1)",
      "license": "PERLU VERIFIKASI sebelum publikasi komersial"
    }
  ],
  "segments": [
    {
      "id": "b1",
      "in_frame": 0,
      "out_frame": 108,
      "in_sample": 0,
      "out_sample": 172800,
      "stage": "receipt_feed_stage",
      "layout_fingerprint": "A_teks_atas:receipt_left:dolly_in",
      "composition_zone": "» dari skill gaya episode",
      "anchor_element": {
        "wujud": "» dari skill gaya episode",
        "cx": 540,
        "cy": 960,
        "mode": "» dari skill gaya episode"
      },
      "metaphor": {
        "id": "M01",
        "concept": "kenaikan harga yang merayap diam-diam",
        "object_behavior": "struk belanja memanjang keluar baris demi baris dari celah mesin"
      },
      "illustration": {
        "technique_id": "receipt_feed",
        "family": "A_aliran",
        "entry_pattern": "slot_extrude_stagger_3f",
        "motion_frames": 18,
        "hold_frames": 80,
        "hold_ratio": 0.74,
        "blur_window_frames": 0,
        "blur_during_hold_px": 0,
        "idle_animation": false
      },
      "carry_over": {
        "mode": "momentum_relay",
        "to_segment": "b2",
        "anchor_carry": "arah gulir struk diteruskan ke jatuhan beban di kanan bawah"
      },
      "word_anchor": {
        "first": "harga",
        "last": "diam-diam",
        "keyword": "MERAYAP",
        "keyword_time_s": 2.40
      },
      "beats": [
        { "t": 0.0, "event": "intro_in", "source": "alignment" },
        { "t": 2.4, "event": "keyword_onset", "source": "alignment" },
        { "t": 3.27, "event": "transition_out", "source": "alignment" }
      ],
      "elements": [
        {
          "type": "text",
          "role": "intro",
          "text": "harga kebutuhan pelan-pelan",
          "x": 120,
          "y": 320,
          "w": 820,
          "h": 70
        },
        {
          "type": "text",
          "role": "keyword",
          "text": "MERAYAP",
          "x": 120,
          "y": 400,
          "w": 640,
          "h": 140
        }
      ],
      "camera": {
        "move": "dolly_in",
        "purpose": "menarik perhatian ke baris struk yang makin panjang",
        "scale_from": 1.0,
        "scale_to": 1.05,
        "pan_x": 0,
        "pan_y": -32,
        "parallax": true
      },
      "motion_principles": ["stagger_3f", "easing_out_quart", "hold_55pct"],
      "transition_out": {
        "type": "» dari katalog-transisi / skill gaya",
        "duration_frames": 10,
        "direction": "up_to_down",
        "clip_path_from_to": "fromTo bentuk awal & akhir sepadan bila memakai clip-path",
        "cleanup_at_out_frame": "autoAlpha: 0, visibility: hidden, pointerEvents: none"
      },
      "audio_cue": {
        "bgm_mood": "tegang halus, minimal, level di bawah VO",
        "sfx": [
          { "file": "assets/sfx/free-sfx-vol1-button-scrolling.wav", "at_s": 0.2, "rel_db": -14 },
          { "file": "assets/sfx/free-sfx-vol1-flash-whoosh.wav", "at_s": 3.27, "rel_db": -8 }
        ]
      },
      "details": [
        "mesin pencetak struk di atas garis aman bawah",
        "5 baris belanja keluar stagger 3 frame tanpa blur di masa hold"
      ],
      "director_rationale": "Struk yang terus memanjang membuat penonton langsung merasakan akumulasi biaya tanpa satu pun kalimat penjelasan tambahan.",
      "fact_refs": [],
      "verify": [
        "kata kunci MERAYAP muncul <= 3 frame dari t=2.40s",
        "hold_ratio >= 0.55 dan blur tepat 0px saat hold",
        "bukti gerak frame demi frame transisi keluar [98..108)"
      ]
    }
  ]
}
```

### Aturan Interval & Nilai Wajib
- **Interval setengah terbuka `[in_frame, out_frame)`**: `b[i].out_frame == b[i+1].in_frame`, `b[0].in_frame == 0`, `b[-1].out_frame == canvas.total_frames`. Pola sama berlaku untuk `in_sample` dan `out_sample`.
- **`safe_zone` berangka**: diambil dari skill gaya episode (mis. Format 2: `x 86..994`, `y 260..1536`; Format 1/4: `x 80..1000`, `y 140..1650`). Semua `elements[]` bertipe `"text"` wajib berada utuh di dalamnya termasuk setelah kompensasi gerak kamera.
- **`hold_ratio`**: `hold_frames / (out_frame - in_frame)` wajib **`>= 0.55`**.
- **Teks layar bersih**: hanya frasa pengantar (`intro`), kata kunci (`keyword`), dan opsional `sub` pendek. **Dilarang** memunculkan kata/pola internal (`beat`, `segmen`, `adegan`, `chunk`, `scene-spec`, `manifest`, `#1..#99`, `Selanjutnya`, `00_plan..05_publish`) di `elements[].text`. Caption karaoke/kalimat berjalan dibakar **dilarang** kecuali Adryan memintanya untuk episode itu.
- **Angka `beats[].t`**: seluruhnya wajib menaik dan `source: "alignment"` (dari alignment kata VO sebenarnya).

---

## 2. Skema `00_plan/brief.json` (Pendamping `BRIEF.md`)

Selaras dengan `workflow/01-riset-naskah/BRIEF-TERUKUR.md` dan `periksa_brief()` pada `tools/preflight.py`:

```json
{
  "format": "format-N",
  "channel": "jaritangan",
  "account": "instagram-jaritangan.studio",
  "style": "» nama gaya folder styles/format-N/",
  "hook_promise": "Satu kalimat janji yang dibayar seluruh isi episode.",
  "spec": {
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "duration_s": 18,
    "frames": 540,
    "audio_sample_rate": 48000,
    "audio_samples": 864000
  },
  "render_env": {
    "engine": "hyperframes",
    "mesin": "instabox-muse-vm",
    "pilihan_lain": ["colab", "vm-antigravity"],
    "renderer": "swiftshader",
    "biaya_per_frame_s": "UNVERIFIED"
  },
  "segments": [
    {
      "id": "b1",
      "start_s": 0,
      "end_s": 3.6,
      "narration": "Harga kebutuhan pelan-pelan merayap diam-diam.",
      "keyword": "MERAYAP",
      "motion_principles": ["stagger_3f", "easing_out_quart", "hold_55pct"]
    }
  ],
  "daftar_transisi": [
    { "dari": "b1", "ke": "b2", "type": "spill_wipe", "duration_frames": 10 }
  ],
  "daftar_detail": [
    { "segment": "b1", "item": "struk belanja 5 baris keluar dari celah mesin" }
  ],
  "forbidden": [
    "tidak ada janji kaya atau rekomendasi produk",
    "tidak ada label produksi di layar",
    "tidak ada caption karaoke dibakar tanpa permintaan eksplisit Adryan"
  ],
  "assets": [
    {
      "path": "SVG/DOM native HyperFrames",
      "source": "dibuat sendiri",
      "license": "milik sendiri"
    }
  ],
  "cek_versi": { "waktu": null, "status": "BELUM_DIJALANKAN", "tabel": [] },
  "verification": {
    "peak_max_db": -1,
    "rms_min_db": -40,
    "rms_max_db": -10,
    "toleransi_sampel": 2048
  }
}
```

- **Mesin & biaya per frame**: **HyperFrames** satu-satunya mesin render. `mesin` utama: **`instabox-muse-vm`**; pilihan per produksi lainnya: **`colab`** (GPU asli) atau **`vm-antigravity`** (CPU SwiftShader). Catat `renderer` dan `biaya_per_frame_s` (tulis `"UNVERIFIED"` bila belum diukur). Nilai yang sama dicerminkan ke `manifest.json` pada `beban_biaya`.
- **Durasi menyesuaikan isi**: tidak ada batas 60 detik; `spec.frames == duration_s * fps` dan `spec.audio_samples == duration_s * audio_sample_rate` mengikuti hasil VO sebenarnya.

---

## 3. Peta Kolom ↔ Pemeriksaan `tools/preflight.py`

Gunakan tabel ini untuk memastikan **0 `GAGAL` dan 0 `TIDAK BISA DIPERIKSA`**:

| Pemeriksaan `preflight.py` | Kolom yang Diperiksa |
| :--- | :--- |
| **`ZONA-AMAN`** | Top-level `safe_zone` (`x_min/x_max/y_min/y_max`) + tiap `elements[]` (`type: "text"`, `x`, `y`, `w`, `h`) |
| **`TEKS-KOSONG`** | `elements[].text` tidak boleh kosong |
| **`KATA-TERLARANG`** | `elements[].text` + `metadata.title` (bebas janji kaya/rekomendasi/sinyal) |
| **`NOMOR-INTERNAL`** | `elements[].text` (bebas label `beat`, `segmen`, `adegan`, `chunk`, `scene-spec`, `manifest`, `#n`, `Selanjutnya`, `00_plan..05_publish`) |
| **`SIDIK-JARI`** | `segments[].layout_fingerprint` (tidak sama berurutan, maks `2×` per episode) |
| **`KAMERA`** | `segments[].camera` (harus terisi; gunakan objek lengkap `{move, purpose, ...}`) |
| **`PANGGUNG`** | `segments[].stage` (bukan `daftar-poin`, `bullet-list`, `bullet`, `ppt`, `statis`) |
| **`BEAT-ALIGNMENT`** | `segments[].beats[]` (`source: "alignment"` dan `t` menaik) |
| **`LISENSI`** | Top-level `assets[]` (`path`, `source`, `license` terisi per berkas) |
| **`BRIEF-IDENTITAS`** | `format`, `channel`, `account`, `style`, `hook_promise` |
| **`BRIEF-FRAME` / `SAMPEL` / `RESOLUSI`** | `spec.duration_s`, `fps`, `frames`, `audio_sample_rate`, `audio_samples`, `width`, `height` |
| **`BRIEF-SEGMEN`** | `segments[]` (`start_s`, `end_s` berurutan tanpa celah dari `0` sampai `duration_s`) |
| **`BRIEF-KATA-KUNCI` / `PRINSIP` / `NARASI`** | `segments[].keyword`, `motion_principles`, `narration` |
| **`BRIEF-LARANGAN` / `ASET`** | `forbidden[]` tidak kosong + `assets[]` (`path`, `source`, `license`) |

---

## 4. Kontrak SFX Terukur & Sampul (Lintas Format)

- **Audio & SFX**: dirancang sejak menyusun teks narasi (selaras `skills/_bersama/voice-over/SKILL.md`), menggunakan registri `assets/sfx/README.md` (`free-sfx-vol1-*.wav` dan `free-sfx-vol2-*.wav`, 20 berkas total).
  - **Pola pembuka baku otomatis** (semua format & kanal, kecuali eksplisit `"hening yang dirancang"`): `free-sfx-vol2-ding.wav` (`-9 dB`) di kata kunci hook, `free-sfx-vol2-metallic-riser.wav` (`-9..-6 dB`) sebelum hook selesai, lalu `free-sfx-vol2-camera-click.wav` (`-9..-6 dB`) memotong tegas ke gagasan.
  - Maksimal **2 SFX per beat reguler** (satu per peristiwa gerak); beat hening ditulis eksplisit `"hening yang dirancang"`.
  - Pemetaan lengkap jenis baku, koleksi `vol1` + `vol2`, durasi terukur, dan level relatif terhadap puncak VO (`-18..-6 dB`: pembuka riser/click, `whoosh`, `thump`/bentur `-9..-6 dB`; `ding` kata kunci hook `-9 dB`; `tick`/`pop`/`klik CTA` tetap `-18..-12 dB`) ada di **`skills/_bersama/director/reference/sfx.md`**.
  - Status **lisensi tercatat per berkas** di `assets[]` dan `manifest.json` sebelum dipakai (20 berkas `free-sfx-vol1-*.wav` dan `free-sfx-vol2-*.wav` masih perlu verifikasi lisensi sebelum publikasi komersial).
- **Sampul & metadata**: tentukan slot sampul (`metadata.cover_slot`) dan draf judul sejak penyusunan `scene-spec.json`; finalisasi dan posting menunggu persetujuan Adryan di `workflow/07-publish/`.

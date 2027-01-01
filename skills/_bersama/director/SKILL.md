---
name: director
description: Gunakan saat mengarahkan visual per beat, menerjemahkan naskah menjadi metafora fisik, memilih perilaku ilustrasi/kamera/transisi/zona, atau menyusun scene-spec.json dan BRIEF.md/brief.json HyperFrames di AveniaSTD.
---

# Director — Penyutradaraan Visual AveniaSTD

Skill lintas format untuk mengarahkan seluruh keputusan visual dan gerak per beat di repo AveniaSTD (Format 1–5).

**Doktrin inti: Sutradara memutuskan, bukan mencatat.** Musuh utama kita adalah kekakuan ala slide presentasi bergerak — subjek diam di koordinat sama, transisi itu-itu saja, kamera mati, dan beat yang muncul dari nol lalu lenyap tanpa jejak. Di AveniaSTD, setiap beat adalah keputusan aktif yang berawal dari **metafora fisik**, dijalankan lewat **perilaku ilustrasi terukur frame**, disambung **estafet lintas beat**, dan ditutup dengan **alasan satu kalimat (`director_rationale`)**.

**Otonomi kreatif penuh:** Director **bebas memvariasikan** metafora, ilustrasi, perilaku gerak, kamera, zona komposisi, dan transisi **tanpa menunggu persetujuan Adryan**. Yang tetap melewati Adryan hanyalah gerbang yang sudah terkunci: generate berbayar, vonis mata/telinga (sampel & gaya baru), serta publikasi.

---

## 1. Bacaan Wajib Sebelum Menyutradarai

Buka secara berurutan sebelum memutuskan satu beat pun:

1. **Skill gaya format episode** (`styles/format-N/skills/*/SKILL.md`) — pemegang palet, font, HUD tetap, wujud `anchor_element`, daftar `composition_zone`, angka `safe_zone`, dan transisi khas gaya. Director tidak boleh membocorkan identitas satu format ke format lain.
2. **Empat skill bersama operasional**:
   - `skills/_bersama/katalog-transisi/SKILL.md` — delapan transisi bersama, urutan `z-index`, aturan `clipPath` `fromTo`.
   - `skills/_bersama/gerak-hemat/SKILL.md` — angka waktu baku (`30fps`), easing, stagger, antisipasi, hold, efek gerak ringan.
   - `skills/_bersama/prinsip-gerakan-kamera/SKILL.md` — rig kamera aktif dan parallax `0.35 / 0.75 / 1.0` (`hud_fixed 0.00`).
   - `skills/_bersama/voice-over/SKILL.md` — aturan VO (`gemini-3.8-flash-tts`, alignment kata sebenarnya, tanpa caption bakar, rencana backsound & SFX sejak naskah).
3. **Lima skill resmi GSAP** (`skills/_bersama/gsap-*`) + berkas jembatan **`skills/_bersama/GSAP-AVENIASTD.md`** (`paused: true`, `hf-seek`, `immediateRender: false`).
4. **Rujukan internal Director** (buka tepat saat keputusan terkait):
   - `reference/metafora.md` — buka pada **Keputusan 2** untuk memetakan gagasan narasi menjadi benda dan kata kerja fisik.
   - `reference/teknik-ilustrasi.md` — buka pada **Keputusan 3** untuk memilih perilaku ilustrasi terukur frame dan keluarga geraknya.
   - `reference/sfx.md` — buka pada **Keputusan 4** untuk menerapkan **pola SFX pembuka baku episode** (`metallic-riser` + `camera-click` + `ding` kata kunci hook), katalog 20 berkas (`free-sfx-vol1-*` & `free-sfx-vol2-*`), durasi, dan hierarki level relatif terhadap VO.
   - `reference/kontrak-scene-spec.md` — buka pada **Keputusan 5** untuk mengunci keputusan menjadi `scene-spec.json` dan `brief.json` yang lulus `tools/preflight.py`.

---

## 2. Lima Keputusan Berurutan Director

Kerjakan dari atas ke bawah. **Jangan melompat ke JSON sebelum Keputusan 1–4 tajam.**

### Keputusan 1 — Petakan Busur Energi Episode (*Energy Arc*)
Baca naskah dan timestamp alignment kata VO secara utuh. Beri label peran dramatis pada tiap beat agar ritme video bernapas seperti film pendek, bukan metronom:
`Hook/Hentakan → Tekanan/Eskalasi → Bukti/Mekanisme → Titik Balik / Beat Diam → Resolusi/CTA`.
Tentukan sejak awal di mana puncak ketegangan berada dan di mana **minimal 1 Beat Diam kontras** (`hold >= 45 frame`, ruang negatif `>= 70%`) akan mengistirahatkan mata penonton sebelum penutup.

### Keputusan 2 — Terjemahkan Gagasan ke Metafora Fisik (*Metaphor First*)
Buka **`reference/metafora.md`**. Untuk tiap beat, terjemahkan inti kalimat menjadi **1 benda konkret + 1 kata kerja fisik** yang *berperilaku seperti gagasannya* (contoh: harga naik → struk memanjang baris demi baris; beban bunga → rumah tertimpa pil persen sampai miring nyaris roboh).
- Bila gagasan belum ada di tabel, **ciptakan metafora baru** langsung dari realitas sehari-hari penonton, lalu siapkan untuk dicatat ke `reference/metafora.md`.
- **Hukum besi:** dilarang memilih transisi, kamera, atau zona tata letak sebelum metafora beat jelas. **Transisi tanpa metafora adalah kekakuan yang sedang kita bunuh.**

### Keputusan 3 — Pilih Perilaku Ilustrasi + Mode Estafet (*Carry-Over Continuity*)
Buka **`reference/teknik-ilustrasi.md`**. Pilih satu teknik utama dari 6 keluarga perilaku yang paling jujur memvisualisasikan kata kerja fisik di Keputusan 2 (catat ID teknik, keluarga, durasi frame, dan kurva GSAP).

Setelah itu, tentukan **mode estafet ke beat berikutnya** agar ilustrasi tidak pernah lenyap tiba-tiba lalu teleportasi dari nol:

| Mode Estafet | Mekanik Lintas Beat | Kapan Dipakai |
| :--- | :--- | :--- |
| **`slot_inheritance`** (*Pewarisan Tempat*) | Subjek lama bergeser/menyusut ke sisi; subjek baru mendarat persis mewarisi koordinat/ruang yang ditinggalkan. | Pergantian konsep, membantah mitos dengan bukti, ganti babak lembut. |
| **`anchor_morph`** (*Transformasi Wujud*) | `anchor_element` atau kontur garis lama bertahan, berubah skala/peran menjadi fondasi ilustrasi beat baru. | Hubungan sebab-akibat langsung, angka menjadi diagram, objek menjadi portal. |
| **`momentum_relay`** (*Estafet Arah*) | Vektor gerak keluar beat A diteruskan menjadi arah kamera dan vektor masuk beat B (`kanan → kanan`, `atas → atas`). | Eskalasi cepat, daftar beruntun, alur waktu (*timeline*). |
| **`hard_punctuation`** (*Pemutusan Sadar*) | Rem mendadak tanpa carry-over ruang, murni untuk kejutan kontras atau membuka *Beat Diam*. | Hanya `contrast_cut` atau *Beat Diam* — maksimal **1–2× per episode**. |

### Keputusan 4 — Kunci Kamera, Transisi Bermotif, Zona, dan Isyarat Audio
1. **Zona & Sidik Jari (`composition_zone`, `layout_fingerprint`)**: ambil nilai sah dari skill gaya episode; pastikan komposisi selalu berpindah (atas → bawah → tengah → diagonal/split) agar mata tidak bosan di koordinat yang sama.
2. **Transisi keluar (`transition_out`)**: pilih dari `katalog-transisi` (atau transisi sah skill gaya) yang lahir dari perilaku fisik beat itu (mis. beban jatuh → `flash_blur`/`split_curtain`; pertumbuhan masuk ke detail → `ring_iris`/`zoom_portal`; arus data → `spill_wipe`/`liquid_wave_flood`).
3. **Kamera bermotif (`camera`)**: pilih dari `prinsip-gerakan-kamera` dengan parameter angka jelas (`scale_from/to`, `pan_x/y`, `parallax: true` untuk `0.35 / 0.75 / 1.0`, `hud_fixed: 0.00`).
4. **Isyarat audio (`audio_cue`)**: buka `reference/sfx.md` dan **terapkan pola pembuka baku otomatis di setiap episode** (universal semua format & kanal, tanpa perlu diminta ulang, kecuali pembuka ditulis eksplisit `"hening yang dirancang"`): `free-sfx-vol2-ding.wav` (`-9 dB`) di kata kunci hook, `free-sfx-vol2-metallic-riser.wav` (`-9..-6 dB`) membangun tegang sebelum hook selesai, lalu `free-sfx-vol2-camera-click.wav` (`-9..-6 dB`) memotong tegas masuk ke gagasan. Untuk beat berikutnya: kunci mood backsound + maks 2 SFX per beat dari koleksi `vol1` & `vol2` (`assets/sfx/README.md`) mengikuti level terbaru (`whoosh` & `thump`/bentur titik data `-9..-6 dB`; `tick`, `pop`, `klik CTA` tetap `-18..-12 dB`; status lisensi per berkas tercatat).
5. **Alasan Sutradara (`director_rationale`)**: tulis **satu kalimat padat** yang menjawab *mengapa* kombinasi metafora + perilaku + kamera + transisi itu paling tepat untuk kalimat VO tersebut. Kalau alasannya cuma "biar keren" atau "default", ulangi ke Keputusan 2.

### Keputusan 5 — Kunci ke `scene-spec.json` & `brief.json`, lalu Uji Preflight
Buka **`reference/kontrak-scene-spec.md`**. Tuangkan seluruh keputusan menjadi `00_plan/scene-spec.json` dan `00_plan/brief.json` (+ `BRIEF.md`). Jalankan:

```bash
python3 tools/preflight.py 00_plan/brief.json
python3 tools/preflight.py 00_plan/scene-spec.json
```

Keduanya wajib keluar dengan **`0 GAGAL`**. Jangan menambah skrip atau gerbang QC baru di luar alat yang sudah ada.

---

## 3. Hukum Variasi Paksa

Anti-monoton tidak boleh bergantung pada suasana hati. Terapkan ambang terukur ini pada setiap episode (`N` = jumlah beat):

| Dimensi | Ambang Wajib | Alasan Angka |
| :--- | :--- | :--- |
| **Pola kemunculan (*entry pattern*)** | **0 pengulangan berurutan** antar 2 beat bertetangga | Pola masuk yang sama dua kali berturut-turut langsung terasa seperti templat. |
| **Perilaku ilustrasi berbeda** | Minimal **`max(3, ceil(N / 2))` perilaku berbeda** · maks **2×** pakai per perilaku · **0 berurutan** | Di episode pendek 4–6 beat, batas tetap 3 sudah sehat. Namun karena AveniaSTD tanpa batas 60 detik, episode 8–14 beat dengan hanya 3 perilaku akan mengulang teknik 3–5× dan kembali kaku. `max(3, ceil(N / 2))` + maks 2× menskalakan variasi secara proporsional tanpa memaksakan gimik. |
| **Keluarga perilaku (A–F)** | Minimal **2 keluarga berbeda** per episode | Dua teknik satu keluarga (mis. sama-sama kartu) terasa senada jika mendominasi seluruh episode. |
| **Beat Diam kontras** | Minimal **1 beat** (`hold >= 45 frame`, ruang negatif `>= 70%`) | Memberi bobot emosional pada kalimat paling menusuk dan memulihkan perhatian penonton. |
| **Zona & `layout_fingerprint`** | **0 pengulangan berurutan** · maks **2×** per episode | Selaras dengan gerbang `SIDIK-JARI` di `tools/preflight.py`. |
| **Transisi keluar (`transition_out.type`)** | Maks **2× berurutan**; untuk `N >= 5`, minimal **3 jenis berbeda** | Mencegah refleks memakai satu transisi favorit dari awal sampai akhir. |
| **Kamera (`camera.move`)** | Tidak sama **3 beat berurutan** · vektor bergantian · `hold` kamera maks **2×** per episode | Menjaga panggung tetap hidup tanpa pusing atau goyang acak. |

---

## 4. Kontrak yang Tidak Boleh Putus

Ini sambungan mekanis ke alat produksi AveniaSTD — bukan ruang tawar-menawar:

1. **Skema & Alignment Terukur**: interval frame setengah terbuka **`[in_frame, out_frame)`** tanpa celah dan tanpa tumpang tindih; sampel audio presisi; `beats[].source = "alignment"` dari alignment kata VO sebenarnya (pembagian rata dilarang, toleransi kata kunci `<= 3 frame`); `safe_zone` berangka, `composition_zone`, `transition_out`, `camera`, `anchor_element`, `audio_cue`, dan `details` satu-satu terisi penuh agar `tools/preflight.py` dan `BRIEF-TERUKUR.md` tetap dapat memeriksa.
2. **Transisi Bersih, Hold, Blur, & Nol Idle**: satu transisi selesai penuh sebelum beat berikutnya aktif (`autoAlpha: 0, visibility: "hidden"` tepat di `out_frame`, kecuali overlap terancang eksplisit di katalog; setiap `clipPath` wajib `gsap.fromTo()` bentuk awal sepadan dengan `immediateRender: false`); **hold ratio >= 55%** tiap beat; **blur hanya di jendela transisi (`5–12 frame`) dan tepat `0px` saat hold**; **animasi idle dilarang** (tanpa bobbing/pulsing/partikel mengambang saat hold — satu-satunya pengecualian adalah *moving hold* tipis khusus tubuh karakter di Format 1).
3. **Teks Layar Bersih**: hanya frasa pengantar (`intro`) dan kata kunci (`keyword`, opsional `sub` pendek yang bukan kalimat VO); **label produksi/internal dilarang tampil di frame**; **caption karaoke/kalimat berjalan yang dibakar dilarang kecuali Adryan memintanya eksplisit untuk episode itu**.
4. **Mesin & Biaya di Brief**: **HyperFrames adalah satu-satunya mesin render**. Render utama di **InstaBox**; **Colab** dan **VM Antigravity** adalah pilihan per produksi (dicatat bersama `renderer`, mis. `swiftshader`, dan `biaya_per_frame` dalam detik/frame — atau `"UNVERIFIED"` bila belum diukur — di `brief.json` dan `manifest.json`).
5. **Tanpa Gerbang QC Baru**: gunakan gerbang eksisting saja (`tools/preflight.py`, `tools/cek-versi.py`, `tools/qc-angka.py`, plus vonis mata & telinga Adryan).

---

## 5. Protokol Katalog Tumbuh (*Living Reference Loop*)

Katalog di `skills/_bersama/director/reference/` **harus membesar setiap episode**, bukan membeku:

- **Saat Adryan mengirim referensi baru**: bedah dulu dengan `skills/_bersama/bedah-video-referensi/SKILL.md`. Panen *hanya* pemetaan metafora dan perilaku ilustrasi terukur frame-nya, lalu tambahkan ke `reference/metafora.md` dan `reference/teknik-ilustrasi.md` dengan tag sumber `panen:<nama-rujukan>`. Dilarang menyimpan video mentah, screenshot berhak cipta, logo, teks, atau aset milik referensi.
- **Saat Director menciptakan teknik/metafora baru di sebuah episode**: **wajib dicatat** ke `reference/metafora.md` dan/atau `reference/teknik-ilustrasi.md` dalam commit yang sama atau penutup episode, memakai ID baru, durasi frame terukur, mekanik GSAP, dan tag `episode:<ep-id>`. Kreasi bagus tidak boleh mati setelah satu video.

---

## 6. Tanda Bahaya (Red Flags) — Hentikan dan Arahkan Ulang

- Memilih `transition_out` atau `composition_zone` sebelum metafora fisik beat tertulis.
- Ilustrasi beat lama hilang mendadak (`display: none` / pudar di tempat) tanpa mode estafet (`slot_inheritance`, `anchor_morph`, `momentum_relay`, atau `hard_punctuation` yang beralasan).
- Jumlah perilaku ilustrasi berbeda `< max(3, ceil(N / 2))`, ada perilaku dipakai `> 2×`, atau 2 beat bertetangga memakai pola masuk/zona yang sama.
- `hold_ratio < 55%`, ada `blur > 0px` di luar jendela transisi, atau ada animasi idle/partikel bergerak saat hold.
- Ada label internal (`beat`, `segmen`, `#1`, `00_plan`, `Selanjutnya`) di teks layar, atau caption karaoke dibakar tanpa permintaan eksplisit Adryan.
- Menaruh kunci top-level `"spec"` di dalam `scene-spec.json` (akan memicu mode `brief.json` di `tools/preflight.py`).
- Menciptakan teknik baru yang keren tetapi lupa mencatatnya ke `reference/`.
- Melewatkan pola SFX pembuka baku (`metallic-riser` + `camera-click` + `ding` kata kunci hook) tanpa penanda eksplisit `"hening yang dirancang"`, atau melewati batas level (`tick`/`pop`/`klik CTA` > `-12 dB`, atau SFX apa pun > `-6 dB` vs puncak VO).
- Mengusulkan atau menambahkan gerbang QC baru yang memperlambat alur produksi.

# Indeks Skill AveniaSTD

## Skill Bersama Inti (`skills/_bersama/`)

Enam skill lintas format untuk alur produksi HyperFrames:

1. `katalog-transisi/SKILL.md` — katalog bersama delapan transisi (`liquid_wave_flood`, `spill_wipe`, `split_curtain`, `ring_iris`, `slash_wipe`, `zoom_portal`, `contrast_cut`, `flash_blur`), aturan transisi bersih tanpa tumpang tindih, urutan `z-index`, `clipPath` `fromTo`, dan parallax `0.35 / 0.75 / 1.0`.
2. `gerak-hemat/SKILL.md` — angka waktu baku, easing, stagger, antisipasi, hold, count-up, dan efek gerak ringan.
3. `prinsip-gerakan-kamera/SKILL.md` — rig kamera aktif dan parallax tiga lapisan `0.35 / 0.75 / 1.0` + HUD tetap `0.00`.
4. `bedah-video-referensi/SKILL.md` — metode membedah video referensi menjadi sistem visual, gerak, dan narasi.
5. `voice-over/SKILL.md` — aturan wajib produksi Voice Over (`gemini-3.8-flash-tts`, suara `Orus` untuk Jaritangan, tanpa fallback/time-stretch/ElevenLabs/kloning, kecepatan 125–140 kpm, jeda 0,85–1,00 dtk, micro-fade 5–10 ms, alignment kata sebenarnya, larangan caption bakar, rencana backsound & SFX berlisensi, vonis telinga Adryan).
6. `director/SKILL.md` — penyutradaraan visual per beat (metafora fisik, perilaku ilustrasi terukur frame, estafet jangkar, kamera bermotif, variasi paksa, kontrak `scene-spec.json`/`brief.json`), dilengkapi katalog tumbuh di `director/reference/` (`metafora.md`, `teknik-ilustrasi.md`, `kontrak-scene-spec.md`).

## Lima Skill Resmi GSAP (`skills/_bersama/gsap-*`)

Sumber: [greensock/gsap-skills](https://github.com/greensock/gsap-skills), lisensi **MIT**, commit `aed9cfd3277740755f6bfc1155c7aa645403b760`. Salinan verbatim apa adanya.

**Kapan dibaca agent**: **sebelum menyusun adegan format mana pun** (Format 1 sampai Format 5), bersama berkas jembatan **`skills/_bersama/GSAP-AVENIASTD.md`**.

| Skill | Isi Utama |
|---|---|
| `gsap-core/SKILL.md` | `to`, `from`, `fromTo`, easing, stagger, defaults |
| `gsap-timeline/SKILL.md` | sequencing, position parameter, labels, nesting |
| `gsap-plugins/SKILL.md` | `Flip`, `SplitText`, `MorphSVG`, `CustomEase`, plugin SVG |
| `gsap-utils/SKILL.md` | `clamp`, `mapRange`, `interpolate`, `snap`, `wrap` |
| `gsap-performance/SKILL.md` | transforms di atas layout, `will-change`, batching |

**Berkas jembatan wajib**: `skills/_bersama/GSAP-AVENIASTD.md` — mengikat kelima skill di atas ke gerbang AveniaSTD (bukti gerak frame demi frame tiap transisi, `clipPath` wajib `fromTo` bentuk awal sepadan, subjek ilustrasi wajib per frame, parallax `0.35/0.75/1.0`, katalog transisi termasuk `liquid_wave_flood` & `spill_wipe`, tanpa penyederhanaan).

**Update berkala**: kelima skill GSAP dicek tengah malam bersama cek versi HyperFrames (`tools/cek-versi.py`); tidak ada update diam-diam, setiap perubahan commit dicatat di `SUMBER.md` masing-masing folder.

## Skill per Format

Skill yang menyebut warna, font, HUD, atau jangkar khas satu format tinggal di `styles/format-N/skills/`:
- Format 1 `karakter`: `styles/format-1/skills/animasi-karakter-bergerak/SKILL.md`
- Format 2 `poster-kinetik`: `styles/format-2/skills/poster-editorial-kinetik/SKILL.md`
- Format 4 `infografis-data`: `styles/format-4/skills/infografis-data-kinetik/SKILL.md`
- Format 5 `dunia-3d-realistis`: `styles/format-5/skills/dunia-3d-realistis/SKILL.md`

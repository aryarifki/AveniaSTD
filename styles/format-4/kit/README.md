# Kit Format 4

Primitif adegan khusus format ini.

- [`transisi-bersih.js`](./transisi-bersih.js) — helper transisi HyperFrames + GSAP bersih untuk Format 4 (`initBeats`, `geserKartu`, `gridWipe`, `glowIris`, `crossfadeLembut`): urutan `z-index` tegas (`bg_far: 10`, beat belakang `20`, beat masuk/masker `30`, aksen transisi `40`, `hud_fixed: 50`), `clipPath` `fromTo` sepadan, dan penutupan beat lama `autoAlpha: 0, visibility: "hidden"`.
- [`contoh-transisi-bersih.html`](./contoh-transisi-bersih.html) — contoh adegan bukti Format 4 dengan 3 transisi berurutan (`geser_kartu` → `grid_wipe` → `glow_iris`, 255 frame @ 30fps).

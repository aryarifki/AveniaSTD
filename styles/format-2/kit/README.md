# Kit Format 2

Primitif adegan khusus format ini.

- [`transisi-bersih.js`](./transisi-bersih.js) — helper transisi HyperFrames + GSAP bersih untuk Format 2 (`initBeats`, `splitCurtain`, `ringIris`, `slashWipe`, `spillWipe`, `flashBlur`, `contrastCut`): urutan `z-index` tegas (`bg_far: 10`, beat belakang `20`, beat masker `30`, lapisan penutup `40`, `hud_fixed: 50`), `clipPath` `fromTo` sepadan, dan penutupan beat lama `autoAlpha: 0, visibility: "hidden"`.

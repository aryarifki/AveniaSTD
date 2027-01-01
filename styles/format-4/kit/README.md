# Kit Format 4

Primitif adegan khusus format ini.

- [`format4-theme.css`](./format4-theme.css) — token palet resmi (`#1A0C12`, `#6D261F`, `#F15A3A`, `#FF9B77`, `#FFE2D2`), tipografi 3 font (`Helvetica Neue`, `Instrument Serif`, `JetBrains Mono`), latar mesh hangat, dan komponen **Liquid Glass UI** wajib untuk setiap grid & ilustrasi (`.f4-glass-card`, `.f4-glass-pill`, `.f4-glass-grid`, `.f4-glass-illus`, `.f4-glass-orb`, `.f4-glass-bar`, `.f4-glass-plate`).
- [`transisi-bersih.js`](./transisi-bersih.js) — helper transisi HyperFrames + GSAP bersih untuk Format 4, mencakup katalog bersama (`spillWipe`, `splitCurtain`, `ringIris`, `slashWipe`) dan transisi khas Format 4 (`geserKartu`, `gridWipe`, `glowIris`, `crossfadeLembut`).
- [`contoh-transisi-bersih.html`](./contoh-transisi-bersih.html) — contoh adegan bukti Format 4 memakai palet baru, 3 font, aksen liquid glass, dan 3 transisi katalog bersama berurutan (`spill_wipe` → `split_curtain` → `ring_iris`, 240 frame @ 30fps).

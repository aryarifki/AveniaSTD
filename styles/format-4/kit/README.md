# Kit Format 4

Primitif adegan khusus format ini.

- [`format4-theme.css`](./format4-theme.css) — token palet resmi (`#1A0C12`, `#6D261F`, `#F15A3A`, `#FF9B77`, `#FFE2D2`), tipografi 3 font (`Helvetica Neue`, `Instrument Serif`, `JetBrains Mono`), latar mesh hangat dengan glow di tepi zona teks, `.f4-text-scrim`, `.f4-stamp--dark/coral/peach`, `.f4-watermark` (`24px`, opacity `0.72`), dan komponen **Liquid Glass UI** berlapis obsidian `>= 70%` (`.f4-glass-card`, `.f4-glass-pill`, `.f4-glass-grid`, `.f4-glass-illus`, `.f4-glass-orb`, `.f4-glass-bar`, `.f4-glass-plate`).
- [`transisi-bersih.js`](./transisi-bersih.js) — helper transisi HyperFrames + GSAP bersih untuk Format 4, mencakup katalog bersama (`spillWipe`, `splitCurtain`, `ringIris` border konstan via `width`/`height`, `slashWipe` bilah terkunci ke tepi polygon) dan transisi khas Format 4 (`geserKartu`, `gridWipe`, `glowIris`, `crossfadeLembut`).
- [`contoh-transisi-bersih.html`](./contoh-transisi-bersih.html) — adegan bukti Format 4 memakai palet kontras terverifikasi, 3 font, stempel resmi, watermark `24px` `0.72`, dan transisi berurutan `ring_iris` → `slash_wipe` (165 frame @ 30fps).

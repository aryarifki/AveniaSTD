# Registri background

## Format 4 `infografis-data` (berlaku, koreksi 31 Des 2026)

Background Format 4 **satu dongker gradient tetap sepanjang video**, bukan pustaka latar yang berganti per beat. Aturan lengkap: `channels/jaritangan/styles/infografis-data/README.md` (seksi "Koreksi background") dan `channels/jaritangan/styles/infografis-data/skills/infografis-data-kinetik/SKILL.md`.

- Isi: `linear-gradient(160deg,#0D2142,#0A1834 / #0A1628,#06101F)`, grid data halus `90px` `rgba(56,189,248,0.10)` bergeser pelan, glow radial biru bernapas, titik data paralaks, scrim dan vignette.
- Variasi antar beat datang dari infografis hidupnya, bukan pergantian background.
- **Dibatalkan**: pemakaian pustaka `bg-abstrak-v2` berganti per beat dengan crossfade untuk Format 4. Bukti master Format 4 terbit (Foreign Flow pilot, FTSE, Rony, Dividen, Dana Pinjol): array BG tidak pernah dirender.
- Tidak ada berkas background yang perlu terpasang untuk Format 4; gradient digambar kode RAEA.

## Pustaka latar abstrak (bukan Format 4)

Pustaka latar abstrak v2 (`bg-terang-01..20`, `bg-gelap-01..20`, mode gelap blur/liquid glass), aset prosedural buatan tools sendiri, milik sendiri. Bukan ciri Format 4. Pemakaian di gaya mana pun butuh keputusan Adryan dan aturan di skill gaya itu; bila dipakai, seed dan berkas dicatat per beat di manifest.

Berkas terpasang saat ini: bg-gelap-03, 07, 11, 05, 15, 02, 17, 09, 13, 19.

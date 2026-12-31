# Artifacts (Lintas Format)

Keputusan Adryan 31 Des 2026: artifact kerja episode tinggal di dalam
folder formatnya, bukan berkumpul di akar.

- Artifact per episode: `styles/format-N/artifacts/<ep-id>_<slug>/`,
  berisi `manifest.json` + `00_plan` sampai `05_publish`. Kontrak:
  `../docs/ARTIFACT.md`.
- Folder ini hanya penunjuk dan tempat cache lintas format
  (`_shared/`), gitignored kecuali README ini.

Kanal tidak lagi menentukan jalur artifact; format yang menentukan,
supaya gaya dan hasil render tidak tertukar antar format.

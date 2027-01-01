# 02-vo — VO

Narasi dirancang per beat mengikuti brief terukur, profil narasi
kanal (`config/<kanal>/channel.yaml`), dan aturan wajib di
`skills/_bersama/voice-over/SKILL.md`. Suara Jaritangan memakai
`Orus` (model wajib `gemini-3.8-flash-tts`, tanpa fallback diam-diam);
suara Format 3 belum dipilih, menunggu vonis Adryan; kloning suara
dilarang dan ElevenLabs ditolak. Generate berbayar butuh persetujuan
Adryan. Teks ucap dan catatan pengarahan berkas terpisah, kata
pertama VO persis kalimat pertama naskah. Vonis telinga Adryan
sebelum render penuh. Keluaran `01_audio/` + catatan model penghasil
VO di `VO-STATUS` dan `manifest.json`.

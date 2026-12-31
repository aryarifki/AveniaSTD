# Skills Format 5

Satu skill: `dunia-3d-realistis/SKILL.md` — cara membangun video
dunia 3D realistis dengan HyperFrames (Three.js WebGL 2 + GLSL):
sembilan teknik (procedural geometry, shadow mapping, procedural
texture, normal mapping, weathering, instancing, atmospheric fog,
color grading, planar reflection), urutan membangun dari bentuk
abu-abu ke hasil akhir, bukti per teknik, batasnya, dan biaya
terukur.

Mesin: **HyperFrames** sebagai panduan pilihan (teknik ditulis
WebGL 2 + GLSL apa adanya; RAEA harus menerjemahkannya ke TSL; RAEA
jalan di semua mesin kita yang `x86_64`, yang tidak didukung hanya
ARM64), bukan kewajiban. Contoh teruji: InstaBox `muse-vm` (4 vCPU,
8 GiB, 20 GiB `/data` persisten), VM Antigravity (Ubuntu 24.04,
4 vCPU, 15 GiB), atau mesin pengguna sendiri; jalur CPU SwiftShader
tanpa GPU. Mesin terpilih, renderer, dan biaya per frame dicatat di
brief dan manifest episode. Gerbang cek versi wajib sebelum render
penuh; hasilnya dicatat di brief dan manifest.

Bentuk penyampaian (narasi, HUD, tata letak, palet, CTA) tidak
termasuk cakupan skill ini.

Rujukan API Three.js: `dunia-3d-realistis/rujukan-threejs/` — delapan
skill CloudAI-X/threejs-skills (MIT), lapisan ketepatan API, bukan
pengganti aturan gaya. Pin: HyperFrames 0.10.84 = three 0.147.0;
RAEA 0.3.1 = three 0.185.0; skill sumber r188. Beda versi dan aturan
pakai di `rujukan-threejs/README.md`.

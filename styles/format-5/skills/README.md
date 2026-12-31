# Skills Format 5

Satu skill: `dunia-3d-realistis/SKILL.md` — cara membangun video
dunia 3D realistis dengan HyperFrames (Three.js WebGL 2 + GLSL):
sembilan teknik (procedural geometry, shadow mapping, procedural
texture, normal mapping, weathering, instancing, atmospheric fog,
color grading, planar reflection), urutan membangun dari bentuk
abu-abu ke hasil akhir, bukti per teknik, batasnya, dan biaya
terukur.

Mesin: **HyperFrames**, bukan RAEA (RAEA tanpa build Linux ARM64;
kontainer `deb-arya` aarch64). Render di kontainer memakai GPU Zygone
(VirGL), env `GALLIUM_DRIVER=virpipe` dan
`VTEST_SOCKET_NAME=/run/zygone/virgl`.

Bentuk penyampaian (narasi, HUD, tata letak, palet, CTA) tidak
termasuk cakupan skill ini.

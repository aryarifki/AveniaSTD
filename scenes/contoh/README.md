# Scenes contoh

Satu contoh utuh jalur baru: `scene-spec.json` (lulus preflight),
`scene-spec-cacat.json` (sengaja cacat, preflight wajib GAGAL),
`adegan.tsx` adegan raea sederhana berdasar uji 30 Des 2026
(`~/workspace/vexy/uji-raea/adegan.tsx`, gaya Anatomi Pasar).

```
python3 tools/preflight.py scenes/contoh/scene-spec.json        # exit 0
python3 tools/preflight.py scenes/contoh/scene-spec-cacat.json  # exit 1
raea render scenes/contoh/adegan.tsx /tmp/contoh.mp4
```

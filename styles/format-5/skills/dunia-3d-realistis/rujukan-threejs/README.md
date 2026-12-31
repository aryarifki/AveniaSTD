# Rujukan API Three.js — panenan CloudAI-X/threejs-skills

**Lapisan ketepatan API di bawah `../SKILL.md` (dunia-3d-realistis).**
Berkas `../SKILL.md` tetap aturan gaya: urutan sembilan teknik, bukti
per teknik, gerbang kualitas. Folder ini hanya rujukan API — bukan
pengganti, bukan aturan gaya, tidak mengubah doktrin.

## Sumber dan lisensi

- Sumber: https://github.com/CloudAI-X/threejs-skills
- Lisensi: MIT (Copyright (c) 2026 CloudAI-X), salinan lengkap di
  `LICENSE` folder ini.
- Commit yang dipanen: `9dd1234d3a3bbc23be6d0d46bce63c2962b940c6`
  (2026-12-23).
- Keputusan Adryan 31 Des 2026: panen selektif, delapan skill saja.

Delapan skill terpanen (isi asli sumber, tanpa sunting):

```
threejs-fundamentals   threejs-geometry    threejs-lighting
threejs-materials      threejs-textures    threejs-shaders
threejs-postprocessing threejs-performance
```

Sepuluh skill lain **tidak diambil**: animation, asset-pipeline, audio,
exporters, interaction, labels, loaders, physics, react-three-fiber,
webxr. Tautan "See Also" ke skill yang tidak ada dibiarkan apa adanya
(kondisi sumber); jangan diikuti.

## Pin versi — catat dulu, baru pakai

| Mesin / sumber | Versi | Status |
|---|---|---|
| HyperFrames 0.10.84 (pin `tools/setup-hyperframes.sh`) | `three@0.147.0` di `devDependencies` `packages/cli/package.json` (build-time); komposisi memuat Three.js dari CDN sendiri; lint `missing_three_script` menyarankan `three@0.160` | `confirmed` |
| RAEA 0.3.1 (pin `tools/setup-raea.sh`) | `three@0.185.0` di tag `v0.3.1` (`package.json`); `main` sudah `0.188.0` | `confirmed` |
| Skill sumber (CloudAI-X) | target r188 (`three@0.188.0`) | `confirmed` |

Selisih: HyperFrames 0.147.0 → r188 = 41 rilis; RAEA 0.185.0 → r188
= 3 rilis. Tidak ada mesin yang memakai r188. **Skill sumber ditulis
untuk r188; HyperFrames 0.147.0 harus dianggap rujukan API versi lama.**

Jalur utama HyperFrames = **WebGL 2 + GLSL** (seksi WebGL tiap skill).
Seksi `## WebGPU and TSL` di tiap skill adalah rujukan RAEA
(0.185.0/0.188.0), bukan jalur HyperFrames. Contoh CDN dan perintah
install di sumber (`npm i three@0.188.0`, import map CDN, `npx skills
add`) tidak diikuti; versi yang berlaku adalah pin di `tools/setup-*.sh`.

## API yang beda versi (tanda `[r188]`)

Tanda `[r188]` di bawah: API yang **tidak ada atau beda** di
0.147.0 (HyperFrames) dan/atau 0.185.0 (RAEA), diukur dari build npm
resmi (`three.module.js` + `three.core.js` tiap versi).

### Tidak ada di 0.147.0 (HyperFrames)

| API | Ada di | Ganti di HyperFrames 0.147.0 |
|---|---|---|
| `THREE.Timer` | r180+ | `THREE.Clock` (atau hitung delta sendiri dari `hf-seek`) |
| `THREE.BatchedMesh` | r159+ | `InstancedMesh`, atau gabung geometry |
| `THREE.VideoFrameTexture` | r178+ | `THREE.VideoTexture` |
| `THREE.NeutralToneMapping` | r180+ | `ACESFilmicToneMapping` |
| `THREE.AgXToneMapping` | r160+ | `ACESFilmicToneMapping` |
| `texture.colorSpace` / `renderer.outputColorSpace` | r152+ | `texture.encoding` / `renderer.outputEncoding` (`sRGBEncoding`, `LinearEncoding`) |
| chunk `<colorspace_fragment>` | r154+ | `<encodings_fragment>` |
| `renderer.setEffects()` | r182+ | `EffectComposer` + `RenderPass` + `UnrealBloomPass` |
| `WebGLRenderer` WebGL 2 saja | r163+ (WebGL 1 dibuang) | 0.147 masih punya `WebGL1Renderer`; HyperFrames tetap WebGL 2 |

### Tidak ada di 0.185.0 (RAEA 0.3.1)

| API | Ada di | Ganti |
|---|---|---|
| `THREE.GPUTimer` | r188 | ukur CPU `performance.now()`, atau naikkan pin RAEA |
| addon `lights/SunLight.js` | r188 | `DirectionalLight` + `castShadow` |
| addon `lighting/LightProbeGridWebGL.js` | r188 | `LightProbe` biasa |
| addon `lights/RectAreaLightTexturesLib.js` | r185+ | `RectAreaLightUniformsLib` (WebGL) |
| addon `lighting/ClusteredLighting.js` | r185+ | tidak ada di 0.185.0; pakai beberapa `PointLight`/`SpotLight` |
| addon `postprocessing/FXAAPass.js` | r178+ | `SMAAPass` (ada di 0.185.0) |
| addon `loaders/HDRLoader.js` | r180+ | `RGBELoader` (ada di 0.185.0) |
| addon `tsl/display/GTAONode.js`, `tsl/WebGLNodesHandler.js`, `lines/webgpu/Line2.js` | r185+ | sudah ada di 0.185.0; pakai apa adanya |

### Tidak ada di 0.147.0 DAN 0.185.0 (seksi WebGPU/TSL)

`three/webgpu`, `three/tsl`, `WebGPURenderer`, `RenderPipeline`,
`PostProcessing`, `*NodeMaterial`, `RectAreaLightNode`, `GPUTimer`
(baru r188) — semua ini hanya untuk RAEA (0.185.0 ke atas); di
HyperFrames 0.147.0 tidak ada sama sekali.

### Aturan pakai di HyperFrames 0.147.0 (rangkuman)

1. Import map CDN `three@0.188.0` **jangan** dipakai. Muat Three.js
   versi yang cocok dengan pin, atau ikuti `check` HyperFrames.
2. `texture.colorSpace = THREE.SRGBColorSpace` → di 0.147.0 pakai
   `texture.encoding = THREE.sRGBEncoding`.
3. `renderer.outputColorSpace` → `renderer.outputEncoding`.
4. `<colorspace_fragment>` → `<encodings_fragment>` di GLSL kustom.
5. `OutputPass` tidak ada di 0.147.0 (addon masuk r153). Chain
   `EffectComposer` berakhir di
   `ShaderPass(GammaCorrectionShader)` dari
   `three/addons/shaders/GammaCorrectionShader.js`, atau set
   `renderer.outputEncoding` langsung.
6. `Timer` → `Clock`; di HyperFrames waktu datang dari `hf-seek`,
   bukan jam.
7. `BatchedMesh` → `InstancedMesh`; `VideoFrameTexture` →
   `VideoTexture`; `NeutralToneMapping`/`AgXToneMapping` →
   `ACESFilmicToneMapping`.
8. `PMREMGenerator`, `InstancedMesh`, `ExtrudeGeometry`,
   `DataTexture`, `FogExp2`, `MeshPhysicalMaterial` (clearcoat,
   sheen, transmission, iridescence, anisotropy) ada di 0.147.0.
   `MeshPhysicalMaterial.dispersion` tidak ada di 0.147.0.
9. Seksi `## WebGPU and TSL` di tiap skill: **rujukan RAEA saja**,
   jangan diterjemahkan ke HyperFrames.
10. Contoh CDN dan perintah install di skill sumber tidak diikuti.

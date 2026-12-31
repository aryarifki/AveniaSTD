---
name: dunia-3d-realistis
description: Cara membangun video dunia 3D realistis dengan HyperFrames (Three.js WebGL 2 + GLSL). Sembilan teknik — procedural geometry, shadow mapping, procedural texture, normal mapping, weathering, instancing, atmospheric fog, color grading, planar reflection — dengan bentuk kerja, bukti yang harus terlihat, gagal seperti apa, batasnya, urutan membangun, urutan alat, dan biaya terukur. Bukan panduan gaya penyampaian.
---
# Dunia 3D Realistis — Cara Membangunnya

**Cakupan: cara membangun video dunia 3D realistis dengan
HyperFrames.** Berkas ini tidak mengatur narasi, HUD, tata letak,
palet, CTA, atau irama beat. Bentuk penyampaian diserahkan ke
keputusan episode; yang diatur di sini hanya **teknik 3D dan urutan
yang membuatnya bekerja**.

Sumber: bedah video referensi 720x1280, 30 fps, 3092 frame,
103,07 dtk. Yang diambil dari referensi hanya daftar dan urutan
teknik; teks, aset, dan bentuk penyampaiannya tidak.

## Mesin: HyperFrames (dikunci untuk Format 5)

**Keputusan Adryan 1 Jan 2027: Format 5 memakai HyperFrames.** Sudah
diputuskan, bukan panduan pilihan lagi; RAEA tidak dipakai untuk
Format 5. Format lain tetap bebas: RAEA tetap kompor format lain
(contoh Format 1, 2, 4), dan dua kompor tetap panduan pilihan untuk
format berikutnya.

Alasan keputusan — pilot dua mesin, adegan sama:

- RAEA 36,6 dtk, motif bata **hilang**.
- HyperFrames 34,8 dtk, motif bata **terlihat** (warna lebih pucat).

HyperFrames lebih cepat dan mempertahankan motif. Alasan teknis
pendukung: teknik dunia 3D realistis ditulis WebGL 2 + GLSL apa
adanya, sehingga tidak ada terjemahan shader seperti yang dibutuhkan
RAEA (TSL).

Teknik ditulis sebagai **Three.js WebGL 2 + GLSL**, sama seperti
referensi. HyperFrames hanya alat bantu: HTML + `<canvas>`, disapu
per frame lewat event `hf-seek`, ditangkap headless Chrome, dijahit
ffmpeg.

**Jalur patuh: WebGL 2 + GLSL.** Pin HyperFrames 0.10.84 =
three 0.147.0. **API three r188 yang tidak ada di 0.147.0 dilarang
dipakai.** Daftar dan gantinya di `rujukan-threejs/README.md` (seksi
"Tidak ada di 0.147.0"): `THREE.Timer` → `Clock`; `BatchedMesh` →
`InstancedMesh`; `VideoFrameTexture` → `VideoTexture`;
`NeutralToneMapping`/`AgXToneMapping` → `ACESFilmicToneMapping`;
`texture.colorSpace`/`renderer.outputColorSpace` →
`texture.encoding`/`renderer.outputEncoding`;
`<colorspace_fragment>` → `<encodings_fragment>`;
`renderer.setEffects()` → `EffectComposer`. Seksi
`## WebGPU and TSL` di rujukan adalah rujukan RAEA, **bukan** jalur
HyperFrames — jangan diterjemahkan ke sini.

**Mesin render dipilih per produksi**, tidak ada mesin wajib. Contoh
teruji: InstaBox `muse-vm` (4 vCPU, 8 GiB RAM, 20 GiB `/data`
persisten) dan VM Antigravity (Ubuntu 24.04, 4 vCPU, 15 GiB RAM);
jalur CPU SwiftShader tanpa GPU. Render panjang dipecah per chunk.
Mesin terpilih, renderer, dan angka biaya per frame dicatat di brief
(`00_plan/brief.json`) dan manifest episode; belum diukur =
`UNVERIFIED`.

**Gerbang cek versi (wajib sebelum render penuh)**: jalankan
`python3 tools/cek-versi.py --format format-5 --engine hyperframes
--brief 00_plan/brief.json`. Tabel terpasang/terbaru/status (mesin
render episode itu, skill episode itu lawan commit terbaru repo, Node,
ffmpeg, Chromium) dicatat di brief dan manifest. Alat hanya melapor:
versi tertinggal dilaporkan, keputusan update milik pengguna, tidak
ada update diam-diam di tengah produksi, pin versi dihormati.

Tanpa GPU, Chromium memakai SwiftShader (software). Angka pilot
terukur: **180 frame `1080x1920` di HyperFrames InstaBox SwiftShader
34,8 dtk = 0,19 dtk/frame, berkas 3,2 MB** (`confirmed`). RAEA di VM
llvmpipe 36,6 dtk, berkas 5,9 MB, motif bata hilang — alasan RAEA
tidak dipakai Format 5.

## Doktrin

Satu objek, satu kamera, satu arah cahaya. Tiap teknik **menambah
lapisan pada dunia yang sama** — tidak memotong ke adegan lain,
tidak mengganti objek, tidak mengganti kamera. Kemajuan terlihat
karena dunia bertambah nyata.

Urutan wajib, tidak boleh dibalik:

```
1 bentuk abu-abu → 2 bayangan → 3 motif → 4 normal → 5 kotor
→ 6 isi sekitar → 7 kedalaman udara → 8 warna → 9 pantulan
```

Alasan teknis: warna dan pantulan menyembunyikan kerja sebelumnya.
Kalau warna dipasang lebih dulu, bayangan, motif, dan normal map
tidak bisa lagi dinilai.

Tiap langkah punya **bentuk kerja** (apa yang dibangun), **bukti**
(apa yang harus berubah di layar), dan **gagal seperti apa**. Tanpa
bukti, teknik hanya klaim.

Semua gerak diambil dari waktu seek, bukan jam:

```js
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime ?? 0);
```

---

## 1. Procedural geometry

**Bentuk kerja**: semua bagian objek dari primitif (`BoxGeometry`,
`CylinderGeometry`, `PlaneGeometry`), `MeshStandardMaterial({ color:
0x9a9a9a, roughness: 1 })`, tanpa tekstur, tanpa bayangan. Lalu blok
diganti bentuk hasil kode: `ExtrudeGeometry` dari `THREE.Shape`,
`LatheGeometry`, atau `BufferGeometry` yang diisi sendiri. Bagian
berulang disusun dengan `InstancedMesh`.

```js
const shape = new THREE.Shape()
  .moveTo(-0.18, 0).lineTo(0.18, 0).lineTo(0.14, 0.05).lineTo(-0.14, 0.05);
const genteng = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false });
const atap = new THREE.InstancedMesh(genteng, mat, 8000);
atap.castShadow = atap.receiveShadow = true;   // matriks diisi sekali saat mount
scene.add(atap);
```

**Bukti**: objek terbaca sebagai objeknya walau tanpa warna dan
tekstur.

**Gagal**: kalau tanpa warna objek tidak terbaca, itu masalah
bentuk; warna tidak akan menutupinya.

**Batas**: bentuk organik licin (dedaunan, kain melengkung) tidak
layak satu per satu lewat kode — pakai bentuk kasar + normal map,
atau ganti objeknya.

**Biaya**: bangun 8.000 genteng (~768.000 vertex) 0,2 ms (terukur,
sekali mount). Render masuk angka global di bagian Biaya.

---

## 2. Shadow mapping

**Bentuk kerja**: satu `DirectionalLight` dengan `castShadow`, satu
`HemisphereLight` pengisi, `renderer.shadowMap.enabled = true`:

```js
const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(6, 8, 4);
light.castShadow = true;
light.shadow.mapSize.set(2048, 2048);
light.shadow.bias = -0.0005;
scene.add(light);
mesh.castShadow = mesh.receiveShadow = true;
```

GLSL depth pass tidak ditulis sendiri; Three.js merendernya. Kalau
tepi bayangan bergerigi, persempit `shadow.camera` ke wilayah objek.

**Bukti**: frame sebelum dan sesudah berbeda **hanya di daerah
bayangan**.

**Gagal**: *shadow acne* (garis gelap di permukaan datar),
*peter-panning* (bayangan lepas dari benda), atau bayangan dari dua
arah berbeda.

**Batas**: bayangan sinematik dari satu `DirectionalLight` butuh
resolusi peta tinggi dan tetap berderau di ujung lembut.

---

## 3. Procedural texture

**Bentuk kerja**: tekstur dihitung, bukan ditempel. `DataTexture`
dari `Uint8Array` hasil noise/voronoi/gelombang → `map` pada
`MeshStandardMaterial`. Skala ganda + offset supaya tidak terlihat
berulang. Untuk pola tajam, `ShaderMaterial`/GLSL di GPU per pixel.

```js
const N = 512, data = new Uint8Array(N * N * 4);
// isi: noise + voronoi + garis serat
const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
tex.colorSpace = THREE.SRGBColorSpace;
tex.needsUpdate = true;
```

**Bukti**: ada motif di permukaan, dan tidak ada satu berkas gambar
luar pun di `map`/`normalMap`.

**Gagal**: motif berulang terlihat (`repeat` bilangan bulat), arah
motif salah (serat kayu melintang), kontras lebih dari ~3x dalam
satu material.

**Batas**: wajah, kain, tulisan pada benda tidak layak prosedural —
butuh aset berlisensi tercatat.

**Biaya**: noise nilai 512x512 80,4 ms; voronoi 256x256 24,3 ms
(terukur, sekali). Jangan bangun per frame.

---

## 4. Normal mapping

**Bentuk kerja**: peta normal hasil sobel atas peta tinggi, dipasang
di `normalMap` material. **Siluet tidak boleh berubah** — hanya
kilau.

```js
mat.normalMap = normalTex;
mat.normalScale.set(1, 1);
mat.roughness = 0.9;   // wajib ikut naik, kalau tidak kinclong palsu
```

**Bukti**: diff bingkai sebelum/sesudah hanya di dalam badan benda,
bukan di tepi. Arah cahaya tidak berubah antar dua frame itu.

**Gagal**: permukaan mengkilap seperti plastik — `roughness` tidak
ikut dikoreksi. Kegagalan paling sering pada normal map.

**Batas**: tidak menambah geometri. Bentuk yang harus terbaca dari
siluet tidak bisa ditipu.

**Biaya**: peta normal 512x512 dari tinggi (sobel) 19,1 ms
(terukur). Teknik termurah dari sembilan.

---

## 5. Weathering

**Bentuk kerja**: campuran bobot di `onBeforeCompile`/`ShaderMaterial`
dari posisi dunia dan noise. Satu `uniform` maju per beat, shader
tidak ditulis ulang.

```glsl
// potongan fragment, disuntik lewat onBeforeCompile
float daki = smoothstep(0.6, 0.0, vWorldY + noise(vUv * 4.0) * 0.4);
gl_FragColor.rgb = mix(gl_FragColor.rgb, lumutColor, daki * uWeather);
```

**Bukti**: minimal dua jenis kotor berbeda (organik dan noda air);
kotoran mengikuti arah fisik — naik dari bawah, lebih pekat di sisi
teduh, terkumpul di sela dan bawah talang.

**Gagal**: kotoran di puncak atap, kepadatan seragam di seluruh
bidang (terlihat seperti filter), lumut hijau neon.

**Batas**: tiruan arah, bukan simulasi aliran air.

**Biaya**: campuran 100.000 vertex 9,5 ms (terukur, kalau di CPU).
Di shader biayanya pindah ke GPU.

---

## 6. Instancing

**Bentuk kerja**: satu bentuk dasar, ribuan salinan.

```js
const inst = new THREE.InstancedMesh(rantingGeo, mat, 50000);
const m = new THREE.Matrix4();
for (let i = 0; i < 50000; i++) inst.setMatrixAt(i, m.makeTranslation(x[i], y[i], z[i]));
inst.instanceMatrix.needsUpdate = true;
inst.castShadow = inst.receiveShadow = true;
scene.add(inst);
```

**Bukti**: kepadatan terisi tanpa menambah draw call per salinan;
sebaran tidak berpola.

**Gagal**: baris/lajur terlihat, lingkaran konsentris, salinan
mengambang atau menembus bangunan, tepi bidang kepadatan terlihat.

**Batas**: hanya untuk salinan bentuk yang sama. Biaya render
tumbuh dengan *instance × vertex per instance* (50.000 ranting 12
vertex = 600.000 vertex, sebanding 8.000 genteng).

**Biaya**: 50.000 matriks dibangun 30,6 ms (terukur, sekali).

---

## 7. Atmospheric fog

**Bentuk kerja**: `scene.fog = new THREE.FogExp2(0xc9d3d6, 0.018)`,
warnanya sama dengan `scene.background`. `THREE.Fog` linear kalau
butuh jarak pudar pasti.

**Bukti**: latar pudar, objek depan tetap kontras penuh, warna kabut
sama dengan warna langit di horizon.

**Gagal**: warna kabut beda dari horizon → garis batas; kabut merata
tanpa kedalaman; objek depan ikut pucat.

**Batas**: tidak menutupi latar yang kosong — hanya membuatnya
abu-abu kosong.

---

## 8. Color grading

**Bentuk kerja**: lapisan terakhir di atas seluruh gambar, bukan
perubahan tiap material. Dua jalur:

1. **LUT di dalam Three.js**: `ShaderPass`/`EffectComposer` dengan
   `.cube`/`.png` LUT berlisensi jelas.
2. **Grade di HyperFrames**: di lapisan HTML sesudah canvas — murah,
   tapi tidak bisa LUT 3D.

```js
composer.addPass(new ShaderPass(new THREE.ShaderPass.LUTPass(lutTex)));
```

**Bukti**: hitam tetap di bawah 0,02, bagian netral tidak bergeser
hijau/biru, dipasang sesudah semua 3D selesai.

**Gagal**: grading dipakai menutupi material yang salah. Kalau
sebelum grading salah, sesudahnya tetap salah.

**Batas**: grading bukan pencahayaan. Kontras tidak menambah
informasi yang tidak ada di render.

**Biaya**: LUT 33³ 3,2 ms (terukur).

---

## 9. Planar reflection — paling mahal, opsional

Tiga pilihan, murah → mahal:

1. **Tiruan**: `MeshStandardMaterial` `metalness 1`, `roughness 0.15`,
   `envMap` dari `PMREMGenerator`. Terlihat memantul, tidak akurat
   secara geometri.
2. **Kamera kedua**: kamera di bawah bidang air skala Y `-1`, render
   ke `WebGLRenderTarget`, pakai sebagai `map` permukaan air.
   Pantulan sungguhan, **satu pass penuh tambahan per frame**.
   Padanan `Reflector` bawaan Three.js.
3. **Ray tracing**: tidak dipakai di format ini — puluhan sampel per
   pixel, tak bisa diprediksi di software renderer.

**Bukti**: pantulan terbalik terhadap bidang air, lebih redup dari
benda aslinya, tepi tidak bergerigi, tidak ada garis jahitan.

**Batas**: kalau waktu render tidak wajar, **cabut teknik ini**
dulu, bukan teknik lain — di referensi pun disebut bonus.

---

## Biaya: apa yang terukur dan apa yang tidak

Diukur di mesin uji kontainer `deb-arya` (aarch64, tanpa GPU,
Chromium SwiftShader; mesin uji, bukan mesin render terpilih), kanvas `1080x1920`, 30 fps, adegan uji berisi
`shadowMap 2048` + `FogExp2` + `InstancedMesh` 50.000. Mesin tanpa
GPU (SwiftShader) 4 vCPU; angka ini berlaku sampai diukur ulang di
mesin terpilih:

| Ukuran | Hasil |
|---|---|
| Render 12 frame | 68,2 dtk |
| **Per frame** | **5,7 dtk** (`confirmed`) |
| 360 frame (pilot 12 dtk) | **≈ 34 menit**, ekstrapolasi linear, **belum diuji penuh** |
| Chromium | `--enable-unsafe-swiftshader` wajib, kalau tidak WebGL ditolak |

**Pilot pemilihan mesin (Adryan 1 Jan 2027, `confirmed`)**: 180 frame,
`1080x1920`, adegan sama di dua mesin.

| Mesin | Renderer | Waktu | Per frame | Berkas | Motif bata |
|---|---|---|---|---|---|
| HyperFrames | InstaBox SwiftShader | 34,8 dtk | 0,19 dtk | 3,2 MB | terlihat (warna lebih pucat) |
| RAEA | VM llvmpipe | 36,6 dtk | UNVERIFIED | 5,9 MB | hilang |

Hasil: HyperFrames dipilih untuk Format 5. Penyebab motif bata hilang
di RAEA belum dianalisis (`UNVERIFIED`).

Biaya bangun sekali-mount (Node 24, aarch64, terukur): 8.000 genteng
0,2 ms; 50.000 matriks 30,6 ms; noise 512x512 80,4 ms; voronoi
256x256 24,3 ms; normal sobel 512x512 19,1 ms; LUT 33³ 3,2 ms;
weathering 100.000 vertex 9,5 ms.

Kesimpulan: semua murah kalau dihitung sekali saat mount, mahal
kalau dihitung per frame di CPU.

## Urutan alat

| Tahap | Alat | Keluaran |
|---|---|---|
| Pasang | `bash tools/setup-hyperframes.sh` | versi 0.10.84 siap |
| Cek versi | `python3 tools/cek-versi.py --format format-5 --engine hyperframes --brief 00_plan/brief.json` | tabel terpasang/terbaru/status, dicatat di brief+manifest |
| Bangun | `npx hyperframes@0.10.84 preview` | pratinjau browser |
| Audit | `npx hyperframes@0.10.84 check` | lolos/gagal + laporan |
| Render | `npx hyperframes@0.10.84 render -o master.mp4` | klip |
| QC | `python3 tools/qc-angka.py master.mp4 00_plan/brief.json` | angka |

`check` wajib lulus sebelum `render`; gerbang preflight tetap
(`docs/PREFLIGHT.md`). Render panjang dipecah per chunk (maks 120
menit per run), tiap chunk dicatat di `manifest.json` dengan
`engine: "hyperframes"`.

## Gerbang kualitas

1. Tiap teknik muncul sesudah teknik sebelumnya, dalam urutan di
   atas, pada frame yang tertulis.
2. Satu objek, satu kamera, satu arah cahaya utama (kecuali kamera
   pantulan).
3. Tiap teknik punya bukti pada satu pasang frame sebelum/sesudah;
   teknik tanpa bukti = gagal.
4. Tidak ada fotoreal palsu: bagian yang masih primitif disebut
   primitif.
5. Satu mesin render per episode, dicatat di brief dan manifest;
   tidak dicampur dua mesin tanpa keputusan produksi.
6. Biaya yang belum terukur ditulis `UNVERIFIED`.
## Rujukan API
Delapan skill Three.js (fundamentals, geometry, lighting, materials,
textures, shaders, postprocessing, performance) dari
CloudAI-X/threejs-skills (MIT) ada di `rujukan-threejs/` — lapisan
ketepatan API di bawah skill ini, bukan pengganti aturan gaya.
Pin versi: HyperFrames 0.10.84 = three 0.147.0; RAEA 0.3.1 = three
0.185.0; skill sumber target r188. Beda versi dan aturan pakai:
`rujukan-threejs/README.md`. Seksi WebGPU/TSL di rujukan = rujukan
RAEA; jalur HyperFrames = WebGL 2 + GLSL.

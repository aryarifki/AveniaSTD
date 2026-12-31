# Format 5 — Panduan Membuat Video Dunia 3D Realistis

**Cakupan berkas ini: satu hal saja — cara membangun video dunia 3D
realistis.** Hasil bedah video referensi dipakai hanya untuk satu
pertanyaan: *teknik apa, dijalankan bagaimana, dan bukti apa yang
membuatnya berhasil.* Bentuk penyampaian referensi (narasi, CTA, HUD,
tata letak, palet UI, format daftar, irama beat, transisi) **tidak
diambil, tidak disalin, dan tidak dijadikan aturan.**

Sumber teknik: bedah video referensi 720x1280, 30 fps, 3092 frame,
103,07 dtk. Yang dipakai dari referensi hanya **daftar dan urutan
teknik**; sisanya bukti bahwa urutan itu bekerja.

## Mesin: HyperFrames (terkunci untuk Format 5)

**Keputusan Adryan 1 Jan 2027: mesin Format 5 dikunci ke HyperFrames.**
Bukan lagi panduan pilihan — untuk Format 5 sudah diputuskan, tidak
ada pilihan RAEA. Format lain tetap memakai panduan dua kompor
(`docs/ATURAN-TERKUNCI.md`).

Alasan keputusan: pilot dua mesin pada adegan yang sama. Hasil:
**RAEA 36,6 dtk, motif bata hilang; HyperFrames 34,8 dtk, motif bata
terlihat walau warna lebih pucat.** HyperFrames lebih cepat dan
mempertahankan motif, jadi RAEA tidak dipakai untuk Format 5.

Alasan teknisnya juga tetap berlaku: teknik dunia 3D realistis
ditulis WebGL 2 + GLSL apa adanya; RAEA harus menerjemahkannya ke
TSL. HyperFrames (`tools/setup-hyperframes.sh`, terpin `0.10.84`)
untuk yang ditulis WebGL 2 + GLSL apa adanya.

Tekniknya ditulis sebagai **Three.js WebGL 2 + GLSL** — sama seperti
video referensi — jadi tidak ada terjemahan shader. HyperFrames hanya
alat bantu: HTML + `<canvas>`, disapu per frame lewat event
`hf-seek`, ditangkap headless Chrome, lalu dijahit ffmpeg.

**Jalur wajib Format 5: WebGL 2 + GLSL.** Pin HyperFrames 0.10.84 =
three 0.147.0. API three r188 (0.188.0) yang **tidak ada di 0.147.0
tidak boleh dipakai** — daftarnya di
`skills/dunia-3d-realistis/rujukan-threejs/README.md` (seksi "Tidak
ada di 0.147.0"). Contoh: `THREE.Timer`, `BatchedMesh`,
`VideoFrameTexture`, `NeutralToneMapping`, `AgXToneMapping`,
`texture.colorSpace`/`renderer.outputColorSpace`,
`<colorspace_fragment>`, `renderer.setEffects()`. Gantinya di 0.147.0
ada di tabel yang sama (`Clock`, `InstancedMesh`, `VideoTexture`,
`ACESFilmicToneMapping`, `texture.encoding`/`renderer.outputEncoding`,
`<encodings_fragment>`, `EffectComposer`). Seksi `## WebGPU and TSL`
di rujukan adalah rujukan RAEA, **bukan** jalur HyperFrames.

**Mesin render dipilih per produksi.** Contoh teruji: InstaBox
`muse-vm` (4 vCPU, 8 GiB RAM, 20 GiB `/data` persisten), VM
Antigravity (Ubuntu 24.04, 4 vCPU, 15 GiB RAM), atau mesin pengguna
sendiri. Jalur CPU **SwiftShader** tanpa GPU. Mesin lain boleh;
tidak ada mesin wajib. Render panjang dipecah per chunk.

Sebelum render penuh jalankan gerbang cek versi
(`python3 tools/cek-versi.py --format format-5 --engine hyperframes
--brief 00_plan/brief.json`); hasilnya dicatat di brief dan manifest.
Alat hanya melapor, pin versi dihormati, update keputusan pengguna.

Catat di brief (`00_plan/brief.json`) dan manifest episode: mesin
terpilih, renderer, dan angka biaya per frame. Belum diukur =
`UNVERIFIED`.

Tanpa GPU, Chromium memakai SwiftShader (software): 5,7 dtk/frame di
`1080x1920`, 360 frame ≈ 34 menit (belum teruji penuh).

## Metode: satu dunia, dibangun bertahap

Aturan pokok: **satu objek, satu kamera, satu arah cahaya**. Tiap
teknik menambah lapisan pada dunia yang sama. Tidak memotong ke
adegan lain, tidak mengganti objek, tidak mengganti kamera. Kemajuan
terlihat karena dunia bertambah nyata, bukan karena gambar berganti.

Urutan wajib, tidak boleh dibalik:

```
1 bentuk abu-abu → 2 bayangan → 3 motif → 4 normal → 5 kotor
→ 6 isi sekitar → 7 kedalaman udara → 8 warna → 9 pantulan
```

Alasannya teknis, bukan gaya: warna dan pantulan menyembunyikan kerja
sebelumnya. Kalau warna dipasang lebih dulu, kita tidak bisa lagi
melihat apakah bayangan, motif, atau normal map benar.

Tiap langkah punya tiga hal: **bentuk kerja** (apa yang dibangun),
**bukti** (apa yang harus terlihat berubah di layar), dan **gagal
seperti apa** (tanda teknik itu belum benar). Tanpa bukti, sebuah
teknik hanya klaim.

Semua gerak diambil dari waktu seek, bukan jam:

```js
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime ?? 0);
```

## 1. Bentuk abu-abu (procedural geometry)

**Bentuk kerja**: semua bagian objek dari primitif
(`BoxGeometry`, `CylinderGeometry`, `PlaneGeometry`), material
`MeshStandardMaterial({ color: 0x9a9a9a, roughness: 1 })`, tanpa
tekstur, tanpa bayangan. Lalu blok itu diganti bentuk hasil kode:
`ExtrudeGeometry` dari `THREE.Shape`, `LatheGeometry`, atau
`BufferGeometry` yang diisi `Float32Array` sendiri. Bagian berulang
(genteng, papan, bata) disusun dengan `InstancedMesh`.

```js
const shape = new THREE.Shape()
  .moveTo(-0.18, 0).lineTo(0.18, 0).lineTo(0.14, 0.05).lineTo(-0.14, 0.05);
const genteng = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false });
const atap = new THREE.InstancedMesh(genteng, mat, 8000);
atap.castShadow = atap.receiveShadow = true;   // matriks diisi sekali saat mount
scene.add(atap);
```

**Bukti**: objek bisa dikenali sebagai objeknya walau belum ada
warna dan tekstur sama sekali.

**Gagal seperti apa**: kalau tanpa warna objek tidak terbaca, itu
masalah bentuk — warna tidak akan menutupinya.

**Batas**: bentuk organik licin (dedaunan, kain melengkung) tidak
layak dibuat satu per satu lewat kode. Pakai bentuk kasar + normal
map, atau ganti objeknya.

## 2. Bayangan (shadow mapping)

**Bentuk kerja**: satu `DirectionalLight` dengan `castShadow`, satu
`HemisphereLight` pengisi, dan `renderer.shadowMap.enabled = true`:

```js
const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(6, 8, 4);
light.castShadow = true;
light.shadow.mapSize.set(2048, 2048);
light.shadow.bias = -0.0005;
scene.add(light);
mesh.castShadow = mesh.receiveShadow = true;
```

GLSL tidak perlu ditulis sendiri: Three.js merender depth pass-nya.
Kalau perlu bayangan lebih rapat, persempit `shadow.camera` ke
wilayah objek — ortho frustum yang terlalu lebar membuat tepi
bayangan bergerigi.

**Bukti**: setelah teknik ini dinyalakan, frame sebelum dan sesudah
berbeda **hanya di daerah bayangan**.

**Gagal seperti apa**: *shadow acne* (garis gelap di permukaan
datar), *peter-panning* (bayangan lepas dari benda), atau bayangan
dari dua arah berbeda.

**Batas**: bayangan sinematik dari satu `DirectionalLight` butuh
resolusi peta tinggi, dan tetap berderau di ujung lembut. Jangan
janjikan lebih.

## 3. Motif (procedural texture)

**Bentuk kerja**: tekstur dihitung, bukan ditempel. `DataTexture`
dari `Uint8Array` hasil noise/voronoi/fungsi gelombang → `map` pada
`MeshStandardMaterial`. Skala ganda + offset supaya tidak terlihat
berulang. Untuk pola yang harus tajam, tulis `ShaderMaterial`/GLSL
dan biarkan GPU menghitung per pixel.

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

**Gagal seperti apa**: motif berulang terlihat (rasio `repeat`
bilangan bulat), arah motif salah (serat kayu melintang), kontras
lebih dari ~3x dalam satu material.

**Batas**: wajah, kain, tulisan pada benda tidak layak prosedural —
itu butuh aset berlisensi tercatat.

## 4. Normal (normal mapping)

**Bentuk kerja**: peta normal hasil sobel atas peta tinggi, dipasang
di `normalMap` material. **Siluet tidak boleh berubah** — yang
berubah hanya kilau.

```js
mat.normalMap = normalTex;
mat.normalScale.set(1, 1);
mat.roughness = 0.9;   // wajib ikut naik, kalau tidak kinclong palsu
```

**Bukti**: diff bingkai antara sebelum dan sesudah hanya terjadi di
dalam badan benda, bukan di tepinya. Arah cahaya tidak berubah antar
dua frame itu (kalau berubah, uji tidak sah).

**Gagal seperti apa**: permukaan jadi mengkilap seperti plastik —
tanda `roughness` tidak ikut dikoreksi. Ini kegagalan paling sering
pada normal map.

**Batas**: normal map tidak menambah geometri. Bentuk yang harus
terbaca dari siluet tidak bisa ditipu dengan normal map.

## 5. Kotor (weathering)

**Bentuk kerja**: campuran bobot di `onBeforeCompile` / `ShaderMaterial`
dari posisi dunia dan noise. Satu `uniform` maju per beat, bukan
shader ditulis ulang.

```glsl
// potongan fragment, disuntik lewat onBeforeCompile
float daki = smoothstep(0.6, 0.0, vWorldY + noise(vUv * 4.0) * 0.4);
gl_FragColor.rgb = mix(gl_FragColor.rgb, lumutColor, daki * uWeather);
```

**Bukti**: minimal dua jenis kotor berbeda (organik dan noda air),
dan kotoran mengikuti arah fisik: naik dari bawah, lebih pekat di
sisi teduh, terkumpul di sela dan bawah talang.

**Gagal seperti apa**: kotoran di puncak atap, kepadatan seragam di
seluruh bidang (terlihat seperti filter, bukan kotor), lumut hijau
neon.

**Batas**: ini tiruan arah, bukan simulasi aliran air. Jangan
janjikan hasil setara simulasi.

## 6. Isi sekitar (instancing)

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

**Gagal seperti apa**: baris atau lajur terlihat, lingkaran
konsentris, salinan mengambang/menembus bangunan, tepi bidang
kepadatan terlihat.

**Batas**: hanya untuk salinan bentuk yang sama. Variasi bentuk
banyak butuh beberapa mesh — tetap lebih murah, bukan gratis.
Biaya render tumbuh dengan *instance × vertex per instance*.

## 7. Kedalaman udara (atmospheric fog)

**Bentuk kerja**: `scene.fog = new THREE.FogExp2(0xc9d3d6, 0.018)`,
warnanya sama dengan `scene.background`. `THREE.Fog` linear kalau
butuh jarak pudar pasti.

**Bukti**: latar pudar, objek depan tetap kontras penuh, dan warna
kabut sama dengan warna langit di horizon.

**Gagal seperti apa**: warna kabut beda dari horizon → muncul garis
batas; kabut merata tanpa kedalaman; objek depan ikut pucat.

**Batas**: fog tidak menutupi latar yang kosong — hanya membuatnya
abu-abu kosong.

## 8. Warna (color grading)

**Bentuk kerja**: lapisan terakhir di atas seluruh gambar, bukan
perubahan tiap material. Dua jalur:

1. **LUT di dalam Three.js**: `ShaderPass`/`EffectComposer` dengan
   `.cube`/`.png` LUT berlisensi jelas.
2. **Grade di HyperFrames**: bungkus canvas, terapkan filter/grading
   di lapisan HTML sesudah canvas — lebih murah, tapi tidak bisa
   memakai LUT 3D.

```js
composer.addPass(new ShaderPass(new THREE.ShaderPass.LUTPass(lutTex)));
```

**Bukti**: hitam tetap di bawah 0,02 (tidak jadi abu-abu), bagian
netral tidak bergeser hijau/biru, dan grading dipasang sesudah semua
3D selesai.

**Gagal seperti apa**: grading dipakai untuk menutupi material yang
salah. Kalau sebelum grading terlihat salah, sesudahnya tetap salah.

**Batas**: grading bukan pencahayaan. Menambah kontras tidak
menambah informasi yang tidak ada di render.

## 9. Pantulan (planar reflection) — paling mahal, opsional

Tiga pilihan, urut murah → mahal:

1. **Tiruan**: `MeshStandardMaterial` `metalness 1`, `roughness 0.15`,
   `envMap` dari `PMREMGenerator`. Terlihat memantul, tidak akurat
   secara geometri.
2. **Kamera kedua**: kamera di bawah bidang air skala Y `-1`, render
   ke `WebGLRenderTarget`, pakai sebagai `map` permukaan air.
   Pantulan sungguhan, **satu pass penuh tambahan per frame**.
   Padanan `Reflector` bawaan Three.js melakukan ini.
3. **Ray tracing**: tidak dipakai di format ini. Biayanya puluhan
   sampel per pixel dan tidak bisa diprediksi di software renderer.

**Bukti**: pantulan terbalik terhadap bidang air, lebih redup dari
benda aslinya, tepi tidak bergerigi, tidak ada garis jahitan.

**Batas**: kalau waktu render jadi tidak wajar, **cabut teknik ini**
dulu, bukan teknik lain — di referensi pun ini disebut bonus, bukan
bagian dari delapan.

## Biaya: apa yang terukur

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

Biaya bangun sekali-mount (Node 24, aarch64, terukur):

| Pekerjaan | Terukur |
|---|---|
| 8.000 genteng (~768.000 vertex) disusun | 0,2 ms |
| 50.000 matriks instancing dibangun | 30,6 ms |
| noise nilai 512x512 | 80,4 ms |
| voronoi 256x256, 32 sel | 24,3 ms |
| peta normal 512x512 dari tinggi (sobel) | 19,1 ms |
| LUT 33³ dibangun | 3,2 ms |
| campuran weathering 100.000 vertex | 9,5 ms |

Kesimpulan: semua murah **kalau dihitung sekali saat mount**, dan
mahal **kalau dihitung per frame di CPU**. Bangun tekstur dan
matriks sekali, lalu hanya `uniform` yang berubah per frame.

## Urutan alat

| Tahap | Alat | Keluaran |
|---|---|---|
| Pasang | `bash tools/setup-hyperframes.sh` | versi 0.10.84 siap |
| Cek versi | `python3 tools/cek-versi.py --format format-5 --engine hyperframes --brief 00_plan/brief.json` | tabel terpasang/terbaru/status, dicatat di brief+manifest |
| Bangun | `npx hyperframes@0.10.84 preview` | pratinjau di browser |
| Audit | `npx hyperframes@0.10.84 check` | lolos/gagal + laporan |
| Render | `npx hyperframes@0.10.84 render -o master.mp4` | klip |
| QC | `python3 tools/qc-angka.py master.mp4 00_plan/brief.json` | angka |

Aturan: `check` wajib lulus sebelum `render`; gerbang preflight tetap
berlaku (`docs/PREFLIGHT.md`). Render panjang dipecah per chunk dan
tiap chunk dicatat di `manifest.json` dengan `engine: "hyperframes"`.

## Gerbang kualitas sebelum dinyatakan berhasil

1. Setiap teknik muncul **sesudah** teknik sebelumnya, dalam urutan
   di atas, pada frame yang tertulis.
2. Satu objek, satu kamera, satu arah cahaya utama (kecuali kamera
   pantulan).
3. Tiap teknik punya bukti yang bisa dilihat pada satu pasang frame
   sebelum/sesudahnya; teknik tanpa bukti = gagal.
4. Tidak ada fotoreal palsu: bagian yang masih primitif disebut
   primitif, bukan "realistis".
5. Satu mesin render per episode, dicatat di brief dan manifest.
6. Biaya yang belum terukur ditulis `UNVERIFIED`, tidak diganti
   kira-kira.

## Pilot yang membuktikan panduan ini

Satu episode pendek tanpa VO, 1080x1920, 30 fps, 360 frame (12 dtk).
Satu objek kecil di lereng, satu kamera, satu cahaya. Empat fase:

| Fase | Frame | Teknik yang menyala |
|---|---|---|
| b1 | 0–90 | bentuk abu-abu (procedural geometry) |
| b2 | 90–180 | shadow mapping → procedural texture → normal mapping |
| b3 | 180–270 | weathering → instancing |
| b4 | 270–360 | atmospheric fog → color grading → planar reflection |

Belum dirender: menunggu jadwal dari Adryan. Perkiraan waktu render
di mesin tanpa GPU ≈ 34 menit untuk 360 frame di SwiftShader
(ekstrapolasi dari 5,7 dtk/frame, belum teruji penuh). Render
panjang dipecah per chunk.

### Pilot pemilihan mesin — keputusan Adryan 1 Jan 2027

Adegan sama, dua mesin. Ukuran pilot: 180 frame, `1080x1920`.
`confirmed` (terukur):

| Mesin | Renderer | Waktu | Per frame | Berkas | Motif bata |
|---|---|---|---|---|---|
| HyperFrames | InstaBox SwiftShader | 34,8 dtk | 0,19 dtk | 3,2 MB | terlihat (warna lebih pucat) |
| RAEA | VM llvmpipe | 36,6 dtk | UNVERIFIED | 5,9 MB | hilang |

Vonis: **HyperFrames dipilih untuk Format 5** — lebih cepat dan motif
bata bertahan. Motif bata hilang di RAEA dicatat sebagai temuan pilot,
belum dianalisis penyebabnya (`UNVERIFIED`).

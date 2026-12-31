---
name: dunia-3d-realistis
description: Cara membangun video dunia 3D realistis di RAEA murni (Three.js WebGPU + TSL). Sembilan teknik — procedural geometry, shadow mapping, procedural texture, normal mapping, weathering, instancing, atmospheric fog, color grading, planar reflection — dengan bentuk kerja, terjemahan GLSL ke TSL, bukti yang harus terlihat, gagal seperti apa, batasnya, urutan membangun, urutan alat, dan biaya terukur. Bukan panduan gaya penyampaian.
---
# Dunia 3D Realistis — Cara Membangunnya

**Cakupan: cara membangun video dunia 3D realistis di RAEA murni.**
Berkas ini tidak mengatur narasi, HUD, tata letak, palet, CTA, atau
irama beat. Bentuk penyampaian diserahkan ke keputusan episode;
yang diatur di sini hanya **teknik 3D dan urutan yang membuatnya
bekerja**.

Sumber: bedah video referensi 720x1280, 30 fps, 3092 frame,
103,07 dtk. Yang diambil dari referensi hanya daftar dan urutan
teknik; teks, aset, dan bentuk penyampaiannya tidak.

Mesin: **RAEA murni**. Referensi memakai **WebGL 2 + GLSL**; RAEA
memakai **WebGPU + TSL** (`three/webgpu`, `three/tsl`). Tiap teknik
karena itu dipetakan ulang, dan teknik tanpa padanan bawaan
dinyatakan apa adanya beserta gantinya.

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

---

## 1. Procedural geometry

**Bentuk kerja**: semua bagian objek dari primitif (`boxGeometry`,
`cylinderGeometry`, `planeGeometry`), `color="#9a9a9a"`,
`roughness 1`, tanpa tekstur, tanpa bayangan. Lalu blok itu diganti
bentuk hasil kode: `extrudeGeometry` dari `THREE.Shape`,
`latheGeometry`, atau `BufferGeometry` yang diisi sendiri. Bagian
berulang disusun dengan `<instancedMesh>`.

```tsx
const shape = new THREE.Shape()
  .moveTo(-0.18, 0).lineTo(0.18, 0).lineTo(0.14, 0.05).lineTo(-0.14, 0.05);
const genteng = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false });
<instancedMesh args={[genteng, mat, 8000]} count={8000} castShadow receiveShadow>
  {/* matriks diisi sekali di awal, bukan tiap frame */}
</instancedMesh>
```

**GLSL→TSL**: tidak perlu — ini geometri. Loop GLSL pembentuk vertex
di referensi = aritmetika TypeScript saat mount.

**Bukti**: objek terbaca sebagai objeknya walau tanpa warna dan
tekstur.

**Gagal**: kalau tanpa warna objek tidak terbaca, itu masalah
bentuk; warna tidak akan menutupinya.

**Batas**: bentuk organik licin (dedaunan, kain melengkung) tidak
layak satu per satu lewat kode — pakai bentuk kasar + normal map,
atau ganti objeknya.

**Biaya**: bangun 8.000 genteng (~768.000 vertex) 0,2 ms (terukur,
sekali mount). Render `UNVERIFIED`.

---

## 2. Shadow mapping

**Bentuk kerja**: satu `directionalLight` dengan `castShadow`, satu
`hemisphereLight` pengisi. Properti bertanda hubung didukung RAEA
(`sdk/scene.ts`):

```tsx
<directionalLight position={[6, 8, 4]} intensity={3} castShadow
  shadow-mapSize={[2048, 2048]} shadow-camera-left={-12} shadow-camera-right={12}
  shadow-camera-top={12} shadow-camera-bottom={-12} shadow-bias={-0.0005} />
<mesh castShadow receiveShadow>…</mesh>
```

**GLSL→TSL**: referensi menulis depth pass sendiri di GLSL; RAEA
tidak perlu — WebGPU menangani peta bayangan. TSL hanya dipakai
kalau ingin mengubah cara membacanya (`material.shadowNode`).

**Bukti**: frame sebelum dan sesudah berbeda **hanya di daerah
bayangan**.

**Gagal**: *shadow acne* (garis gelap di permukaan datar),
*peter-panning* (bayangan lepas dari benda), atau bayangan dari dua
arah berbeda.

**Batas**: bayangan sinematik dari satu `directionalLight` butuh
resolusi peta tinggi dan tetap berderau di ujung lembut.

**Biaya**: render `UNVERIFIED`. Tiruan CPU depth pass 20.000 tri ke
1024² = 25,9 ms — angka batas atas kasar, bukan angka GPU.

---

## 3. Procedural texture

**Bentuk kerja**: tekstur dihitung, bukan ditempel. `DataTexture`
dari `Uint8Array` hasil noise/voronoi/gelombang → `map` pada
`meshStandardMaterial`. Skala ganda + offset supaya tidak terlihat
berulang. Untuk pola tajam, tulis di `colorNode` (TSL) dan biarkan
GPU menghitung per pixel.

```ts
const N = 512, data = new Uint8Array(N * N * 4);
// isi: noise + voronoi + garis serat
const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
tex.colorSpace = THREE.SRGBColorSpace;
tex.needsUpdate = true;
```

**GLSL→TSL**: `texture2D(tex, uv)` → `texture(tex, uv)`; `fract`,
`mix`, `smoothstep` → nama sama dari `three/tsl`. Noise buatan
sendiri ditulis sebagai node, bukan string shader.

**Bukti**: ada motif di permukaan, dan tidak ada satu berkas gambar
luar pun di `map`/`normalMap`.

**Gagal**: motif berulang terlihat (`repeat` bilangan bulat), arah
motif salah (serat kayu melintang), kontras lebih dari ~3x dalam
satu material.

**Batas**: wajah, kain, tulisan pada benda tidak layak prosedural —
butuh aset berlisensi tercatat.

**Biaya**: noise nilai 512x512 80,4 ms; voronoi 256x256 24,3 ms
(terukur, sekali). Render `UNVERIFIED`. Jangan bangun per frame.

---

## 4. Normal mapping

**Bentuk kerja**: `normalMap()` pada `normalNode` material, dari
`DataTexture` normal hasil sobel atas peta tinggi; atau langsung
TSL. **Siluet tidak boleh berubah** — hanya kilau.

```ts
import { normalMap, texture } from "three/tsl";
mat.normalNode = normalMap(normalTexture, …);
```

**GLSL→TSL**: `normalize(cross(dFdx(pos), dFdy(pos)))` →
`positionGeometry`/`normalGeometry` lewat `cross`+`normalize`;
`UnpackNormal` → `normalMap(node, scaleNode)`. `perturbNormal2Arb`
tidak ada padanannya — pakai `normalMap` bawaan.

**Bukti**: diff bingkai sebelum/sesudah hanya di dalam badan benda,
bukan di tepi. Arah cahaya tidak berubah antar dua frame itu.

**Gagal**: permukaan mengkilap seperti plastik — `roughness` tidak
ikut dikoreksi. Kegagalan paling sering pada normal map.

**Batas**: tidak menambah geometri. Bentuk yang harus terbaca dari
siluet tidak bisa ditipu.

**Biaya**: peta normal 512x512 dari tinggi (sobel) 19,1 ms
(terukur). Render `UNVERIFIED`. Teknik termurah dari sembilan.

---

## 5. Weathering

**Bentuk kerja**: campuran bobot di TSL dari posisi dunia dan noise,
ditulis ke `colorNode`. Tidak ada node "weathering" bawaan.

```ts
import { mix, positionWorld, smoothstep, texture } from "three/tsl";
const daki = smoothstep(0.6, 0.0, positionWorld.y.add(texture(noiseTex, uv).r.mul(0.4)));
mat.colorNode = mix(baseColor, lumutColor, daki);
```

**GLSL→TSL**: uniform + `mix()` → `uniform()` (lewat `values`) +
`mix()`. `fbm` rekursif tetap sama, tapi simpan oktaf sebagai node
konstan agar tidak dihitung ulang tiap frame.

**Bukti**: minimal dua jenis kotor berbeda (organik dan noda air);
kotoran mengikuti arah fisik — naik dari bawah, lebih pekat di sisi
teduh, terkumpul di sela dan bawah talang.

**Gagal**: kotoran di puncak atap, kepadatan seragam di seluruh
bidang (terlihat seperti filter), lumut hijau neon.

**Batas**: tiruan arah, bukan simulasi aliran air.

**Biaya**: campuran 100.000 vertex 9,5 ms (terukur, kalau di CPU).
Sebagai node TSL biayanya pindah ke GPU, `UNVERIFIED`.

---

## 6. Instancing

**Bentuk kerja**: satu bentuk dasar, ribuan salinan.
`<instancedMesh args={[geo, mat, 50000]} count={50000} />`; isi
`setMatrixAt` sekali di awal lalu `instanceMatrix.needsUpdate`.
`instancedMesh` dan `instanceMatrix`/`instanceColor` ditangani RAEA
(`sdk/scene.ts`).

**GLSL→TSL**: instancing adalah fitur renderer. `gl_InstanceID` di
vertex shader → `instanceIndex` di TSL.

**Bukti**: kepadatan terisi tanpa menambah draw call per salinan;
sebaran tidak berpola.

**Gagal**: baris/lajur terlihat, lingkaran konsentris, salinan
mengambang atau menembus bangunan, tepi bidang kepadatan terlihat.

**Batas**: hanya untuk salinan bentuk yang sama. Biaya render
tumbuh dengan *instance × vertex per instance* (50.000 ranting 12
vertex = 600.000 vertex, sebanding 8.000 genteng).

**Biaya**: 50.000 matriks dibangun 30,6 ms (terukur, sekali).
Render `UNVERIFIED`.

---

## 7. Atmospheric fog

**Bentuk kerja**: `<fogExp2 attach="fog" args={[warna, 0.018]} />`
(dipasang otomatis ke scene, `sdk/scene.ts`). `<fog>` linear kalau
butuh jarak pudar pasti.

**GLSL→TSL**: `mix(color, fogColor, fogFactor)` di fragment shader
tidak perlu ditulis — `fogNode` material sudah memakai fog scene.
Kalau butuh kabut lebih tinggi di lembah, tulis `material.fogNode`
sendiri dengan `positionWorld.y`.

**Bukti**: latar pudar, objek depan tetap kontras penuh, warna kabut
sama dengan warna langit di horizon.

**Gagal**: warna kabut beda dari horizon → garis batas; kabut merata
tanpa kedalaman; objek depan ikut pucat.

**Batas**: tidak menutupi latar yang kosong — hanya membuatnya
abu-abu kosong.

**Biaya**: tiruan CPU 1080x1920 = 19,8 ms **per frame** (terukur).
Di CPU, 360 frame ≈ 7,1 dtk hanya untuk fog — wajib di GPU. Render
`UNVERIFIED`.

---

## 8. Color grading

**Bentuk kerja**: lapisan terakhir di atas seluruh gambar lewat
`<effect>`, bukan perubahan tiap material. `grade()` dan `lut()`
sudah ada di `sdk/shader.ts` (TSL).

```tsx
import { grade } from "raea";
<effect shader={({ rgb }) => grade(rgb, {
  exposure: 0.05, contrast: 0.12, saturation: -0.08,
  lift: [0.01, 0.008, 0.006], gain: [1.02, 1.0, 0.97], temperature: 0.06,
})} />
```

**GLSL→TSL**: referensi memakai LUT `.png` + shader GLSL sendiri.
Di RAEA tidak perlu menulis shader: `grade()` sudah TSL, `lut()`
membaca `.cube` lewat `texture3D`. Jangan bangun LUT 33³ sendiri
kalau `grade()` cukup.

**Bukti**: hitam tetap di bawah 0,02, bagian netral tidak bergeser
hijau/biru, dipasang sesudah semua 3D selesai.

**Gagal**: grading dipakai menutupi material yang salah. Kalau
sebelum grading salah, sesudahnya tetap salah.

**Batas**: grading bukan pencahayaan. Kontras tidak menambah
informasi yang tidak ada di render.

**Biaya**: LUT 33³ 3,2 ms; tiruan CPU seluruh frame 19,8 ms per
frame (terukur). Render `UNVERIFIED`.

---

## 9. Planar reflection — paling mahal, opsional

RAEA **tidak punya node planar reflection bawaan** (tidak ada di
daftar ekspor SDK). Tiga pilihan, murah → mahal:

1. **Tiruan**: `meshStandardMaterial` `metalness 1`, `roughness 0.15`,
   `envMap` dari `PMREMGenerator`. Terlihat memantul, tidak akurat
   secara geometri.
2. **Kamera kedua**: kamera di bawah bidang air skala Y `-1`, render
   ke `WebGLRenderTarget`, pakai sebagai `map` permukaan air.
   Pantulan sungguhan, **satu pass penuh tambahan per frame**.
3. **Ray tracing RAEA**: `rays: true` (atau `rays: 32`) di `film`.
   Jalur RAEA sendiri (Slang → WebGPU), pantulan akurat, puluhan
   sampel per pixel. **Selalu uji satu frame dulu** dengan
   `raea render adegan.tsx uji.png --at 0:04`.

**GLSL→TSL**: `texture2DProj` + matriks refleksi → pilihan 2
memakai kamera kedua, pilihan 1 `envMap` bawaan; kalau tetap
shader, `reflect(viewDir, normal)` lalu `sample()` dari `Picture`.

**Bukti**: pantulan terbalik terhadap bidang air, lebih redup dari
benda aslinya, tepi tidak bergerigi, tidak ada garis jahitan.

**Batas**: kalau waktu render tidak wajar, **cabut teknik ini**
dulu, bukan teknik lain — di referensi pun disebut bonus.

**Biaya**: tiruan CPU membalik framebuffer 1080x1920 = 11,5 ms
(terukur). Render `UNVERIFIED`; secara struktur pilihan 2 ≈ 2x
biaya adegan per frame, pilihan 3 bisa 10–100x.

---

## Biaya: apa yang terukur dan apa yang tidak

Mesin ini **aarch64 tanpa GPU** dan RAEA tidak punya build Linux
ARM64 (`tools/setup-raea.sh`).

- **Biaya render: `UNVERIFIED` untuk semua teknik.** Tidak ada angka
  yang dikarang.
- **Biaya bangun sekali-mount: terukur** (Node 24, satu proses,
  aarch64). Bukan biaya render; gunanya menolak pendekatan yang
  jelas kalah.

Kesimpulan: semua murah kalau dihitung sekali saat mount, mahal
kalau dihitung per frame di CPU.

## Urutan alat

| Tahap | Alat | Keluaran |
|---|---|---|
| Bangun | `raea page adegan.tsx` | pratinjau saat menyimpan |
| Uji teknik mahal | `raea render adegan.tsx uji.png --at 0:04` | satu PNG |
| Render | `raea render adegan.tsx master.mp4` | klip |

Satu frame dulu untuk tiap teknik mahal (bayangan, fog, pantulan,
ray tracing) sebelum render penuh.

## Gerbang kualitas

1. Tiap teknik muncul sesudah teknik sebelumnya, dalam urutan di
   atas, pada frame yang tertulis.
2. Satu objek, satu kamera, satu arah cahaya utama (kecuali kamera
   pantulan).
3. Tiap teknik punya bukti pada satu pasang frame sebelum/sesudah;
   teknik tanpa bukti = gagal.
4. Tidak ada fotoreal palsu: bagian yang masih primitif disebut
   primitif.
5. Mesin tunggal: tanpa WebGL 2 mentah, tanpa GLSL string, tanpa
   pustaka gerak tambahan.
6. Biaya yang belum terukur ditulis `UNVERIFIED`.

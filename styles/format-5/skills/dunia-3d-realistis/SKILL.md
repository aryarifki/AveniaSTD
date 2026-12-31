---
name: dunia-3d-realistis
description: Skill gaya Format 5 dunia 3D realistis. Sembilan teknik membangun satu dunia 3D di RAEA murni (Three.js WebGPU + TSL), urutan membangun dari bentuk abu-abu ke hasil akhir, urutan alat, biaya yang terukur dan batasnya, gerbang kualitas per teknik, dan kalimat permintaan yang menyebut nama teknik. Cakupan satu gaya: Format 5 saja.
---
# Dunia 3D Realistis

**Cakupan: satu gaya, Format 5.** Skill ini tidak berlaku untuk
Format 1 `karakter`, Format 2 `poster-kinetik`, Format 3 (belum
bergaya), atau Format 4 `infografis-data`. Aturan mekanis lintas
format (angka gerak, rig kamera, kontrak storyboard, SFX, alignment
VO) tetap di `skills/_bersama/`. Yang ditulis di sini hanya yang
khas gaya ini.

Sumber: bedah `styles/format-5/README.md` (video referensi 720x1280,
30 fps, 3092 frame, 103,07 dtk). Sistemnya diambil, isinya tidak.
Mesin: **RAEA murni**. Modul `three/webgpu` dan `three/tsl` adalah
bagian dari Three.js yang dipakai RAEA — bukan mesin kedua.

Beda mesin dengan referensi: referensi memakai **WebGL 2 + GLSL**.
RAEA memakai **WebGPU + TSL**. Setiap teknik di bawah karena itu
punya terjemahan GLSL→TSL, dan teknik yang tidak punya padanan
bawaan dinyatakan apa adanya beserta penggantinya.

---

## 1. Doktrin gaya

Satu dunia, satu kamera, satu arah cahaya. Tiap teknik **menambah
lapisan pada dunia yang sama**, tidak mengganti dunia, tidak
memotong ke adegan lain. Kemajuan terlihat karena dunia bertambah
realistis, bukan karena gambar berganti.

Urutan wajib, tidak boleh dibalik:

```
bentuk abu-abu → bayangan → motif → detail permukaan → kotor → isi sekitar
→ kedalaman udara → warna → pantulan
```

Alasan: warna dan pantulan di akhir karena itulah yang menyembunyikan
kerja sebelumnya. Kalau warna dipasang lebih dulu, penonton tidak
bisa membedakan teknik yang sedang dibuktikan.

## 2. Urutan membangun dunia (per episode)

1. **Tentukan satu objek utama** yang bisa dilihat dari satu sudut
   kamera selama seluruh video (rumah, gerobak, menara, dermaga).
2. **Blok abu-abu**: semua bagian dari primitif (`boxGeometry`,
   `cylinderGeometry`, `planeGeometry`) tanpa tekstur, material
   `color="#9a9a9a"`, `roughness 1`, tanpa bayangan. Ini keadaan
   "0 teknik" dan wajib tampil minimal 3 detik.
3. **Geometri nyata**: ganti blok dengan bentuk hasil kode
   (`extrudeGeometry`, `latheGeometry`, `instancedMesh`,
   `BufferGeometry` dari `Float32Array`).
4. **Cahaya**: satu `directionalLight` dengan `castShadow`, satu
   `hemisphereLight` pengisi. Tanpa cahaya kedua yang berlawanan.
5. **Permukaan**: motif prosedural → normal → kotor.
6. **Sekitar**: instancing rumput/ranting/batu, lalu `fogExp2`.
7. **Warna**: `grade()` di `effect` seluruh gambar (bukan di tiap
   material), supaya teks dan HUD tidak ikut berubah.
8. **Pantulan**: terakhir, karena paling mahal.
9. **HUD** di lapisan page (`<div>`), tidak pernah di dalam 3D.

## 3. Urutan alat

| Tahap | Alat | Keluaran |
|---|---|---|
| Rancang | `skills/_bersama/storyboard-adegan` → `00_plan/scene-spec.json` | beat, frame, teknik per beat |
| Audit | `python3 tools/preflight.py 00_plan/scene-spec.json` | LULUS / GAGAL |
| Lihat cepat | `raea page adegan.tsx` | jendela pratinjau |
| Satu frame | `raea render adegan.tsx uji.png --at 0:04` | PNG untuk periksa satu teknik |
| Render | `raea render adegan.tsx master.mp4 --all` | klip |
| QC angka | `python3 tools/qc-angka.py master.mp4 00_plan/brief.json --out-dir 04_qc/keyframes` | gerbang angka |
| Vonis | mata Adryan | lulus / tidak |

Aturan: **satu frame dulu untuk setiap teknik yang mahal** sebelum
render penuh. Teknik mahal di gaya ini: bayangan, fog, pantulan,
ray tracing.

---

## 4. Sembilan teknik

Tiap teknik ditulis dengan urutan sama: **kalimat permintaan** (yang
diucapkan ke agent, menyebut nama teknik), **implementasi RAEA**,
**terjemahan GLSL→TSL** bila perlu, **biaya**, **gerbang kualitas**,
**batas**.

Tanda bukti: `confirmed` = terlihat di kode sumber RAEA/Three.js
yang dibaca; `likely` = mengikuti API Three.js tetapi belum diuji di
mesin ini; `UNVERIFIED` = belum terukur sama sekali.

### Biaya: apa yang terukur dan apa yang tidak

Mesin ini **aarch64 tanpa GPU**, dan RAEA tidak punya build Linux
ARM64 (`tools/setup-raea.sh`, catatan VM). Jadi:

- **Biaya render GPU: `UNVERIFIED`** untuk semua teknik di bawah.
  Tidak ada satu angka pun yang boleh dikarang.
- **Biaya bangun di CPU: terukur** (Node 24, satu proses, aarch64)
  dan dicatat sebagai *biaya bangun*, bukan biaya render. Angka ini
  hanya berguna untuk menolak pendekatan yang jelas kalah, misalnya
  membangun 50 ribu matriks per frame.

Angka bangun yang dipakai di bawah (diukur 31 Des 2026):

| Ukuran | Hasil |
|---|---|
| 50.000 matriks instancing dibangun | 30,6 ms |
| 8.000 genteng (~768.000 vertex) disusun | 0,2 ms |
| noise nilai 512x512 | 80,4 ms |
| voronoi 256x256, 32 sel | 24,3 ms |
| normal map dari height 512x512 (sobel) | 19,1 ms |
| LUT 33³ dibangun | 3,2 ms |
| depth raster 20.000 tri ke 1024² (tiruan CPU) | 25,9 ms |
| campuran weathering 100.000 vertex | 9,5 ms |
| fog + grade seluruh frame 1080x1920 (tiruan CPU) | 19,8 ms |

Kesimpulan yang boleh diambil: semuanya **murah kalau dihitung
sekali saat mulai** dan **mahal kalau dihitung per frame di CPU**.
Karena itu semua tekstur dan instancing dibangun sekali, lalu hanya
nilai seragam (`uniform`) yang berubah per frame.

---

### 4.1 Procedural geometry

**Kalimat permintaan**: "Bangun genteng atap sebagai procedural
geometry: satu genteng dibuat dari kode, lalu disusun jadi atap
dengan lengkung dan tumpang tindih yang benar. Jangan pakai model
GLB, jangan pakai aset."

**Implementasi RAEA**: `BufferGeometry` yang diisi sendiri, atau
`extrudeGeometry` dari `THREE.Shape`, dipasang di `<mesh>`; susunan
lewat `<instancedMesh>`. Semua bagian rumah = satu grup
`<group>`, jadi satu transformasi menggerakkan seluruhnya.

```tsx
const shape = new THREE.Shape()
  .moveTo(-0.18, 0).lineTo(0.18, 0).lineTo(0.14, 0.05).lineTo(-0.14, 0.05);
const genteng = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false });
<instancedMesh args={[genteng, mat, 8000]} count={8000} castShadow receiveShadow>
  {/* matriks diisi sekali di awal, bukan tiap frame */}
</instancedMesh>
```

**GLSL→TSL**: tidak perlu — ini geometri, bukan shader. Yang di
referensi ditulis sebagai loop GLSL pembentuk vertex, di RAEA cukup
aritmetika TypeScript saat mount.

**Biaya**: bangun 8.000 genteng 0,2 ms (terukur). Render
`UNVERIFIED`. Yang mahal bukan penyusunan, tetapi jumlah vertex saat
digambar: 768.000 vertex untuk 8.000 genteng.

**Gerbang kualitas**:
- Jarak antar genteng tidak boleh seragam sempurna: ada
  ketidakteraturan ±2% posisi dan ±2° rotasi, kalau tidak atap
  terlihat dicetak.
- Baris genteng bawah menutup celah baris atas (tumpang tindih
  >= 15% panjang genteng).
- Tidak ada genteng yang menembus dinding (periksa satu frame
  sudut rendah).

**Batas**: bentuk organik licin (dedaunan, kain melengkung) tidak
layak dibuat satu per satu lewat kode; pakai bentuk kasar + normal
map, atau nyatakan sebagai batas dan ganti subjeknya.

---

### 4.2 Shadow mapping

**Kalimat permintaan**: "Nyalakan shadow mapping dari satu arah
matahari: bagian yang tidak kelihatan dari arah matahari otomatis
gelap, dengan bayangan lembut. Satu directional light saja, jangan
tambah cahaya kedua dari arah lain."

**Implementasi RAEA** (`confirmed` — tag = kelas Three.js, properti
dengan tanda hubung seperti `shadow-mapSize` didukung di
`sdk/scene.ts`):

```tsx
<directionalLight position={[6, 8, 4]} intensity={3} castShadow
  shadow-mapSize={[2048, 2048]} shadow-camera-left={-12} shadow-camera-right={12}
  shadow-camera-top={12} shadow-camera-bottom={-12} shadow-bias={-0.0005} />
<mesh castShadow receiveShadow>…</mesh>
```

**GLSL→TSL**: referensi menulis depth pass sendiri di GLSL. Di RAEA
tidak perlu: WebGPU menangani shadow map, dan TSL hanya dipakai kalau
ingin mengubah cara membacanya (`material.shadowNode`).

**Biaya**: render `UNVERIFIED`. Yang terukur hanya tiruan CPU dari
depth pass 20.000 tri ke 1024²: 25,9 ms — **bukan angka GPU**, hanya
batas atas kasar untuk "berapa pekerjaan yang ada".

**Gerbang kualitas**:
- Satu arah cahaya saja. Bayangan dari dua arah berbeda = GAGAL.
- Bayangan punya ujung yang lebih tipis dari pangkal (contact
  shadow lebih gelap).
- Tidak ada *shadow acne* (garis-garis gelap di permukaan datar) dan
  tidak ada *peter-panning* (bayangan lepas dari benda).
- Saat teknik ini dinyalakan, frame sebelum dan sesudah harus
  berbeda **hanya** di daerah bayangan; silakan ukur diff bingkai
  terbatas di sana.

**Batas**: bayangan lembut berkualitas film butuh resolusi peta
tinggi dan tetap derau. Jangan janjikan bayangan sinematik dari satu
`directionalLight` tanpa pengaturan bias dan ukuran peta.

---

### 4.3 Procedural texture

**Kalimat permintaan**: "Bikin procedural texture untuk batu dan
kayu: motifnya hasil hitungan, bukan foto tempelan. Pola batu
berbintik dan berlapis, kayu punya serat memanjang. Tidak boleh
satu berkas gambar pun."

**Implementasi RAEA**: tekstur dibuat dari `DataTexture` yang diisi
`Float32Array`/`Uint8Array` hasil hitungan (noise, voronoi,
fungsi gelombang), lalu `map` pada `meshStandardMaterial`. Untuk
pola yang harus bergerak, pakai TSL di `colorNode` dan biarkan
GPU menghitung per pixel.

```ts
const N = 512, data = new Uint8Array(N * N * 4);
// isi: noise + voronoi + garis serat
const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
tex.colorSpace = THREE.SRGBColorSpace;
tex.needsUpdate = true;
```

**GLSL→TSL**: GLSL `texture2D(tex, uv)` → TSL `texture(tex, uv)`;
GLSL `fract`, `mix`, `smoothstep` → TSL `fract`, `mix`,
`smoothstep` (nama sama, dari `three/tsl`). Noise buatan sendiri:
fungsi yang sama, tapi ditulis sebagai node, bukan string shader.

**Biaya**: 512x512 noise nilai 80,4 ms, voronoi 256x256 24,3 ms
(terukur, sekali bangun). Render `UNVERIFIED`. Jangan membangun
tekstur per frame.

**Gerbang kualitas**:
- Tekstur **tidak berulang terlihat** pada bidang seluas rumah:
  pakai dua skala berbeda + offset, atau `RepeatWrapping` dengan
  rasio bukan bilangan bulat.
- Motif punya arah yang masuk akal: serat kayu memanjang searah
  papan, batu berlapis mendatar.
- Tidak ada satu berkas gambar luar di `map`/`normalMap` untuk
  teknik ini. Bila ada, itu bukan procedural texture.
- Kontras tidak melebihi 3 kali antar area pada satu material.

**Batas**: tekstur prosedural untuk wajah, kain, atau tulisan pada
benda tidak layak; itu butuh aset berlisensi. Nyatakan batasnya dan
pakai aset yang tercatat di manifest.

---

### 4.4 Normal mapping

**Kalimat permintaan**: "Pasang normal mapping supaya bentuknya
tidak berubah tapi pantulan cahayanya kelihatan berkerut. Siluet
harus tetap sama persis dengan frame sebelumnya; yang berubah hanya
kilau di permukaan."

**Implementasi RAEA**: `meshStandardMaterial` punya `normalNode`
(TSL) — hitung normal dari ketinggian prosedural, tanpa berkas
gambar. Alternatif: `DataTexture` normal hasil sobel dari peta
tinggi.

```ts
import { normalMap, texture, vec2 } from "three/tsl";
mat.normalNode = normalMap(tex, vec2(2, 2)); // tex = peta normal RGB
```

**GLSL→TSL**: GLSL `normalize(cross(dFdx(pos), dFdy(pos)))` untuk
normal geometri → TSL `normalGeometry` / `positionGeometry` lewat
`cross`+`normalize`; GLSL `UnpackNormal` → TSL `normalMap(node,
scaleNode)`. `perturbNormal2Arb` tidak ada padanannya; ganti dengan
`normalMap` bawaan.

**Biaya**: membangun peta normal 512x512 dari height sobel 19,1 ms
(terukur). Render `UNVERIFIED`; ini teknik termurah dari sembilan
teknik karena hanya menambah satu sampel per pixel.

**Gerbang kualitas**:
- Siluet identik: diff bingkai antara sebelum/sesudah hanya boleh
  terjadi di dalam badan benda, bukan di tepinya. Uji dengan satu
  pasang frame.
- Kekasaran ikut disesuaikan: kalau normal map dipasang tanpa
  menaikkan `roughness`, permukaan akan terlihat seperti plastik
  mengkilap — ini kegagalan yang paling sering.
- Arah cahaya tidak berubah antar dua frame itu (kalau berubah, uji
  tidak sah).

**Batas**: normal mapping tidak menambah geometri. Jangan pakai untuk
membuat bentuk yang seharusnya terlihat dari siluet.

---

### 4.5 Weathering

**Kalimat permintaan**: "Tambahkan weathering: lumut naik dari
bagian bawah, noda air di dinding, genteng belang warnanya, biar
tidak kelihatan baru dicetak. Kotorannya harus mengikuti fisika:
naik dari bawah dan dari tempat air mengalir."

**Implementasi RAEA**: campuran bobot di TSL berdasarkan
`positionWorld.y` dan noise, ditulis ke `colorNode` material. Tidak
ada node "weathering" bawaan — ini rangkaian node sendiri.

```ts
import { mix, positionWorld, smoothstep, texture, vec3 } from "three/tsl";
const daki = smoothstep(0.6, 0.0, positionWorld.y.add(texture(noiseTex, uv).r.mul(0.4)));
mat.colorNode = mix(baseColor, lumutColor, daki);
```

**GLSL→TSL**: GLSL uniform + `mix()` → TSL `uniform()` (lewat
`values`) + `mix()`. GLSL `fbm` berulang → TSL fungsi rekursif yang
sama, tapi simpan oktafnya sebagai node konstan agar tidak
dihitung ulang tiap frame.

**Biaya**: campuran 100.000 vertex 9,5 ms (terukur, kalau dikerjakan
per vertex di CPU). Kalau ditulis sebagai node TSL, biayanya pindah
ke GPU dan `UNVERIFIED`. Jangan mengerjakannya per vertex di CPU
sebagai jalan utama.

**Gerbang kualitas**:
- Kotoran hanya di tempat yang masuk akal: bawah dinding, bawah
  talang, sela genteng. Kotoran di puncak atap = GAGAL.
- Tidak ada bidang kotor dengan kepadatan seragam (itu terlihat
  seperti filter, bukan kotor).
- Minimal 2 jenis kotoran berbeda (organik dan noda air) supaya
  tidak monoton.
- Warna lumut tidak hijau neon; turunkan saturasi sampai terlihat
  seperti lumut kering.

**Batas**: weathering yang "benar" butuh simulasi aliran air. Di
gaya ini cukup tiruan arah: bawah ke atas dan sisi teduh lebih
kotor. Jangan janjikan hasil setara simulasi.

---

### 4.6 Instancing

**Kalimat permintaan**: "Pakai instancing: bikin belasan bentuk
ranting dan rumput, lalu kopas jadi puluhan ribu di lereng dengan
rotasi dan skala acak. Satu bentuk dasar, ribuan salinan, tanpa
menambah draw call per salinan."

**Implementasi RAEA** (`confirmed` — `instancedMesh` dikenali dan
`instanceMatrix`/`instanceColor` ditangani di `sdk/scene.ts`):

```tsx
<instancedMesh args={[rantingGeo, mat, 50000]} count={50000}
  castShadow receiveShadow />
```

Isi matriks sekali di awal dengan `THREE.Matrix4` +
`setMatrixAt`, lalu `instanceMatrix.needsUpdate = true`. Untuk warna
per salinan: `setColorAt`.

**GLSL→TSL**: instancing adalah fitur renderer, bukan shader. Kalau
referensi memakai `gl_InstanceID` di vertex shader, di TSL padanannya
`instanceIndex`.

**Biaya**: 50.000 matriks dibangun 30,6 ms (terukur, sekali).
Render `UNVERIFIED`. Biaya render tumbuh dengan jumlah **instance ×
vertex per instance**; 50.000 ranting 12 vertex = 600.000 vertex,
sebanding dengan 8.000 genteng 768.000 vertex.

**Gerbang kualitas**:
- Sebaran tidak berpola: tidak ada baris/lajur yang terlihat,
  tidak ada lingkaran konsentris.
- Skala bervariasi minimal 0,7–1,4 kali; rotasi bervariasi penuh
  pada sumbu tegak.
- Tidak ada salinan yang mengambang di udara atau menembus bangunan.
- Kepadatan berkurang di tempat yang jauh dari kamera (atau
  ditutup fog) sehingga tidak ada tepi bidang yang terlihat.

**Batas**: instancing hanya untuk salinan bentuk yang sama. Variasi
bentuk banyak (dedaunan berbeda-beda) butuh beberapa mesh; tetap
lebih murah daripada satu mesh per daun, tapi bukan gratis.

---

### 4.7 Atmospheric fog

**Kalimat permintaan**: "Pasang atmospheric fog: makin jauh dari
kamera makin pudar, warnanya mendekati warna langit. Jangan kabut
merata — kedalaman harus terasa."

**Implementasi RAEA** (`confirmed` — `isFog`/`isFogExp2` dipasang
otomatis ke scene di `sdk/scene.ts`):

```tsx
<fogExp2 attach="fog" args={["#c9d3d6", 0.018]} />
```

`<fog>` linear (`near`/`far`) lebih mudah dikendalikan kalau butuh
jarak pudar yang pasti; `fogExp2` lebih terasa alami.

**GLSL→TSL**: GLSL `mix(color, fogColor, fogFactor)` di fragment
shader → TSL tidak perlu ditulis; `fogNode` material sudah memakai
fog scene. Kalau butuh kabut yang lebih tinggi di lembah, tulis
`material.fogNode` sendiri dengan `positionWorld.y`.

**Biaya**: tiruan CPU 1080x1920 = 19,8 ms **per frame** (terukur) —
kalau dikerjakan di CPU angka ini meledak untuk 360 frame
(≈ 7,1 dtk hanya untuk fog). Di GPU biayanya kecil, tetapi
`UNVERIFIED`.

**Gerbang kualitas**:
- Warna fog sama dengan warna langit/latar pada horizon (kalau
  beda, muncul garis batas).
- Objek di depan tetap kontras penuh; hanya latar yang pudar.
- Tidak ada fog yang "memutihkan" teks atau HUD (HUD ada di
  lapisan page, jadi aman — pastikan tidak ada `<effect>` global
  yang ikut memudarkan HUD kecuali memang diinginkan).

**Batas**: fog tidak menutupi kekurangan geometri latar. Kalau latar
belakang ternyata kosong, fog hanya membuatnya abu-abu kosong.

---

### 4.8 Color grading

**Kalimat permintaan**: "Poles warna paling akhir pakai color
grading: naikkan kontras sedikit, turunkan saturasi, hangatkan
bagian terang. Ini harus jadi lapisan terakhir di atas seluruh
gambar, bukan perubahan di tiap material."

**Implementasi RAEA** (`confirmed` — `grade()` dan `lut()` ada di
`sdk/shader.ts`, dipakai lewat `<effect>`):

```tsx
import { grade } from "raea";
<effect shader={({ rgb }) => grade(rgb, {
  exposure: 0.05, contrast: 0.12, saturation: -0.08,
  lift: [0.01, 0.008, 0.006], gain: [1.02, 1.0, 0.97], temperature: 0.06,
})} />
```

Untuk tampilan film: `.cube` berlisensi jelas lewat `lut(file)`.

**GLSL→TSL**: referensi memakai LUT `.png` + shader GLSL sendiri. Di
RAEA tidak perlu menulis shader: `grade()` sudah TSL, dan `lut()`
membaca `.cube` menjadi `texture3D`. **Jangan** membangun LUT 33³
sendiri kalau cukup `grade()`.

**Biaya**: LUT 33³ dibangun 3,2 ms; tiruan CPU seluruh frame
19,8 ms per frame (terukur) — angka CPU, bukan GPU. Render
`UNVERIFIED`. `grade()` bekerja per pixel; biayanya sebanding satu
`effect` penuh layar.

**Gerbang kualitas**:
- `effect` dipasang **sesudah** semua 3D dan **sebelum** tidak ada
  apa-apa lagi; teks dan HUD tidak boleh ikut berubah warna
  (kalau perlu, taruh HUD di atas `effect` atau pisahkan warnanya).
- Hitam tidak menjadi abu-abu: titik hitam tetap di bawah 0,02.
- Kulit/putih tidak menjadi hijau atau biru: periksa bagian netral.
- Grading tidak dipakai untuk menutupi kesalahan material. Kalau
  sebelum grading terlihat salah, sesudah grading tetap salah.

**Batas**: grading bukan pengganti pencahayaan. Menambah kontras
tidak menambah informasi yang tidak ada di render.

---

### 4.9 Planar reflection (bonus, paling mahal)

**Kalimat permintaan**: "Tambahkan planar reflection di kolam:
permukaan air memantulkan rumah, gambarnya dibalik terhadap bidang
air, memakai kamera dan modal yang sama. Kalau ini terlalu mahal,
katakan mahalnya dan tawarkan gantinya."

**Implementasi RAEA**: **tidak ada node "planar reflection" bawaan**
(`confirmed` — tidak ada di daftar ekspor SDK). Tiga pilihan, urut
dari murah ke mahal:

1. **Tiruan murah (disarankan untuk pilot)**: `meshStandardMaterial`
   dengan `metalness 1`, `roughness 0.15`, `envMap` dari
   `PMREMGenerator` atas render satu kali adegan. Terlihat
   memantul, tidak akurat secara geometri.
2. **Kamera kedua**: `<perspectiveCamera>` kedua di bawah bidang air
   dengan skala Y `-1`, render ke `WebGLRenderTarget`, pakai sebagai
   `map` permukaan air. Ini planar reflection sungguhan, satu pass
   tambahan penuh per frame.
3. **Ray tracing RAEA**: `rays: true` (atau `rays: 32`) di `film`.
   Ini jalur RAEA sendiri (Slang → WebGPU), bukan mesin kedua, dan
   memberi pantulan akurat. Jauh lebih mahal; **selalu uji satu
   frame dulu** dengan `--at`.

**GLSL→TSL**: GLSL `texture2DProj` + matriks refleksi → pilihan 2
memakai `camera` kedua, bukan shader; pilihan 1 memakai `envMap`
bawaan. Kalau tetap ingin shader: `reflect(viewDir, normal)` lalu
`sample()` dari `Picture` di `effect`.

**Biaya**: tiruan CPU membalik framebuffer 1080x1920 = 11,5 ms
(terukur). Render `UNVERIFIED`, tetapi secara struktur: pilihan 2
menambah **satu pass penuh per frame** (≈ 2 kali biaya adegan), dan
pilihan 3 menambah **puluhan sampel per pixel** (bisa 10–100 kali
lebih mahal). Nyatakan angka struktur ini di laporan episode, jangan
mengarang detik.

**Gerbang kualitas**:
- Pantulan benar-benar terbalik terhadap bidang air (bukan salinan
  tegak).
- Tepi pantulan tidak bergerigi; beri riak halus lewat normal map
  air.
- Pantulan lebih redup dari benda aslinya (air tidak seperti cermin
  sempurna).
- Tidak ada garis jahitan di tepi kolam.

**Batas**: kalau waktu render jadi tidak wajar, **cabut teknik ini**,
jangan cabut teknik lain. Di referensi pun ini disebut bonus, bukan
bagian dari delapan.

---

## 5. HUD dan tipografi gaya ini

- HUD ada di lapisan page (`<div>`), bukan di dalam 3D. Tidak ikut
  kamera, tidak ikut fog, tidak ikut grading.
- Indeks segmen di kiri atas (`x 75`, `y 204` di master 1080,
  ukuran 36 px), lime `#c6f367`.
- Judul satu baris, 96 px, putih dengan **satu frasa** lime; sub
  48 px `#cfd1d3`.
- Kartu "contoh perintah" di `x 332–927`, `y 1263–1499`: label lime
  kecil, teks perintah putih 30 px, kursor lime, footer alat 24 px
  `#a0a4a8`.
- Garis pemisah tipis `#2b2e33` setebal 1 px di antara baris rekap.
- **Dilarang**: watermark kanal referensi, label "beat 3/4", nomor
  internal, istilah produksi di frame.
- Font: `assets/fonts/jakarta-700.woff2` dan `jakarta-800.woff2`
  (SIL OFL 1.1). Font khas gaya belum diputuskan Adryan.

## 6. Gerbang kualitas seluruh gaya (sebelum vonis)

1. **Urutan tidak dilompati**: setiap teknik muncul di frame yang
   tertulis di scene spec, dan tidak ada teknik yang aktif sebelum
   gilirannya.
2. **Satu dunia**: jumlah adegan 3D = 1, jumlah kamera = 1 (kecuali
   kamera pantulan), jumlah arah cahaya utama = 1.
3. **Kemajuan terukur**: diff bingkai antara awal dan akhir beat
   teknik naik, bukan turun; beat tanpa perubahan = GAGAL.
4. **Bukan fotoreal palsu**: tidak ada klaim "realistis" untuk
   bagian yang jelas primitif. Kalau masih kotak, sebut kotak.
5. **Mesin tunggal**: tidak ada WebGL 2 mentah, tidak ada GLSL
   sebagai string, tidak ada GSAP/Remotion.
6. **Aset**: nol aset dari kanal referensi. Semua yang berlisensi
   tercatat di manifest.
7. **Angka jujur**: biaya render yang belum terukur ditulis
   `UNVERIFIED`, tidak diganti kira-kira.

## 7. Pohon keputusan penempatan skill

Tiga pertanyaan, dijawab berurutan; satu "ya" menahan skill di level
format.

1. Menyebut warna, font, HUD, atau jangkar khas Format 5? Ya → di
   sini. Contoh: `#121418`, `#c6f367`, kartu perintah, indeks
   segmen, urutan sembilan teknik.
2. Format lain rusak kalau aturan ini diterapkan padanya? Ya → di
   sini. Contoh: "satu dunia, satu kamera, tanpa cut" membunuh
   Format 2 dan Format 4 yang hidup dari pergantian komposisi.
3. Tetap masuk akal tanpa menyebut nama format? Tidak → di sini.

Masuk `skills/_bersama/` hanya bila ketiganya "tidak": itu berlaku
untuk aturan mekanis yang sudah ada di sana (angka gerak, rig
kamera, kontrak storyboard, SFX, alignment VO). Kalau nanti muncul
teknik 3D yang terbukti dipakai lebih dari satu format (misalnya
instancing untuk Format 4), teknik itu **boleh** naik ke
`skills/_bersama/` sebagai aturan mekanis — tetapi rupa khasnya
(palet, HUD, urutan) tetap di sini. Keputusan naik level diambil
Adryan, bukan oleh agent.

# Format 5 — Panduan Membuat Video Dunia 3D Realistis

**Cakupan berkas ini: satu hal saja — cara membangun video dunia 3D
realistis di RAEA murni.** Hasil bedah video referensi dipakai hanya
untuk satu pertanyaan: *teknik apa, dijalankan bagaimana, dan bukti
apa yang membuatnya berhasil.* Bentuk penyampaian referensi (narasi,
CTA, HUD, tata letak, palet UI, format daftar, irama beat, transisi)
**tidak diambil, tidak disalin, dan tidak dijadikan aturan.**

Sumber teknik: bedah video referensi 720x1280, 30 fps, 3092 frame,
103,07 dtk. Yang dipakai dari referensi hanya **daftar dan urutan
teknik**; sisanya bukti bahwa urutan itu bekerja.

Mesin: **RAEA murni**. Referensi dibuat dengan WebGL 2 / GLSL /
Three.js. RAEA memakai Three.js **WebGPU + TSL** (`three/webgpu`,
`three/tsl`), jadi setiap teknik dipetakan ulang, dan teknik yang tak
punya padanan bawaan dinyatakan apa adanya beserta gantinya.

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

## 1. Bentuk abu-abu (procedural geometry)

**Bentuk kerja**: semua bagian objek dari primitif
(`boxGeometry`, `cylinderGeometry`, `planeGeometry`), material
`color="#9a9a9a"`, `roughness 1`, tanpa tekstur, tanpa bayangan.
Lalu blok itu diganti bentuk hasil kode: `extrudeGeometry` dari
`THREE.Shape`, `latheGeometry`, atau `BufferGeometry` yang diisi
`Float32Array` sendiri. Untuk bagian berulang (genteng, papan,
bata) satu bentuk dasar disusun dengan `<instancedMesh>`.

**Bukti**: objek bisa dikenali sebagai objeknya walau belum ada
warna dan tekstur sama sekali.

**Gagal seperti apa**: kalau tanpa warna objek tidak terbaca, itu
masalah bentuk — warna tidak akan menutupinya.

**Batas**: bentuk organik licin (dedaunan, kain melengkung) tidak
layak dibuat satu per satu lewat kode. Pakai bentuk kasar + normal
map, atau ganti objeknya.

## 2. Bayangan (shadow mapping)

**Bentuk kerja**: satu `directionalLight` dengan `castShadow`, satu
`hemisphereLight` pengisi. Properti bertanda hubung didukung RAEA
(`sdk/scene.ts`), jadi pengaturan peta bayangan aman:

```tsx
<directionalLight position={[6, 8, 4]} intensity={3} castShadow
  shadow-mapSize={[2048, 2048]} shadow-camera-left={-12} shadow-camera-right={12}
  shadow-camera-top={12} shadow-camera-bottom={-12} shadow-bias={-0.0005} />
<mesh castShadow receiveShadow>…</mesh>
```

Referensi menulis depth pass sendiri di GLSL. Di RAEA tidak perlu:
WebGPU menangani peta bayangan; TSL hanya dipakai kalau ingin
mengubah cara membacanya (`material.shadowNode`).

**Bukti**: setelah teknik ini dinyalakan, frame sebelum dan sesudah
berbeda **hanya di daerah bayangan**.

**Gagal seperti apa**: *shadow acne* (garis gelap di permukaan
datar), *peter-panning* (bayangan lepas dari benda), atau bayangan
dari dua arah berbeda.

**Batas**: bayangan sinematik dari satu `directionalLight` butuh
resolusi peta tinggi, dan tetap berderau di ujung lembut. Jangan
janjikan lebih.

## 3. Motif (procedural texture)

**Bentuk kerja**: tekstur dihitung, bukan ditempel. `DataTexture`
dari `Uint8Array` hasil noise/voronoi/fungsi gelombang → `map` pada
`meshStandardMaterial`. Skala ganda + offset supaya tidak terlihat
berulang. Untuk pola yang harus tajam, tulis di `colorNode` (TSL)
dan biarkan GPU menghitung per pixel.

**Bukti**: ada motif di permukaan, dan tidak ada satu berkas gambar
luar pun di `map`/`normalMap`.

**Gagal seperti apa**: motif berulang terlihat (rasio `repeat`
bilangan bulat), arah motif salah (serat kayu melintang), kontras
lebih dari ~3x dalam satu material.

**Batas**: wajah, kain, tulisan pada benda tidak layak prosedural —
itu butuh aset berlisensi tercatat.

## 4. Normal (normal mapping)

**Bentuk kerja**: `normalMap()` pada `normalNode` material, dari
`DataTexture` normal hasil sobel atas peta tinggi; atau langsung
TSL. **Siluet tidak boleh berubah** — yang berubah hanya kilau.

```ts
import { normalMap, texture } from "three/tsl";
mat.normalNode = normalMap(normalTexture, …);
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

**Bentuk kerja**: campuran bobot di TSL dari posisi dunia dan noise,
ditulis ke `colorNode`. Tidak ada node "weathering" bawaan — ini
rangkaian node sendiri.

```ts
import { mix, positionWorld, smoothstep, texture } from "three/tsl";
const daki = smoothstep(0.6, 0.0, positionWorld.y.add(texture(noiseTex, uv).r.mul(0.4)));
mat.colorNode = mix(baseColor, lumutColor, daki);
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
`<instancedMesh args={[geo, mat, 50000]} count={50000} />`; isi
`setMatrixAt` sekali di awal lalu `instanceMatrix.needsUpdate`.
`instancedMesh` dikenali dan `instanceMatrix`/`instanceColor`
ditangani RAEA (`sdk/scene.ts`).

**Bukti**: kepadatan terisi tanpa menambah draw call per salinan;
sebaran tidak berpola.

**Gagal seperti apa**: baris atau lajur terlihat, lingkaran
konsentris, salinan mengambang/menembus bangunan, tepi bidang
kepadatan terlihat.

**Batas**: hanya untuk salinan bentuk yang sama. Variasi bentuk
banyak butuh beberapa mesh — tetap lebih murah, bukan gratis.
Biaya render tumbuh dengan *instance × vertex per instance*.

## 7. Kedalaman udara (atmospheric fog)

**Bentuk kerja**: `<fogExp2 attach="fog" args={[warna, 0.018]} />`
(dipasang otomatis ke scene, `sdk/scene.ts`). `<fog>` linear kalau
butuh jarak pudar pasti.

**Bukti**: latar pudar, objek depan tetap kontras penuh, dan warna
kabut sama dengan warna langit di horizon.

**Gagal seperti apa**: warna kabut beda dari horizon → muncul garis
batas; kabut merata tanpa kedalaman; objek depan ikut pucat.

**Batas**: fog tidak menutupi latar yang kosong — hanya membuatnya
abu-abu kosong.

## 8. Warna (color grading)

**Bentuk kerja**: lapisan terakhir di atas seluruh gambar, lewat
`<effect>`, bukan perubahan tiap material. `grade()` dan `lut()`
sudah ada di `sdk/shader.ts` (TSL), jadi tidak perlu menulis shader.

```tsx
import { grade } from "raea";
<effect shader={({ rgb }) => grade(rgb, {
  exposure: 0.05, contrast: 0.12, saturation: -0.08,
  lift: [0.01, 0.008, 0.006], gain: [1.02, 1.0, 0.97], temperature: 0.06,
})} />
```

**Bukti**: hitam tetap di bawah 0,02 (tidak jadi abu-abu), bagian
netral tidak bergeser hijau/biru, dan grading dipasang sesudah semua
3D selesai.

**Gagal seperti apa**: grading dipakai untuk menutupi material yang
salah. Kalau sebelum grading terlihat salah, sesudahnya tetap salah.

**Batas**: grading bukan pencahayaan. Menambah kontras tidak
menambah informasi yang tidak ada di render.

## 9. Pantulan (planar reflection) — paling mahal, opsional

RAEA **tidak punya node planar reflection bawaan**. Tiga pilihan,
urut murah → mahal:

1. **Tiruan**: `meshStandardMaterial` `metalness 1`, `roughness 0.15`,
   `envMap` dari `PMREMGenerator`. Terlihat memantul, tidak akurat
   secara geometri.
2. **Kamera kedua**: kamera di bawah bidang air skala Y `-1`, render
   ke `WebGLRenderTarget`, pakai sebagai `map` permukaan air. Pantulan
   sungguhan, **satu pass penuh tambahan per frame**.
3. **Ray tracing RAEA**: `rays: true` (atau `rays: 32`) di `film`.
   Jalur RAEA sendiri (Slang → WebGPU), pantulan akurat, puluhan
   sampel per pixel. **Selalu uji satu frame dulu** dengan
   `raea render adegan.tsx uji.png --at 0:04`.

**Bukti**: pantulan terbalik terhadap bidang air, lebih redup dari
benda aslinya, tepi tidak bergerigi, tidak ada garis jahitan.

**Batas**: kalau waktu render jadi tidak wajar, **cabut teknik ini**
dulu, bukan teknik lain — di referensi pun ini disebut bonus, bukan
bagian dari delapan.

## Biaya: apa yang terukur dan apa yang tidak

Mesin ini **aarch64 tanpa GPU**, dan RAEA tidak punya build Linux
ARM64 (`tools/setup-raea.sh`). Jadi:

- **Biaya render: `UNVERIFIED` untuk semua teknik.** Tidak ada satu
  angka pun yang dikarang.
- **Biaya bangun sekali-mount: terukur** (Node 24, satu proses,
  aarch64). Ini bukan biaya render; gunanya hanya menolak pendekatan
  yang jelas kalah, misalnya menghitung ulang per frame di CPU.

| Pekerjaan | Terukur |
|---|---|
| 8.000 genteng (~768.000 vertex) disusun | 0,2 ms |
| 50.000 matriks instancing dibangun | 30,6 ms |
| noise nilai 512x512 | 80,4 ms |
| voronoi 256x256, 32 sel | 24,3 ms |
| peta normal 512x512 dari tinggi (sobel) | 19,1 ms |
| LUT 33³ dibangun | 3,2 ms |
| campuran weathering 100.000 vertex | 9,5 ms |
| depth raster 20.000 tri ke 1024² (tiruan CPU) | 25,9 ms |
| fog + grade seluruh frame 1080x1920 (tiruan CPU) | 19,8 ms **per frame** |

Kesimpulan yang boleh diambil: semua murah **kalau dihitung sekali
saat mount**, dan mahal **kalau dihitung per frame di CPU**. Fog +
grading 19,8 ms/frame × 360 frame ≈ 7,1 dtk hanya untuk itu — jadi
keduanya wajib di GPU, bukan di loop TS.

## Urutan alat

| Tahap | Alat | Keluaran |
|---|---|---|
| Bangun | `raea page adegan.tsx` | pratinjau saat menyimpan |
| Uji teknik mahal | `raea render adegan.tsx uji.png --at 0:04` | satu PNG |
| Render | `raea render adegan.tsx master.mp4` | klip |

Aturan: satu frame dulu untuk setiap teknik mahal (bayangan, fog,
pantulan, ray tracing) sebelum render penuh.

## Gerbang kualitas sebelum dinyatakan berhasil

1. Setiap teknik muncul **sesudah** teknik sebelumnya, dalam urutan
   di atas, pada frame yang tertulis.
2. Satu objek, satu kamera, satu arah cahaya utama (kecuali kamera
   pantulan).
3. Tiap teknik punya bukti yang bisa dilihat pada satu pasang frame
   sebelum/sesudahnya; teknik tanpa bukti = gagal.
4. Tidak ada fotoreal palsu: bagian yang masih primitif disebut
   primitif, bukan "realistis".
5. Mesin tunggal: tanpa WebGL 2 mentah, tanpa GLSL sebagai string,
   tanpa pustaka gerak tambahan.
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

Belum dirender: menunggu skill ini ter-push dan jadwal dari Adryan.
Biaya render `UNVERIFIED`. Risiko terbesar: bayangan + fog +
pantulan sekaligus di WebGPU tanpa GPU nyata.

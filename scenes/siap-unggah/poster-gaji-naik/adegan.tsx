import { film, mix, useFrame } from "raea";
// Font sama dengan Format 2 Wealthnest (keputusan Adryan 31 Des
// 2026): Anton display, Playfair Display italic aksen, Plus
// Jakarta Sans badan. Ketiganya SIL OFL 1.1, tercatat di
// assets/fonts/README.md. Tampilan tetap poster-kinetik lega.
import anton from "../../../assets/fonts/anton.woff2";
import playfair from "../../../assets/fonts/playfair-700i.woff2";
import jakarta700 from "../../../assets/fonts/jakarta-700.woff2";
import jakarta800 from "../../../assets/fonts/jakarta-800.woff2";

// Siap-unggah poster-kinetik jaritangan: "Gaji Naik, Gaya Ikut Naik"
// versi diperdalam (durasi menyesuaikan isi, keputusan Adryan
// 31 Des 2026): 138 kata, hook + contoh ilustrasi Rp1 juta +
// tiga bocor berangka konsisten (300+350+350) + kunci 500 +
// sisa 500 + simpulan + CTA KUNCI, 13 beat.
// Rujukan teknis scenes/siap-unggah/poster-gaji-naik versi pendek
// dan gaya resmi channels/jaritangan/styles/poster-kinetik:
// putih tulang/hitam/satu oranye, lingkaran oranye jangkar
// berpindah arcs dengan anticipation, barcode, label vertikal,
// penutup blueprint. Timing dari alignment whisper.cpp VO Orus
// sebenarnya: batas beat awal kalimat dipetakan piecewise dari
// waktu nyata ke kisi templat 5 detik per beat (bukan bagi rata
// durasi master). Kata kunci besar digerbang opacity pada waktu
// nyata kata itu diucap (toleransi maks 3 frame). Tanpa caption
// karaoke; teks layar hanya frasa pengantar + kata kunci + label
// contoh ilustrasi pada beat berangka.
const BONE = "#f7f3ea";
const INK = "#141414";
const ORANGE = "#ff5a00";
const DUR = 1699 / 30;
// Awal kalimat nyata (alignment) dan kisi templat padanannya.
const REAL = [0.0, 4.08, 9.88, 14.02, 18.76, 22.36, 27.62, 31.76, 35.7, 40.68, 44.84, 48.7, 52.52, 56.633];
const TPL = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65];
// Waktu nyata kata kunci diucap per beat.
const KW = [2.58, 8.0, 11.54, 16.74, 18.96, 26.23, 27.74, 34.04, 38.27, 41.03, 45.0, 49.41, 52.78];
// Waktu nyata kata jangkar sub-teks diucap per beat.
const SUBT = [1.33, 8.16, 12.35, 15.17, 20.31, 24.59, 30.36, 33.15, 38.65, 42.12, 46.51, 48.85, 52.65];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const easeInOut = (v: number) => {
  const c = clamp01(v);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
const easeOutBack = (v: number) => {
  const c = clamp01(v);
  const k = 1.70158;
  return 1 + (k + 1) * Math.pow(c - 1, 3) + k * Math.pow(c - 1, 2);
};
function toTpl(t: number) {
  for (let i = 0; i < REAL.length - 1; i++) {
    if (t <= REAL[i + 1]) {
      const p = (t - REAL[i]) / (REAL[i + 1] - REAL[i]);
      return TPL[i] + p * (TPL[i + 1] - TPL[i]);
    }
  }
  return 65;
}

const STARTS = TPL.slice(0, 13);
const CIRCLE = [
  { cx: 720, cy: 600, r: 290 }, { cx: 540, cy: 540, r: 235 },
  { cx: 745, cy: 520, r: 205 }, { cx: 540, cy: 590, r: 255 },
  { cx: 720, cy: 560, r: 240 }, { cx: 540, cy: 530, r: 230 },
  { cx: 745, cy: 545, r: 215 }, { cx: 540, cy: 560, r: 245 },
  { cx: 720, cy: 540, r: 230 }, { cx: 540, cy: 550, r: 240 },
  { cx: 720, cy: 535, r: 225 }, { cx: 790, cy: 470, r: 145 },
  { cx: 720, cy: 520, r: 190 },
];
function circleAt(t: number) {
  let i = 0;
  for (let j = 0; j < STARTS.length; j++) if (t >= STARTS[j]) i = j;
  const cur = CIRCLE[i];
  let cx = cur.cx, cy = cur.cy, r = cur.r, factor = 1;
  if (i > 0 && t < STARTS[i] + 0.9) {
    const p = easeInOut((t - STARTS[i]) / 0.9);
    const prev = CIRCLE[i - 1];
    cx = mix(prev.cx, cur.cx, p);
    cy = mix(prev.cy, cur.cy, p) - Math.sin(p * Math.PI) * 90;
    r = mix(prev.r, cur.r, p);
    factor = 0.91 + 0.09 * p;
  }
  for (const b of STARTS.slice(1)) {
    if (t >= b - 0.3 && t < b) factor = 1 - 0.09 * easeOut((t - (b - 0.3)) / 0.3);
  }
  if (t < 0.8) factor *= Math.max(0, easeOutBack(t / 0.8));
  return { cx, cy, r: r * factor };
}

function Scene() {
  const f = useFrame();
  const t = () => f() / 30;
  const tt = () => toTpl(t());
  const circ = () => circleAt(tt());

  const beatOp = (i: number) => {
    const start = STARTS[i], end = start + 5;
    const masuk = 1; // morph: beat lahir dari keadaan akhir beat lama
    const keluar = 1; // keluar ditangani jurus serah-terima grup
    return masuk * keluar;
  };
  const wordOp = (start: number, i: number) =>
    easeOut(seg(tt(), start + i * 0.13, start + i * 0.13 + 0.4));
  const wordTf = (start: number, i: number) => {
    const k = easeOutBack(seg(tt(), start + i * 0.13, start + i * 0.13 + 0.5));
    const c = clamp01(k);
    const mode = i % 5;
    if (mode === 1) return `translateX(${(1 - c) * -90}px)`;
    if (mode === 2) return `translateY(${(1 - c) * -46}px) scale(${0.7 + 0.3 * k})`;
    if (mode === 3) return `translateX(${(1 - c) * 90}px)`;
    if (mode === 4) return `rotate(${(1 - c) * -6}deg) translateY(${(1 - c) * 34}px)`;
    return `translateY(${(1 - c) * 40}px) scale(${0.55 + 0.45 * k})`;
  };
  const kwOp = (i: number) => easeOut(seg(t(), KW[i], KW[i] + 0.3));
  const kwScale = (i: number) => 0.82 + 0.18 * easeOutBack(seg(t(), KW[i], KW[i] + 0.6));
  const kwY = (i: number) => mix(44, 0, easeOut(seg(t(), KW[i], KW[i] + 0.6)));
  const enterOp = (start: number) => easeOut(seg(tt(), start, start + 0.5));
  const enterY = (start: number) => mix(56, 0, easeOut(seg(tt(), start, start + 0.6)));
  // Mode masuk elemen dirotasi: naik, kiri, kanan, jatuh, putar, zoom.
  const MODE_MASUK = ["naik","kiri","kanan","jatuh","putar","zoom","diagKi","diagKa"] as const;
  const enterTf = (start: number) => {
    const idx = Math.abs(Math.round(start * 10)) % MODE_MASUK.length;
    const mode = MODE_MASUK[idx];
    const m = easeOutBack(seg(tt(), start, start + 0.62));
    const c = clamp01(m);
    if (mode === "kiri") return `translateX(${(1 - c) * -150}px)`;
    if (mode === "kanan") return `translateX(${(1 - c) * 150}px)`;
    if (mode === "jatuh") return `translateY(${(1 - c) * -140}px)`;
    if (mode === "putar") return `rotate(${(1 - c) * -9}deg) scale(${0.62 + 0.38 * m})`;
    if (mode === "zoom") return `scale(${1.4 - 0.4 * m})`;
    if (mode === "diagKi") return `translate(${(1 - c) * -120}px, ${(1 - c) * 80}px)`;
    if (mode === "diagKa") return `translate(${(1 - c) * 120}px, ${(1 - c) * 80}px)`;
    return `translateY(${(1 - c) * 90}px)`;
  };
  const subOp = (i: number) => easeOut(seg(t(), SUBT[i], SUBT[i] + 0.4));

  const POSX = [110, 260, 110, 300, 110, 240, 300, 110, 260, 110, 300, 110, 240];
  // Gerakan kamera per beat (prinsip-gerakan-kamera): satu gerakan
  // bermotif per beat, easing, parallax lapisan latar lebih lambat.
  const CAM = ["dolly-in","truck-kanan","tilt-naik","pan-kiri","dolly-out","orbit-2d","truck-kiri","dolly-in","pan-kanan","tilt-turun","orbit-2d","dolly-in","dolly-out"] as const;
  const camera = () => {
    const bi = Math.min(12, Math.floor(tt() / 5));
    const p = easeInOut(seg(tt(), bi * 5, bi * 5 + 5));
    const m = CAM[bi];
    let x = 0, y = 0, sc = 1.04, rot = 0;
    if (m === "dolly-in") sc = mix(1.02, 1.09, p);
    else if (m === "dolly-out") sc = mix(1.09, 1.03, p);
    else if (m === "truck-kanan") x = mix(24, -24, p);
    else if (m === "truck-kiri") x = mix(-24, 24, p);
    else if (m === "pan-kiri") { x = mix(18, -18, p); rot = mix(0.4, -0.4, p); }
    else if (m === "pan-kanan") { x = mix(-18, 18, p); rot = mix(-0.4, 0.4, p); }
    else if (m === "tilt-naik") y = mix(28, -28, p);
    else if (m === "tilt-turun") y = mix(-28, 28, p);
    else if (m === "orbit-2d") { x = Math.sin(p * Math.PI * 2) * 24; y = Math.cos(p * Math.PI * 2) * 16 - 16; rot = Math.sin(p * Math.PI * 2) * 0.9; sc = 1.06; }
    return `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${sc})`;
  };
  const intro = (words: string[], start: number, top: number) => (
    <div style={{ position: "absolute", left: POSX[Math.round(start / 5)] ?? 110, top: top - (Math.round(start / 5) % 3) * 36, fontSize: 50 + (Math.round(start / 5) % 3) * 7, fontWeight: 600, color: INK, letterSpacing: 0.5, whiteSpace: "nowrap" }}>
      {words.map((w, i) => (
        <span style={{ opacity: wordOp(start, i), display: "inline-block", transform: wordTf(start, i), marginRight: 16 }}>{w}</span>
      ))}
    </div>
  );
  const sub = (text: string, i: number, top: number) => (
    <div style={{ position: "absolute", left: POSX[i] ?? 110, top, fontSize: 54, fontWeight: 600, color: INK, opacity: subOp(i), transform: `translateY(${mix(30, 0, subOp(i))}px)`, whiteSpace: "nowrap" }}>{text}</div>
  );
  const keyword = (word: string, i: number, top: number, size: number, color = INK, italic = false) => {
    const wipe = easeInOut(seg(t(), KW[i] - 0.22, KW[i] + 0.08));
    const arah = i % 4;
    const k = easeOutBack(seg(t(), KW[i], KW[i] + 0.6));
    const c = clamp01(k);
    const tf = arah === 1 ? `translateX(${(1 - c) * -170}px) scale(${kwScale(i)})`
      : arah === 2 ? `translateY(${(1 - c) * -90}px) scale(${kwScale(i)}) rotate(${(1 - c) * 3}deg)`
      : arah === 3 ? `translateX(${(1 - c) * 170}px) scale(${kwScale(i)})`
      : `translateY(${kwY(i)}px) scale(${kwScale(i)})`;
    return (
      <div style={{ position: "absolute", left: (POSX[i] ?? 110) + 8, top: top - (i % 3) * 28, whiteSpace: "nowrap", transform: `rotate(${i % 2 ? -1.4 : 1.1}deg)` }}>
        {i % 3 === 0 && (
          <div style={{
            position: "absolute", left: -16, top: size * 0.08, height: size * 0.86,
            width: word.length * size * 0.54 + 36, background: ORANGE, borderRadius: 12,
            transform: `scaleX(${wipe}) rotate(-1.2deg)`, transformOrigin: "0 50%",
            opacity: 0.92,
          }} />
        )}
        <div style={{
          position: "relative", fontSize: size * (1 + (i % 3) * 0.09), fontWeight: italic ? 700 : 400, lineHeight: 1.02,
          color: i % 3 === 0 && color === INK ? BONE : color, opacity: kwOp(i), letterSpacing: -1,
          fontStyle: italic ? "italic" : "normal",
          fontFamily: italic ? "Playfair Display" : "Anton",
          transform: tf, transformOrigin: "left center",
        }}>{word}</div>
      </div>
    );
  };
  // Morph elemen-ke-elemen (koreografi referensi @saungmedia):
  // beat lama bergerak/berputar/berubah skala menuju wujud beat
  // baru, beat baru lahir dari keadaan itu. Bukan pudar grup.
  const MORPH = [
    [260,-320,14,0.62],[-300,-260,-16,0.58],[320,-180,20,0.66],[-260,-340,-12,0.6],
    [300,-240,16,0.64],[-320,-200,-18,0.57],[280,-320,12,0.63],[-280,-260,-14,0.6],
    [320,-220,18,0.65],[-300,-300,-16,0.58],[260,-260,14,0.62],[-240,-340,-12,0.6],[0,0,0,1],
  ] as const;
  const grup = (i: number, anak: any) => {
    const start = STARTS[i], end = start + 5;
    const [mx, my, mr, ms] = MORPH[i];
    const keluar = i === 12 ? 0 : easeInOut(seg(tt(), end - 0.95, end));
    const masukP = i === 0 ? 1 : easeInOut(seg(tt(), start, start + 0.95));
    const [px, py, pr, ps] = i === 0 ? [0,0,0,1] : MORPH[i-1];
    const x = mix(-px * 0.55, 0, masukP) + mx * keluar;
    const y = mix(-py * 0.55, 0, masukP) + my * keluar;
    const rot = mix(-pr * 0.7, 0, masukP) + mr * keluar;
    const f = mix(0.62, 1, masukP) * mix(1, ms, keluar);
    const op = i === 12 ? 1 : 1 - easeOut(seg(tt(), end - 0.18, end));
    return (
      <div style={{
        position: "absolute", inset: 0, opacity: op,
        transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${f})`,
        transformOrigin: "50% 40%",
      }}>{anak}</div>
    );
  };
  const labelIlustrasi = (start: number) => (
    <div style={{
      position: "absolute", left: 110, top: 300, fontSize: 30, fontWeight: 800,
      letterSpacing: 4, color: INK, border: `4px solid ${INK}`, borderRadius: 999,
      padding: "8px 22px", background: BONE, opacity: enterOp(start),
    }}>CONTOH ILUSTRASI</div>
  );
  const toples = (left: number, top: number, w: number, h: number, start: number, isi: number) => (
    <div style={{
      position: "absolute", left, top, width: w, height: h, background: BONE,
      border: `9px solid ${INK}`, borderRadius: 30, overflow: "hidden",
      opacity: enterOp(start), transform: enterTf(start),
    }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 54, background: INK }} />
      <div style={{ position: "absolute", left: w / 2 - 70, top: 20, width: 140, height: 13, background: BONE, borderRadius: 7 }} />
      <div style={{ position: "absolute", left: 0, bottom: 0, width: w, height: h * isi * easeInOut(seg(tt(), start + 0.5, start + 1.6)), background: INK }} />
    </div>
  );
  const koin = (left: number, top: number, d: number, start: number) => (
    <div style={{
      position: "absolute", left, top, width: d, height: d, borderRadius: "50%",
      background: BONE, border: `8px solid ${INK}`, textAlign: "center",
      fontSize: d * 0.38, fontWeight: 900, lineHeight: `${d - 14}px`, color: INK,
      opacity: enterOp(start), transform: enterTf(start),
    }}>Rp</div>
  );
  const cangkir = (left: number, top: number, start: number) => (
    <div style={{ position: "absolute", left, top, opacity: enterOp(start), transform: enterTf(start) }}>
      <div style={{ width: 190, height: 140, background: BONE, border: `9px solid ${INK}`, borderRadius: "0 0 60px 60px" }} />
      <div style={{ position: "absolute", left: 188, top: 26, width: 62, height: 72, border: `9px solid ${INK}`, borderLeft: "none", borderRadius: "0 40px 40px 0" }} />
      <div style={{ position: "absolute", left: 34, top: -58, width: 14, height: 46, background: INK, borderRadius: 7, transform: "rotate(12deg)" }} />
      <div style={{ position: "absolute", left: 104, top: -58, width: 14, height: 46, background: INK, borderRadius: 7, transform: "rotate(-12deg)" }} />
    </div>
  );
  const tetes = (left: number, top: number, start: number) => {
    const p = seg(tt(), start, start + 1.1);
    return (
      <div style={{
        position: "absolute", left, top: mix(top, top + 130, easeInOut(p)),
        width: 34, height: 50, background: INK, borderRadius: "50% 50% 60% 60%",
        opacity: enterOp(start) * (1 - easeOut(seg(tt(), start + 0.95, start + 1.25))),
      }} />
    );
  };
  // Batang sejuta: ruas 300/350/350; terisi sampai fraksi `isi`.
  const batang = (start: number, isi: number, top = 640) => (
    <div style={{ position: "absolute", left: 150, top, width: 780, height: 92, border: `8px solid ${INK}`, borderRadius: 18, background: BONE, overflow: "hidden", opacity: enterOp(start), transform: enterTf(start) }}>
      <div style={{ position: "absolute", left: 0, top: 0, height: 92, width: 780 * isi * easeInOut(seg(tt(), start + 0.4, start + 1.8)), background: INK }} />
      {[0.3, 0.65].map((x) => (
        <div style={{ position: "absolute", left: 780 * x, top: 0, width: 7, height: 92, background: BONE }} />
      ))}
    </div>
  );
  const ruasLabel = (start: number, top = 752) => (
    <div style={{ position: "absolute", left: 150, top, width: 780, fontSize: 38, fontWeight: 800, color: INK, opacity: enterOp(start + 0.6) }}>
      <span style={{ position: "absolute", left: 62 }}>300</span>
      <span style={{ position: "absolute", left: 330 }}>350</span>
      <span style={{ position: "absolute", left: 600 }}>350</span>
    </div>
  );
  const gawai = (left: number, top: number, start: number) => (
    <div style={{
      position: "absolute", left, top, width: 170, height: 330, background: BONE,
      border: `9px solid ${INK}`, borderRadius: 28,
      opacity: enterOp(start), transform: enterTf(start),
    }}>
      <div style={{ position: "absolute", left: 55, top: 22, width: 60, height: 12, background: INK, borderRadius: 6 }} />
      <div style={{ position: "absolute", left: 24, top: 70, width: 122, height: 180, background: INK, borderRadius: 12 }} />
    </div>
  );
  const kartu = (left: number, top: number, start: number, rot = -6) => (
    <div style={{
      position: "absolute", left, top, width: 260, height: 170, background: BONE,
      border: `9px solid ${INK}`, borderRadius: 20,
      opacity: enterOp(start), transform: `${enterTf(start)} rotate(${rot}deg)`,
    }}>
      <div style={{ height: 42, background: INK }} />
      <div style={{ margin: "26px 24px", width: 150, height: 16, background: INK, borderRadius: 8 }} />
      <div style={{ margin: "0 24px", width: 100, height: 16, background: INK, borderRadius: 8 }} />
    </div>
  );

  return (
    <div style={{ position: "absolute", inset: 0, background: BONE, color: INK, overflow: "hidden", fontFamily: "Plus Jakarta Sans" }}>
    <div style={{ position: "absolute", inset: -90, transform: camera(), transformOrigin: "50% 46%" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(20,20,20,0.16) 2px, transparent 2px), linear-gradient(90deg, rgba(20,20,20,0.16) 2px, transparent 2px)",
        backgroundSize: "90px 90px",
        opacity: 0.8 * easeInOut(seg(tt(), 55, 56.2)),
      }} />
      <div style={{
        position: "absolute", left: 460, top: 64, width: 160, height: 42, opacity: 0.9,
        backgroundImage: "linear-gradient(90deg,#141414 0 6px,transparent 6px 11px,#141414 11px 14px,transparent 14px 24px,#141414 24px 34px,transparent 34px 39px,#141414 39px 43px,transparent 43px 55px,#141414 55px 61px,transparent 61px 66px,#141414 66px 76px,transparent 76px 84px,#141414 84px 88px,transparent 88px 98px,#141414 98px 108px,transparent 108px 113px,#141414 113px 117px,transparent 117px 128px,#141414 128px 138px,transparent 138px 144px,#141414 144px 150px,transparent 150px 160px)",
      }} />
      <div style={{
        position: "absolute", left: 64, top: 1180, fontSize: 26, fontWeight: 700,
        letterSpacing: 7, color: INK, opacity: 0.85,
        transform: "rotate(-90deg)", transformOrigin: "left top", whiteSpace: "nowrap",
      }}>PSIKOLOGI UANG</div>
      {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => (
        <div key={i} style={{
          position: "absolute",
          left: 90 + (i % 4) * 300 + Math.sin(tt() * 0.35 + i * 1.7) * 22,
          top: 180 + Math.floor(i / 4) * 640 + Math.cos(tt() * 0.28 + i * 2.3) * 30 - (tt() % 5) * 6,
          width: i % 3 === 0 ? 16 : 10, height: i % 3 === 0 ? 16 : 10,
          borderRadius: i % 2 ? "50%" : 3, background: INK, opacity: 0.16,
        }} />
      ))}
      {[0,1,2].map((i) => (
        <div key={i} style={{
          position: "absolute", left: 150 + i * 360, top: 1420 + (i % 2) * 130,
          fontSize: 54, fontWeight: 900, color: INK, opacity: 0.14,
          transform: `rotate(${tt() * 14 + i * 40}deg)`,
        }}>+</div>
      ))}
      <div style={{
        position: "absolute",
        left: circ().cx - circ().r - 46, top: circ().cy - circ().r - 46,
        width: (circ().r + 46) * 2, height: (circ().r + 46) * 2, borderRadius: "50%",
        border: `5px dashed ${INK}`, opacity: 0.35,
        transform: `rotate(${tt() * 9}deg)`,
      }} />
      <div style={{
        position: "absolute", left: circ().cx - circ().r, top: circ().cy - circ().r,
        width: circ().r * 2, height: circ().r * 2, borderRadius: "50%", background: ORANGE,
      }} />

      {/* Lingkaran bertransformasi fungsi + garis lengkung penghubung */}
      {(() => {
        const bi = Math.min(12, Math.floor(tt() / 5));
        const c = circ();
        const p = easeInOut(seg(tt(), bi * 5, bi * 5 + 0.95));
        return (<>
          <div style={{ position: "absolute", left: c.cx - 560, top: c.cy - 60, width: 760, height: 760, borderRadius: "50%",
            border: `5px solid ${INK}`, borderTopColor: "transparent", borderLeftColor: "transparent",
            opacity: 0.65 * p, transform: `rotate(${-32 + bi * 9}deg) scale(${0.75 + 0.25 * p})` }} />
          <div style={{ position: "absolute", left: 120 + (bi % 3) * 240, top: 860, width: 520, height: 520, borderRadius: "50%",
            border: `4px dashed ${INK}`, borderBottomColor: "transparent", borderRightColor: "transparent",
            opacity: 0.5 * p, transform: `rotate(${140 - bi * 11}deg)` }} />
          {bi % 4 === 2 && (
            <div style={{ position: "absolute", left: c.cx - c.r, top: c.cy - c.r, width: c.r * 2, height: c.r * 2, borderRadius: "50%",
              background: `conic-gradient(${INK} 0 ${18 + bi * 4}%, transparent ${18 + bi * 4}% 100%)`, opacity: 0.92 * p,
              transform: `rotate(${tt() * 22}deg)` }} />
          )}
          {bi % 4 === 1 && (
            <div style={{ position: "absolute", left: c.cx + c.r * 0.55, top: c.cy - c.r * 1.25, width: 120, height: 120, borderRadius: "50%",
              background: INK, transform: `translateY(${Math.sin(tt() * 3.2) * 26}px) scale(${0.7 + 0.3 * p})` }} />
          )}
          {bi % 4 === 3 && [0,1,2,3,4].map((k) => (
            <div key={k} style={{ position: "absolute", left: c.cx - 190 + k * 86, top: c.cy + c.r * 0.55 + Math.sin(tt() * 4 + k) * 18,
              width: 62, height: 62, borderRadius: "50%", border: `7px solid ${INK}`, background: k === 2 ? ORANGE : BONE }} />
          ))}
          {bi % 4 === 0 && [0,1,2,3,4,5].map((k) => (
            <div key={k} style={{ position: "absolute", left: c.cx - 260 + k * 92, top: c.cy + c.r + 34 + Math.abs(Math.sin(k * 1.3 + tt() * 2.4)) * 44,
              width: 54, height: 120, borderRadius: 28, background: k % 2 ? INK : BONE, border: `6px solid ${INK}`,
              transform: `rotate(${-24 + k * 10 + Math.sin(tt() * 2 + k) * 7}deg)`, transformOrigin: "50% 100%" }} />
          ))}
        </>);
      })()}

      {/* b1 HABIS */}
      {grup(0, <>
        <div style={{
          position: "absolute", left: 395, top: 275, width: 650, height: 650, borderRadius: "50%",
          border: `7px dashed ${INK}`, opacity: 0.55 * enterOp(0.9),
          transform: `scale(${0.9 + 0.1 * easeOutBack(seg(tt(), 0.9, 1.8))})`,
        }} />
        {toples(575, 470, 290, 360, 0.55, 0.08)}
        {koin(665, 330, 110, 1.15)}
        {intro(["gaji", "naik,", "tapi", "tetap"], 0.35, 960)}
        {keyword("HABIS", 0, 1035, 190)}
        {sub("di akhir bulan juga?", 0, 1243)}
      </>)}

      {/* b2 GAYA: kemeja + tiga tetes */}
      {grup(1, <>
        <div style={{ position: "absolute", left: 540, top: 300, width: 12, height: 90, background: INK, opacity: enterOp(5.6) }} />
        <div style={{
          position: "absolute", left: 330, top: 390, width: 430, height: 14, background: INK,
          opacity: enterOp(5.8), transform: `rotate(${mix(-7, 0, easeOut(seg(tt(), 5.8, 6.6)))}deg)`,
        }} />
        <div style={{
          position: "absolute", left: 395, top: 404, width: 300, height: 360, background: BONE,
          border: `9px solid ${INK}`, borderRadius: 24,
          opacity: enterOp(6.1), transform: enterTf(6.1),
        }}>
          <div style={{ position: "absolute", left: 118, top: 0, width: 46, height: 46, border: `8px solid ${INK}`, borderTop: "none", borderRadius: "0 0 30px 30px" }} />
          <div style={{ position: "absolute", left: 142, top: 60, width: 8, height: 290, background: INK }} />
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 132, top: 110 + i * 80, width: 28, height: 28, borderRadius: "50%", background: INK }} />
          ))}
        </div>
        {tetes(300, 640, 6.6)}{tetes(540, 690, 7.1)}{tetes(770, 640, 7.6)}
        {intro(["tiga", "bocor", "kecil,", "bukan"], 5.35, 910)}
        {keyword("GAYA", 1, 985, 205)}
        {sub("yang ikut naik", 1, 1243)}
      </>)}

      {/* b3 Rp1 JUTA contoh ilustrasi */}
      {grup(2, <>
        {labelIlustrasi(10.4)}
        {koin(620, 360, 150, 10.7)}
        {batang(11.0, 1.0)}
        {ruasLabel(11.0)}
        {intro(["contoh", "ilustrasi,", "naik"], 10.35, 960)}
        {keyword("Rp1 JUTA", 2, 1035, 150)}
        {sub("setiap bulan", 2, 1210)}
      </>)}

      {/* b4 12 KALI kopi+makan */}
      {grup(3, <>
        {labelIlustrasi(15.4)}
        {cangkir(240, 470, 15.7)}
        <div style={{ position: "absolute", left: 560, top: 520, width: 300, height: 300, borderRadius: "50%", background: BONE, border: `9px solid ${INK}`, opacity: enterOp(16.1), transform: enterTf(16.1) }}>
          <div style={{ position: "absolute", left: 55, top: 55, width: 172, height: 172, borderRadius: "50%", border: `8px solid ${INK}` }} />
        </div>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <div key={i} style={{
            position: "absolute", left: 210 + (i % 6) * 118, top: 830 + Math.floor(i / 6) * 62,
            width: 34, height: 34, borderRadius: "50%", background: INK,
            opacity: enterOp(16.5 + i * 0.14),
            transform: `scale(${0.6 + 0.4 * easeOutBack(seg(tt(), 16.5 + i * 0.14, 17.1 + i * 0.14))})`,
          }} />
        ))}
        {intro(["kopi", "+", "makan", "di", "luar"], 15.35, 1040)}
        {keyword("12 KALI", 3, 1115, 185)}
        {sub("naik Rp25 ribu", 3, 1263)}
      </>)}

      {/* b5 300 RIBU */}
      {grup(4, <>
        {labelIlustrasi(20.4)}
        {toples(420, 400, 300, 340, 20.35, 0.3)}
        {batang(20.8, 0.3, 800)}
        {ruasLabel(20.8, 912)}
        {intro(["itu", "saja", "sudah"], 20.35, 1010)}
        {keyword("300 RIBU", 4, 1060, 165)}
        {sub("hilang pelan-pelan", 4, 1260)}
      </>)}

      {/* b6 200 RIBU langganan+ongkos/jajan */}
      {grup(5, <>
        {labelIlustrasi(25.4)}
        {kartu(210, 470, 25.7, -6)}
        <div style={{ position: "absolute", left: 620, top: 450, opacity: enterOp(26.3), transform: enterTf(26.3) }}>
          <div style={{ width: 230, height: 260, background: BONE, border: `9px solid ${INK}`, borderRadius: "30px 30px 18px 18px" }} />
          <div style={{ position: "absolute", left: 58, top: -70, width: 96, height: 90, border: `10px solid ${INK}`, borderBottom: "none", borderRadius: "60px 60px 0 0" }} />
          <div style={{ position: "absolute", left: 30, top: 80, width: 150, height: 16, background: INK, borderRadius: 8 }} />
          <div style={{ position: "absolute", left: 30, top: 130, width: 105, height: 16, background: INK, borderRadius: 8 }} />
        </div>
        {intro(["langganan", "Rp150", "ribu", "+"], 25.35, 960)}
        {keyword("200 RIBU", 5, 1005, 165)}
        {sub("ongkos dan jajan", 5, 1210)}
      </>)}

      {/* b7 350 RIBU total poin 2 */}
      {grup(6, <>
        {labelIlustrasi(30.4)}
        {kartu(330, 420, 30.35, -8)}
        {kartu(520, 500, 30.8, 5)}
        {batang(31.0, 0.65, 800)}
        {ruasLabel(31.0, 912)}
        {intro(["totalnya", "lagi"], 30.35, 1010)}
        {keyword("350 RIBU", 6, 1085, 150)}
        {sub("tanpa terasa besar", 6, 1260)}
      </>)}

      {/* b8 SISANYA cicilan gawai */}
      {grup(7, <>
        {labelIlustrasi(35.4)}
        {gawai(470, 400, 35.7)}
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            position: "absolute", left: 300 + i * 190, top: 790, width: 120, height: 64,
            border: `10px solid ${INK}`, borderRadius: 999, background: "transparent",
            opacity: enterOp(36.3 + i * 0.35),
            transform: `rotate(${i % 2 ? 18 : -18}deg) scale(${0.8 + 0.2 * easeOutBack(seg(tt(), 36.3 + i * 0.35, 36.9 + i * 0.35))})`,
          }} />
        ))}
        {intro(["cicilan", "gawai", "baru"], 35.35, 960)}
        {keyword("SISANYA", 7, 990, 160)}
        {sub("Rp350 ribu", 7, 1200)}
      </>)}

      {/* b9 PAS SEJUTA persamaan */}
      {grup(8, <>
        {labelIlustrasi(40.4)}
        {koin(640, 350, 140, 40.7)}
        {batang(41.1, 1.0)}
        {ruasLabel(41.1)}
        {intro(["300", "+", "350", "+", "350"], 40.35, 960)}
        {keyword("PAS SEJUTA", 8, 1010, 140)}
        {sub("kenaikan habis semua", 8, 1185)}
      </>)}

      {/* b10 500 RIBU kunci */}
      {grup(9, <>
        {labelIlustrasi(45.4)}
        {toples(500, 440, 320, 380, 45.7, 0.5)}
        <div style={{
          position: "absolute", left: 575, top: 540, width: 170, height: 150, background: INK,
          borderRadius: 24, opacity: enterOp(46.0),
          transform: `scale(${0.82 + 0.18 * easeOutBack(seg(tt(), 46.0, 46.7))})`,
        }}>
          <div style={{ position: "absolute", left: 71, top: 42, width: 28, height: 28, borderRadius: "50%", background: BONE }} />
          <div style={{ position: "absolute", left: 80, top: 62, width: 10, height: 42, background: BONE, borderRadius: 5 }} />
        </div>
        <div style={{
          position: "absolute", left: 600, top: 450, width: 120, height: 110,
          border: `16px solid ${INK}`, borderBottom: "none", borderRadius: "70px 70px 0 0",
          opacity: enterOp(46.0),
        }} />
        {intro(["solusinya,", "kunci", "dulu"], 45.35, 960)}
        {keyword("500 RIBU", 9, 1075, 165)}
        {sub("tepat di hari gajianmu", 9, 1210)}
      </>)}

      {/* b11 500 RIBU nikmati */}
      {grup(10, <>
        {labelIlustrasi(50.4)}
        {cangkir(440, 520, 50.7)}
        <div style={{
          position: "absolute", left: 330, top: 730, width: 430, height: 16, background: INK,
          borderRadius: 8, opacity: enterOp(51.2),
        }} />
        {intro(["sisanya", "boleh", "kamu"], 50.35, 960)}
        {keyword("500 RIBU", 10, 1035, 150)}
        {sub("nikmati tanpa bersalah", 10, 1210)}
      </>)}

      {/* b12 BOCORNYA blueprint */}
      {grup(11, <>
        <div style={{
          position: "absolute", left: 470, top: 420, width: 320, height: 360, background: BONE,
          border: `9px solid ${INK}`, borderRadius: "0 0 40px 40px",
          opacity: enterOp(55.6), transform: enterTf(55.6),
        }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 320, height: 46, background: INK }} />
          <div style={{ position: "absolute", left: 150, top: 46, width: 10, height: 190, background: INK, transform: "rotate(9deg)" }} />
          <div style={{ position: "absolute", left: 196, top: 150, width: 9, height: 130, background: INK, transform: "rotate(-24deg)" }} />
        </div>
        {tetes(620, 800, 56.4)}{tetes(660, 800, 57.1)}{tetes(700, 800, 57.8)}
        <div style={{ position: "absolute", left: 110, top: 918, width: 140, height: 12, background: INK, opacity: enterOp(55.25) }} />
        {intro(["bukan", "gajinya", "yang", "kurang,"], 55.35, 960)}
        {keyword("BOCORNYA", 11, 1035, 122, ORANGE, true)}
        {sub("yang ikut membesar.", 11, 1175)}
      </>)}

      {/* b13 KUNCI CTA blueprint */}
      {grup(12, <>
        <div style={{
          position: "absolute", left: 430, top: 430, width: 430, height: 300, background: BONE,
          border: `9px solid ${INK}`, borderRadius: 48,
          opacity: enterOp(60.6), transform: `${enterTf(60.6)} scale(${0.9 + 0.1 * easeOutBack(seg(tt(), 60.6, 61.4))})`,
        }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 80 + i * 105, top: 118, width: 56, height: 56, borderRadius: "50%", background: INK, opacity: enterOp(61.2 + i * 0.3) }} />
          ))}
          <div style={{
            position: "absolute", left: 70, bottom: -52, width: 90, height: 90, background: BONE,
            borderRight: `9px solid ${INK}`, borderBottom: `9px solid ${INK}`,
            transform: "rotate(45deg)",
          }} />
        </div>
        <div style={{ position: "absolute", left: 110, top: 918, width: 140, height: 12, background: INK, opacity: enterOp(60.25) }} />
        {intro(["komen"], 60.35, 960)}
        {keyword("KUNCI", 12, 1000, 215)}
        {sub("kalau kenaikanmu hilang juga", 12, 1243)}
      </>)}
    </div>
    </div>
  );
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 1699, fonts: [anton, playfair, jakarta700, jakarta800], view: Scene });
import { film, mix, ramp, useFrame } from "raea";

// Pilot Poster Kinetik AveniaSTD: poster-editorial-kinetik murni, tanpa VO/audio.
// 1080x1920, 30fps, 900 frame = 30 detik. Tiga warna: putih tulang, hitam,
// satu oranye jenuh. Satu lingkaran oranye jangkar berpindah lewat arcs.
const BONE = "#f7f3ea";
const INK = "#141414";
const ORANGE = "#ff5a00";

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

// Keadaan lingkaran jangkar per segmen: hook, poin 1-3, simpulan.
const STARTS = [0, 5, 12, 19, 25];
const CIRCLE = [
  { cx: 720, cy: 600, r: 290 },
  { cx: 540, cy: 540, r: 235 },
  { cx: 745, cy: 520, r: 205 },
  { cx: 540, cy: 590, r: 255 },
  { cx: 790, cy: 470, r: 145 },
];

function circleAt(t: number) {
  let i = 0;
  for (let j = 0; j < STARTS.length; j++) if (t >= STARTS[j]) i = j;
  const cur = CIRCLE[i];
  let cx = cur.cx, cy = cur.cy, r = cur.r, factor = 1;
  if (i > 0 && t < STARTS[i] + 0.9) {
    // Pindah lewat arcs: melengkung ke atas, easing in-out, bukan linear.
    const p = easeInOut((t - STARTS[i]) / 0.9);
    const prev = CIRCLE[i - 1];
    cx = mix(prev.cx, cur.cx, p);
    cy = mix(prev.cy, cur.cy, p) - Math.sin(p * Math.PI) * 90;
    r = mix(prev.r, cur.r, p);
    factor = 0.91 + 0.09 * p; // pulih dari anticipation menyusut
  }
  for (const b of STARTS.slice(1)) {
    // Anticipation: menyusut kecil sebelum pindah ke segmen berikutnya.
    if (t >= b - 0.3 && t < b) factor = 1 - 0.09 * easeOut((t - (b - 0.3)) / 0.3);
  }
  if (t < 0.8) factor *= Math.max(0, easeOutBack(t / 0.8)); // masuk membesar, sedikit melewati lalu menetap
  return { cx, cy, r: r * factor };
}

function Scene() {
  const f = useFrame();
  const t = () => f() / 30;
  const circ = () => circleAt(t());

  const beatOp = (start: number, end: number) => {
    const masuk = start === 0 ? 1 : easeOut(seg(t(), start + 0.1, start + 0.5));
    const keluar = end >= 30 ? 1 : 1 - easeInOut(seg(t(), end - 0.4, end));
    return masuk * keluar;
  };
  const wordOp = (start: number, i: number) =>
    easeOut(seg(t(), start + i * 0.18, start + i * 0.18 + 0.45));
  const wordY = (start: number, i: number) => mix(26, 0, wordOp(start, i));
  const kwOp = (start: number) => easeOut(seg(t(), start, start + 0.35));
  const kwScale = (start: number) => 0.82 + 0.18 * easeOutBack(seg(t(), start, start + 0.7));
  const kwY = (start: number) => mix(44, 0, easeOut(seg(t(), start, start + 0.7)));
  const enterOp = (start: number) => easeOut(seg(t(), start, start + 0.5));
  const enterY = (start: number) => mix(56, 0, easeOut(seg(t(), start, start + 0.6)));

  const intro = (words: string[], start: number, top: number) => (
    <div style={{ position: "absolute", left: 110, top, fontSize: 54, fontWeight: 600, color: INK, letterSpacing: 0.5 }}>
      {words.map((w, i) => (
        <span style={{ opacity: wordOp(start, i), display: "inline-block", transform: `translateY(${wordY(start, i)}px)`, marginRight: 16 }}>{w}</span>
      ))}
    </div>
  );
  const keyword = (word: string, start: number, top: number, size: number, color = INK, italic = false) => (
    <div style={{
      position: "absolute", left: 104, top, fontSize: size, fontWeight: 900, lineHeight: 1.02,
      color, opacity: kwOp(start), letterSpacing: -1,
      fontStyle: italic ? "italic" : "normal",
      fontFamily: italic ? "Georgia, 'Times New Roman', serif" : "Arial, Helvetica, sans-serif",
      transform: `translateY(${kwY(start)}px) scale(${kwScale(start)})`, transformOrigin: "left center",
    }}>{word}</div>
  );
  const grup = (start: number, end: number, anak: any) => (
    <div style={{ position: "absolute", inset: 0, opacity: beatOp(start, end) }}>{anak}</div>
  );

  const labelTag = (teks: string, left: number, top: number, rot: number, start: number) => (
    <div style={{
      position: "absolute", left, top, width: 300, height: 96, background: BONE,
      border: `7px solid ${INK}`, borderRadius: 16, textAlign: "center",
      fontSize: 46, fontWeight: 800, lineHeight: "84px", color: INK,
      opacity: enterOp(start),
      transform: `translateY(${enterY(start)}px) rotate(${rot}deg)`,
    }}>{teks}</div>
  );

  return (
    <div style={{ position: "absolute", inset: 0, background: BONE, color: INK, overflow: "hidden", fontFamily: "Arial, Helvetica, sans-serif" }}>
      {/* Latar blueprint/grid pudar, hanya penutup */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(20,20,20,0.16) 2px, transparent 2px), linear-gradient(90deg, rgba(20,20,20,0.16) 2px, transparent 2px)",
        backgroundSize: "90px 90px",
        opacity: 0.8 * easeInOut(seg(t(), 25, 26.2)),
      }} />

      {/* Motif tetap: barcode kecil tengah atas + label vertikal tepi */}
      <div style={{
        position: "absolute", left: 460, top: 64, width: 160, height: 42, opacity: 0.9,
        backgroundImage: "linear-gradient(90deg,#141414 0 6px,transparent 6px 11px,#141414 11px 14px,transparent 14px 24px,#141414 24px 34px,transparent 34px 39px,#141414 39px 43px,transparent 43px 55px,#141414 55px 61px,transparent 61px 66px,#141414 66px 76px,transparent 76px 84px,#141414 84px 88px,transparent 88px 98px,#141414 98px 108px,transparent 108px 113px,#141414 113px 117px,transparent 117px 128px,#141414 128px 138px,transparent 138px 144px,#141414 144px 150px,transparent 150px 160px)",
      }} />
      <div style={{
        position: "absolute", left: 64, top: 1180, fontSize: 26, fontWeight: 700,
        letterSpacing: 7, color: INK, opacity: 0.85,
        transform: "rotate(-90deg)", transformOrigin: "left top", whiteSpace: "nowrap",
      }}>PSIKOLOGI UANG</div>

      {/* Lingkaran oranye jangkar */}
      <div style={{
        position: "absolute", left: circ().cx - circ().r, top: circ().cy - circ().r,
        width: circ().r * 2, height: circ().r * 2, borderRadius: "50%", background: ORANGE,
      }} />

      {/* 0-5 HOOK: dompet terbelah, koin jatuh lewat celahnya */}
      {grup(0, 5, <>
        <div style={{
          position: "absolute", top: 450, width: 250, height: 300, background: INK, borderRadius: 28,
          left: 460 - 36 * easeInOut(seg(t(), 1.5, 2.4)),
          opacity: enterOp(0.55), transform: `translateY(${enterY(0.55)}px)`,
        }}>
          <div style={{ position: "absolute", left: 28, top: 52, width: 150, height: 12, background: BONE, borderRadius: 6 }} />
        </div>
        <div style={{
          position: "absolute", top: 450, width: 250, height: 300, background: INK, borderRadius: 28,
          left: 730 + 36 * easeInOut(seg(t(), 1.5, 2.4)),
          opacity: enterOp(0.7), transform: `translateY(${enterY(0.7)}px)`,
        }}>
          <div style={{ position: "absolute", right: 28, top: 52, width: 150, height: 12, background: BONE, borderRadius: 6 }} />
        </div>
        <div style={{
          position: "absolute", left: 665, width: 110, height: 110, borderRadius: "50%",
          background: BONE, border: `8px solid ${INK}`, textAlign: "center",
          fontSize: 42, fontWeight: 900, lineHeight: "96px", color: INK,
          top: mix(430, 845, easeInOut(seg(t(), 1.6, 2.7))),
          opacity: enterOp(1.1) * (1 - easeOut(seg(t(), 2.55, 2.95))),
        }}>Rp</div>
        {intro(["rahasia", "uang", "tidak"], 0.35, 1010)}
        {keyword("BOCOR", 1.05, 1085, 190)}
        <div style={{ position: "absolute", left: 110, top: 1322, width: 120, height: 12, background: INK, opacity: enterOp(2.15) }} />
        <div style={{
          position: "absolute", left: 110, top: 1360, fontSize: 58, fontWeight: 700, color: INK,
          opacity: enterOp(2.3), transform: `translateY(${enterY(2.3)}px)`,
        }}>tiga hal sederhana</div>
      </>)}

      {/* 5-12 POIN 1: dua kotak terpisah stagger */}
      {grup(5, 12, <>
        <div style={{
          position: "absolute", top: 400, width: 340, height: 300, background: BONE,
          border: `8px solid ${INK}`, borderRadius: 24, textAlign: "center", color: INK,
          left: mix(370, 130, easeInOut(seg(t(), 8.2, 9.3))),
          opacity: enterOp(7.1), transform: `translateY(${enterY(7.1)}px)`,
        }}>
          <div style={{ marginTop: 44, fontSize: 46, fontWeight: 800 }}>kebutuhan</div>
          <div style={{ margin: "36px auto 0", width: 92, height: 92, background: INK }} />
        </div>
        <div style={{
          position: "absolute", top: 400, width: 340, height: 300, background: BONE,
          border: `8px solid ${INK}`, borderRadius: 24, textAlign: "center", color: INK,
          left: mix(370, 610, easeInOut(seg(t(), 8.2, 9.3))),
          opacity: enterOp(7.8), transform: `translateY(${enterY(7.8)}px)`,
        }}>
          <div style={{ marginTop: 44, fontSize: 46, fontWeight: 800 }}>keinginan</div>
          <div style={{ margin: "36px auto 0", width: 84, height: 84, border: `8px solid ${INK}`, borderRadius: "50%" }} />
        </div>
        {intro(["pisahkan", "sejak", "hari"], 5.35, 1010)}
        {keyword("PERTAMA", 6.15, 1085, 160)}
      </>)}

      {/* 12-19 POIN 2: label-label nama muncul stagger */}
      {grup(12, 19, <>
        {labelTag("makan", 140, 400, -4, 14.0)}
        {labelTag("transport", 560, 520, 3, 14.7)}
        {labelTag("tabungan", 180, 660, 2, 15.4)}
        {labelTag("hiburan", 580, 790, -3, 16.1)}
        {intro(["beri", "nama", "tiap"], 12.35, 1010)}
        {keyword("RUPIAH", 13.15, 1085, 180)}
      </>)}

      {/* 19-25 POIN 3: jam primitif, jarum bergerak lalu beat diam ditahan */}
      {grup(19, 25, <>
        <div style={{
          position: "absolute", left: 305, top: 355, width: 470, height: 470, borderRadius: "50%",
          background: BONE, border: `10px solid ${INK}`,
          opacity: enterOp(19.7), transform: `translateY(${enterY(19.7)}px)`,
        }}>
          <div style={{ position: "absolute", left: 227, top: 18, width: 10, height: 42, background: INK }} />
          <div style={{ position: "absolute", left: 227, bottom: 18, width: 10, height: 42, background: INK }} />
          <div style={{ position: "absolute", left: 18, top: 227, width: 42, height: 10, background: INK }} />
          <div style={{ position: "absolute", right: 18, top: 227, width: 42, height: 10, background: INK }} />
          <div style={{
            position: "absolute", left: 224, top: 105, width: 16, height: 130, background: INK, borderRadius: 8,
            transformOrigin: "50% 100%",
            transform: `rotate(${305 + 5 * easeInOut(seg(t(), 20.7, 22.7))}deg)`,
          }} />
          <div style={{
            position: "absolute", left: 226, top: 45, width: 12, height: 190, background: INK, borderRadius: 6,
            transformOrigin: "50% 100%",
            transform: `rotate(${-50 + 60 * easeInOut(seg(t(), 20.7, 22.7))}deg)`,
          }} />
          <div style={{ position: "absolute", left: 215, top: 215, width: 34, height: 34, borderRadius: "50%", background: INK }} />
        </div>
        {intro(["tunda", "keinginan"], 19.35, 1010)}
        {keyword("10 MENIT", 20.15, 1085, 165)}
        <div style={{
          position: "absolute", left: 110, top: 1320, fontSize: 54, fontWeight: 600, color: INK,
          opacity: enterOp(21.0), transform: `translateY(${enterY(21.0)}px)`,
        }}>baru putuskan lagi</div>
      </>)}

      {/* 25-30 SIMPULAN blueprint */}
      {grup(25, 30, <>
        <div style={{ position: "absolute", left: 110, top: 780, width: 140, height: 12, background: INK, opacity: enterOp(25.25) }} />
        {intro(["bukan", "besar", "gajinya,"], 25.35, 820)}
        {keyword("SADARNYA", 26.15, 900, 150, ORANGE, true)}
        <div style={{
          position: "absolute", left: 110, top: 1130, fontSize: 54, fontWeight: 600, color: INK,
          opacity: ramp(f(), 813, 831), transform: `translateY(${enterY(27.1)}px)`,
        }}>Simpan buat akhir bulan.</div>
      </>)}
    </div>
  );
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 900, view: Scene });

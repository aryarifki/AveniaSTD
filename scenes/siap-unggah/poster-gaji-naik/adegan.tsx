import { film, mix, useFrame } from "raea";

// Siap-unggah poster-kinetik jaritangan: "Gaji Naik, Gaya Ikut Naik".
// Adaptasi scenes/master-tahap1/poster-dana-darurat: putih tulang/hitam/
// oranye, lingkaran oranye jangkar berpindah arcs, barcode, label
// vertikal, penutup blueprint. 7 beat, 746 frame = 24,867 detik.
// Timing dari alignment whisper.cpp VO Orus sebenarnya: batas beat awal
// kalimat dipetakan piecewise dari waktu nyata ke kisi templat 5 detik
// per beat (bukan bagi rata). Kata kunci besar digerbang opacity pada
// waktu nyata kata itu diucap (toleransi maks 3 frame). Tanpa caption
// karaoke; teks layar hanya frasa pengantar + kata kunci.
const BONE = "#f7f3ea";
const INK = "#141414";
const ORANGE = "#ff5a00";
const DUR = 746 / 30;
// Awal kalimat nyata (alignment) dan kisi templat padanannya.
const REAL = [0, 2.63, 6.79, 10.8, 14.2, 17.69, 20.2, DUR];
const TPL = [0, 5, 10, 15, 20, 25, 30, 35];
// Waktu nyata kata kunci diucap: HABIS GAYA BERTAMBAH TABUNGAN KUNCI NIKMATI BOCORNYA
const KW = [1.94, 5.53, 10.01, 13.39, 14.2, 18.57, 21.79];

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
// Pemetaan piecewise waktu nyata -> waktu templat.
function toTpl(t: number) {
  for (let i = 0; i < REAL.length - 1; i++) {
    if (t <= REAL[i + 1]) {
      const p = (t - REAL[i]) / (REAL[i + 1] - REAL[i]);
      return TPL[i] + p * (TPL[i + 1] - TPL[i]);
    }
  }
  return 35;
}

const STARTS = TPL.slice(0, 7);
const CIRCLE = [
  { cx: 720, cy: 600, r: 290 },
  { cx: 540, cy: 540, r: 235 },
  { cx: 745, cy: 520, r: 205 },
  { cx: 540, cy: 590, r: 255 },
  { cx: 720, cy: 560, r: 240 },
  { cx: 540, cy: 530, r: 230 },
  { cx: 790, cy: 470, r: 145 },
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
  const t = () => f() / 30; // waktu nyata
  const tt = () => toTpl(t()); // waktu templat
  const circ = () => circleAt(tt());

  const beatOp = (i: number) => {
    const start = STARTS[i], end = start + 5;
    const masuk = i === 0 ? 1 : easeOut(seg(tt(), start + 0.1, start + 0.5));
    const keluar = i === 6 ? 1 : 1 - easeInOut(seg(tt(), end - 0.4, end));
    return masuk * keluar;
  };
  const wordOp = (start: number, i: number) =>
    easeOut(seg(tt(), start + i * 0.18, start + i * 0.18 + 0.45));
  const wordY = (start: number, i: number) => mix(26, 0, wordOp(start, i));
  // Gerbang kata kunci pada waktu nyata kata diucap.
  const kwOp = (i: number) => easeOut(seg(t(), KW[i], KW[i] + 0.3));
  const kwScale = (i: number) => 0.82 + 0.18 * easeOutBack(seg(t(), KW[i], KW[i] + 0.6));
  const kwY = (i: number) => mix(44, 0, easeOut(seg(t(), KW[i], KW[i] + 0.6)));
  const enterOp = (start: number) => easeOut(seg(tt(), start, start + 0.5));
  const enterY = (start: number) => mix(56, 0, easeOut(seg(tt(), start, start + 0.6)));

  const intro = (words: string[], start: number, top: number) => (
    <div style={{ position: "absolute", left: 110, top, fontSize: 54, fontWeight: 600, color: INK, letterSpacing: 0.5 }}>
      {words.map((w, i) => (
        <span style={{ opacity: wordOp(start, i), display: "inline-block", transform: `translateY(${wordY(start, i)}px)`, marginRight: 16 }}>{w}</span>
      ))}
    </div>
  );
  const sub = (text: string, start: number, top: number) => (
    <div style={{ position: "absolute", left: 110, top, fontSize: 54, fontWeight: 600, color: INK, opacity: enterOp(start), transform: `translateY(${enterY(start)}px)` }}>{text}</div>
  );
  const keyword = (word: string, i: number, top: number, size: number, color = INK, italic = false) => (
    <div style={{
      position: "absolute", left: 104, top, fontSize: size, fontWeight: 900, lineHeight: 1.02,
      color, opacity: kwOp(i), letterSpacing: -1, whiteSpace: "pre-line",
      fontStyle: italic ? "italic" : "normal",
      fontFamily: italic ? "Georgia, 'Times New Roman', serif" : "Arial, Helvetica, sans-serif",
      transform: `translateY(${kwY(i)}px) scale(${kwScale(i)})`, transformOrigin: "left center",
    }}>{word}</div>
  );
  const grup = (i: number, anak: any) => (
    <div style={{ position: "absolute", inset: 0, opacity: beatOp(i) }}>{anak}</div>
  );
  const toples = (left: number, top: number, w: number, h: number, start: number, isi: number) => (
    <div style={{
      position: "absolute", left, top, width: w, height: h, background: BONE,
      border: `9px solid ${INK}`, borderRadius: 30, overflow: "hidden",
      opacity: enterOp(start), transform: `translateY(${enterY(start)}px)`,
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
      opacity: enterOp(start), transform: `translateY(${enterY(start)}px)`,
    }}>Rp</div>
  );
  const cangkir = (left: number, top: number, start: number) => (
    <div style={{ position: "absolute", left, top, opacity: enterOp(start), transform: `translateY(${enterY(start)}px)` }}>
      <div style={{ width: 190, height: 140, background: BONE, border: `9px solid ${INK}`, borderRadius: "0 0 60px 60px" }} />
      <div style={{ position: "absolute", left: 188, top: 26, width: 62, height: 72, border: `9px solid ${INK}`, borderLeft: "none", borderRadius: "0 40px 40px 0" }} />
      <div style={{ position: "absolute", left: 34, top: -58, width: 14, height: 46, background: INK, borderRadius: 7, transform: "rotate(12deg)" }} />
      <div style={{ position: "absolute", left: 104, top: -58, width: 14, height: 46, background: INK, borderRadius: 7, transform: "rotate(-12deg)" }} />
    </div>
  );

  return (
    <div style={{ position: "absolute", inset: 0, background: BONE, color: INK, overflow: "hidden", fontFamily: "Arial, Helvetica, sans-serif" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(20,20,20,0.16) 2px, transparent 2px), linear-gradient(90deg, rgba(20,20,20,0.16) 2px, transparent 2px)",
        backgroundSize: "90px 90px",
        opacity: 0.8 * easeInOut(seg(tt(), 30, 31.2)),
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
      <div style={{
        position: "absolute", left: circ().cx - circ().r, top: circ().cy - circ().r,
        width: circ().r * 2, height: circ().r * 2, borderRadius: "50%", background: ORANGE,
      }} />

      {/* Beat 1 HABIS: toples kecil, cincin kosong */}
      {grup(0, <>
        <div style={{
          position: "absolute", left: 395, top: 275, width: 650, height: 650, borderRadius: "50%",
          border: `7px dashed ${INK}`, opacity: 0.55 * enterOp(0.9),
          transform: `scale(${0.9 + 0.1 * easeOutBack(seg(tt(), 0.9, 1.8))})`,
        }} />
        {toples(575, 470, 290, 360, 0.55, 0.08)}
        {koin(665, 330, 110, 1.15)}
        {intro(["gaji", "naik,", "tapi", "uangmu", "tetap"], 0.35, 960)}
        {keyword("HABIS", 0, 1035, 190)}
      </>)}

      {/* Beat 2 GAYA: gantungan dan kemeja */}
      {grup(1, <>
        <div style={{ position: "absolute", left: 540, top: 300, width: 12, height: 90, background: INK, opacity: enterOp(5.6) }} />
        <div style={{
          position: "absolute", left: 330, top: 390, width: 430, height: 14, background: INK,
          opacity: enterOp(5.8), transform: `rotate(${mix(-7, 0, easeOut(seg(tt(), 5.8, 6.6)))}deg)`,
        }} />
        <div style={{
          position: "absolute", left: 395, top: 404, width: 300, height: 360, background: BONE,
          border: `9px solid ${INK}`, borderRadius: 24,
          opacity: enterOp(6.1), transform: `translateY(${enterY(6.1)}px)`,
        }}>
          <div style={{ position: "absolute", left: 118, top: 0, width: 46, height: 46, border: `8px solid ${INK}`, borderTop: "none", borderRadius: "0 0 30px 30px" }} />
          <div style={{ position: "absolute", left: 142, top: 60, width: 8, height: 290, background: INK }} />
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 132, top: 110 + i * 80, width: 28, height: 28, borderRadius: "50%", background: INK }} />
          ))}
        </div>
        {intro(["sering", "bukan", "kebutuhan,", "melainkan"], 5.35, 960)}
        {keyword("GAYA", 1, 1035, 190)}
        {sub("yang ikut naik", 8.6, 1243)}
      </>)}

      {/* Beat 3 BERTAMBAH: kopi, gawai, kartu langganan stagger */}
      {grup(2, <>
        {cangkir(210, 520, 10.7)}
        <div style={{
          position: "absolute", left: 480, top: 420, width: 170, height: 330, background: BONE,
          border: `9px solid ${INK}`, borderRadius: 28,
          opacity: enterOp(11.4), transform: `translateY(${enterY(11.4)}px)`,
        }}>
          <div style={{ position: "absolute", left: 55, top: 22, width: 60, height: 12, background: INK, borderRadius: 6 }} />
          <div style={{ position: "absolute", left: 24, top: 70, width: 122, height: 180, background: INK, borderRadius: 12 }} />
        </div>
        <div style={{
          position: "absolute", left: 700, top: 520, width: 260, height: 170, background: BONE,
          border: `9px solid ${INK}`, borderRadius: 20,
          opacity: enterOp(12.1), transform: `translateY(${enterY(12.1)}px) rotate(-6deg)`,
        }}>
          <div style={{ height: 42, background: INK }} />
          <div style={{ margin: "26px 24px", width: 150, height: 16, background: INK, borderRadius: 8 }} />
          <div style={{ margin: "0 24px", width: 100, height: 16, background: INK, borderRadius: 8 }} />
        </div>
        {intro(["kopi,", "gawai,", "langganan"], 10.35, 960)}
        {keyword("BERTAMBAH", 2, 1035, 118)}
      </>)}

      {/* Beat 4 TABUNGAN: toples rendah, koin memantul keluar */}
      {grup(3, <>
        {toples(420, 500, 300, 360, 15.55, 0.12)}
        {[0, 1, 2].map((i) => {
          const p = easeInOut(seg(tt(), 16.2 + i * 0.5, 17.3 + i * 0.5));
          return (
            <div key={i} style={{
              position: "absolute", width: 104, height: 104, borderRadius: "50%",
              background: BONE, border: `8px solid ${INK}`, textAlign: "center",
              fontSize: 40, fontWeight: 900, lineHeight: "90px", color: INK,
              left: mix(520, 820 + i * 40, p),
              top: mix(360, 620, p) - Math.sin(p * Math.PI) * 130,
              opacity: enterOp(15.9 + i * 0.5) * (1 - easeOut(seg(tt(), 17.15 + i * 0.5, 17.5 + i * 0.5))),
            }}>Rp</div>
          );
        })}
        {intro(["kenaikan", "gaji", "habis", "sebelum", "jadi"], 15.35, 960)}
        {keyword("TABUNGAN", 3, 1035, 122)}
      </>)}

      {/* Beat 5 KUNCI: toples bergembok */}
      {grup(4, <>
        {toples(500, 470, 320, 390, 20.55, 0.45)}
        <div style={{
          position: "absolute", left: 575, top: 560, width: 170, height: 150, background: INK,
          borderRadius: 24, opacity: enterOp(21.3),
          transform: `scale(${0.82 + 0.18 * easeOutBack(seg(tt(), 21.3, 22.0))})`,
        }}>
          <div style={{ position: "absolute", left: 71, top: 42, width: 28, height: 28, borderRadius: "50%", background: BONE }} />
          <div style={{ position: "absolute", left: 80, top: 62, width: 10, height: 42, background: BONE, borderRadius: 5 }} />
        </div>
        <div style={{
          position: "absolute", left: 600, top: 470, width: 120, height: 110,
          border: `16px solid ${INK}`, borderBottom: "none", borderRadius: "70px 70px 0 0",
          opacity: enterOp(21.3),
        }} />
        {intro(["sebagian", "kenaikanmu,", "di", "hari", "gajian"], 20.35, 960)}
        {keyword("KUNCI", 4, 1035, 190)}
      </>)}

      {/* Beat 6 NIKMATI: cangkir santai */}
      {grup(5, <>
        {cangkir(440, 540, 25.7)}
        <div style={{
          position: "absolute", left: 330, top: 740, width: 430, height: 16, background: INK,
          borderRadius: 8, opacity: enterOp(26.2),
        }} />
        {intro(["sisanya,", "silakan"], 25.35, 960)}
        {keyword("NIKMATI", 5, 1035, 140)}
        {sub("tanpa rasa bersalah", 28.4, 1193)}
      </>)}

      {/* Beat 7 BOCORNYA: penutup blueprint, ember retak menetes */}
      {grup(6, <>
        <div style={{
          position: "absolute", left: 470, top: 420, width: 320, height: 360, background: BONE,
          border: `9px solid ${INK}`, borderRadius: "0 0 40px 40px",
          opacity: enterOp(30.6), transform: `translateY(${enterY(30.6)}px)`,
        }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 320, height: 46, background: INK }} />
          <div style={{ position: "absolute", left: 150, top: 46, width: 10, height: 190, background: INK, transform: "rotate(9deg)" }} />
          <div style={{ position: "absolute", left: 196, top: 150, width: 9, height: 130, background: INK, transform: "rotate(-24deg)" }} />
        </div>
        {[0, 1, 2].map((i) => {
          const p = seg(tt(), 31.4 + i * 0.7, 32.6 + i * 0.7);
          return (
            <div key={i} style={{
              position: "absolute", left: 640 + i * 26, top: mix(800, 920, easeInOut(p)),
              width: 30, height: 44, background: INK, borderRadius: "50% 50% 60% 60%",
              opacity: enterOp(31.4 + i * 0.7) * (1 - easeOut(seg(tt(), 32.4 + i * 0.7, 32.7 + i * 0.7))),
            }} />
          );
        })}
        <div style={{ position: "absolute", left: 110, top: 918, width: 140, height: 12, background: INK, opacity: enterOp(30.25) }} />
        {intro(["bukan", "gajinya", "yang", "kurang,"], 30.35, 960)}
        {keyword("BOCORNYA", 6, 1035, 122, ORANGE, true)}
        {sub("yang ikut membesar.", 33.2, 1175)}
      </>)}
    </div>
  );
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 746, view: Scene });

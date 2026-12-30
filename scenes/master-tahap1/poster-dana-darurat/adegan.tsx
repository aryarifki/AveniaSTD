import { film, mix, ramp, useFrame } from "raea";

// Master tahap 1 poster-kinetik (Format 2) jaritangan:
// "Dana Darurat Mulai dari Satu Hari". Adaptasi templat gaya resmi
// scenes/pilot-tahap1/poster-kinetik, topik dan isi berbeda dari pilot.
// 1080x1920, 30fps, 900 frame = 30 detik, 6 beat x 5 detik.
// Tiga warna: putih tulang, hitam, satu oranye jenuh. Satu lingkaran
// oranye jangkar berpindah antar beat lewat arcs dengan anticipation
// menyusut sebelum pindah. Master visual tanpa VO/audio: VO Orus
// digenerate induk, kontrak berkasnya di 00_plan artifact episode.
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

// Keadaan lingkaran jangkar per beat: hook, satu hari, jangan disentuh,
// tiap gajian, menumpuk, dibangun.
const STARTS = [0, 5, 10, 15, 20, 25];
const CIRCLE = [
  { cx: 720, cy: 600, r: 290 },
  { cx: 540, cy: 540, r: 235 },
  { cx: 745, cy: 520, r: 205 },
  { cx: 540, cy: 590, r: 255 },
  { cx: 720, cy: 560, r: 240 },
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
    // Anticipation: menyusut kecil sebelum pindah ke beat berikutnya.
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
      color, opacity: kwOp(start), letterSpacing: -1, whiteSpace: "pre-line",
      fontStyle: italic ? "italic" : "normal",
      fontFamily: italic ? "Georgia, 'Times New Roman', serif" : "Arial, Helvetica, sans-serif",
      transform: `translateY(${kwY(start)}px) scale(${kwScale(start)})`, transformOrigin: "left center",
    }}>{word}</div>
  );
  const grup = (start: number, end: number, anak: any) => (
    <div style={{ position: "absolute", inset: 0, opacity: beatOp(start, end) }}>{anak}</div>
  );

  // Toples dana primitif hitam-putih: badan putih tulang bergaris hitam,
  // tutup hitam, celah koin di tutup. Dibuat sendiri di RAEA.
  const toples = (left: number, top: number, w: number, h: number, start: number, isi: number) => (
    <div style={{
      position: "absolute", left, top, width: w, height: h, background: BONE,
      border: `9px solid ${INK}`, borderRadius: 30, overflow: "hidden",
      opacity: enterOp(start), transform: `translateY(${enterY(start)}px)`,
    }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 54, background: INK }} />
      <div style={{ position: "absolute", left: w / 2 - 70, top: 20, width: 140, height: 13, background: BONE, borderRadius: 7 }} />
      <div style={{
        position: "absolute", left: 0, bottom: 0, width: w,
        height: h * isi * easeInOut(seg(t(), start + 0.5, start + 1.6)), background: INK,
      }} />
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

      {/* 0-5 HOOK: toples kecil di depan lingkaran, cincin target besar kosong */}
      {grup(0, 5, <>
        <div style={{
          position: "absolute", left: 395, top: 275, width: 650, height: 650, borderRadius: "50%",
          border: `7px dashed ${INK}`, opacity: 0.55 * enterOp(0.9),
          transform: `scale(${0.9 + 0.1 * easeOutBack(seg(t(), 0.9, 1.8))})`,
        }} />
        {toples(575, 470, 290, 360, 0.55, 0.16)}
        {koin(665, 330, 110, 1.15)}
        {intro(["dana", "darurat", "tidak", "harus"], 0.35, 1010)}
        {intro(["langsung"], 1.55, 1082)}
        {keyword("BESAR", 2.35, 1158, 190)}
      </>)}

      {/* 5-10 SATU HARI: satu kotak kalender, satu koin */}
      {grup(5, 10, <>
        <div style={{
          position: "absolute", left: 350, top: 330, width: 380, height: 420, background: BONE,
          border: `9px solid ${INK}`, borderRadius: 26, textAlign: "center", color: INK,
          opacity: enterOp(5.7), transform: `translateY(${enterY(5.7)}px)`,
        }}>
          <div style={{ height: 74, background: INK }} />
          <div style={{ marginTop: 42, fontSize: 230, fontWeight: 900, lineHeight: 1 }}>1</div>
        </div>
        {koin(700, 640, 120, 6.6)}
        {intro(["mulai", "saja", "dari", "biaya"], 5.35, 1010)}
        {keyword("SATU HARI", 7.55, 1085, 135)}
      </>)}

      {/* 10-15 JANGAN DISENTUH: toples tertutup, tanda larangan, beat diam */}
      {grup(10, 15, <>
        {toples(590, 420, 310, 380, 10.55, 0.34)}
        <div style={{
          position: "absolute", left: 520, top: 350, width: 450, height: 450, borderRadius: "50%",
          border: `18px solid ${INK}`, opacity: enterOp(11.5),
          transform: `scale(${0.82 + 0.18 * easeOutBack(seg(t(), 11.5, 12.2))})`,
        }}>
          <div style={{
            position: "absolute", left: -20, top: 207, width: 490, height: 18, background: INK,
            transform: "rotate(-45deg)",
          }} />
        </div>
        {intro(["sisihkan", "kecil,", "tapi"], 10.35, 960)}
        {keyword("JANGAN\nDISENTUH", 11.75, 1035, 145)}
      </>)}

      {/* 15-20 TIAP GAJIAN: empat koin stagger masuk ke toples */}
      {grup(15, 20, <>
        {toples(395, 560, 290, 340, 15.55, 0.5)}
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{
            position: "absolute", width: 104, height: 104, borderRadius: "50%",
            background: BONE, border: `8px solid ${INK}`, textAlign: "center",
            fontSize: 40, fontWeight: 900, lineHeight: "90px", color: INK,
            left: mix(150 + i * 190, 488, easeInOut(seg(t(), 16.3 + i * 0.45, 17.4 + i * 0.45))),
            top: mix(360, 455, easeInOut(seg(t(), 16.3 + i * 0.45, 17.4 + i * 0.45)))
              - Math.sin(easeInOut(seg(t(), 16.3 + i * 0.45, 17.4 + i * 0.45)) * Math.PI) * 70,
            opacity: enterOp(15.9 + i * 0.45)
              * (1 - easeOut(seg(t(), 17.25 + i * 0.45, 17.6 + i * 0.45))),
          }}>Rp</div>
        ))}
        {intro(["ulangi"], 15.35, 1010)}
        {keyword("TIAP GAJIAN", 16.15, 1085, 118)}
        <div style={{
          position: "absolute", left: 110, top: 1252, fontSize: 54, fontWeight: 600, color: INK,
          opacity: enterOp(17.6), transform: `translateY(${enterY(17.6)}px)`,
        }}>tanpa menunggu sisa</div>
      </>)}

      {/* 20-25 MENUMPUK: tiga tumpukan koin bertingkat stagger naik */}
      {grup(20, 25, <>
        {[0, 1, 2].map((kolom) => (
          <div key={kolom}>
            {[0, 1, 2, 3, 4, 5].slice(0, 2 + kolom * 2).map((baris) => (
              <div key={baris} style={{
                position: "absolute", left: 250 + kolom * 230, width: 180, height: 42,
                top: 800 - baris * 48, background: baris % 2 === 0 ? INK : BONE,
                border: `7px solid ${INK}`, borderRadius: 21,
                opacity: enterOp(20.7 + kolom * 0.55 + baris * 0.22),
                transform: `translateY(${enterY(20.7 + kolom * 0.55 + baris * 0.22)}px)`,
              }} />
            ))}
          </div>
        ))}
        {intro(["yang", "kecil", "dan", "rutin", "akan"], 20.35, 1010)}
        {keyword("MENUMPUK", 22.35, 1085, 140)}
      </>)}

      {/* 25-30 PENUTUP blueprint: blok bata bertumpuk, kata aksen oranye */}
      {grup(25, 30, <>
        {[0, 1, 2].map((baris) => (
          <div key={baris}>
            {[0, 1].map((kolom) => (
              <div key={kolom} style={{
                position: "absolute", width: 210, height: 84, background: BONE,
                border: `8px solid ${INK}`, borderRadius: 10,
                left: 300 + kolom * 225 + (baris % 2) * 105,
                top: 640 - baris * 98,
                opacity: enterOp(25.7 + baris * 0.5 + kolom * 0.25),
                transform: `translateY(${enterY(25.7 + baris * 0.5 + kolom * 0.25)}px)`,
              }} />
            ))}
          </div>
        ))}
        <div style={{ position: "absolute", left: 110, top: 838, width: 140, height: 12, background: INK, opacity: enterOp(25.25) }} />
        {intro(["tenang", "itu"], 25.35, 878)}
        {keyword("DIBANGUN", 26.35, 958, 145, ORANGE, true)}
        <div style={{
          position: "absolute", left: 110, top: 1150, fontSize: 54, fontWeight: 600, color: INK,
          opacity: ramp(f(), 825, 843), transform: `translateY(${enterY(27.6)}px)`,
        }}>bukan ditunggu.</div>
      </>)}
    </div>
  );
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 900, view: Scene });

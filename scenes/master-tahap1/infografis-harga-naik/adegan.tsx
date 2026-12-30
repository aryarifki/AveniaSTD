import { easeOut, film, mix, ramp, spring, useFrame } from "raea";

// Master tahap 1 infografis-data (Format 4) jaritangan: "Harga Naik, Gaji Diam".
// Adaptasi templat pilot scenes/pilot-tahap1/infografis-data, topik beda:
// inflasi kebutuhan. 1080x1920, 30fps, 900 frame = 30 detik, 6 beat x 5 detik.
// Contoh ilustrasi, bukan data survei: Rp500.000 x 5% = Rp25.000,
// jadi Rp525.000; Rp25.000 x 12 = Rp300.000. VO Orus ditangani induk,
// master visual ini tanpa trek audio.
const BG = "#0c2b26";
const CREAM = "#f5ecd7";
const YELLOW = "#f2c94c";
const CORAL = "#ff7a59";
const MUTED = "rgba(245,236,215,0.68)";
const TEAL = "#1d4a3f";
const TEAL_LIGHT = "#7fb8a6";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOut = (v: number) => {
  const p = clamp01(v);
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
};
const easeBack = (v: number) => {
  const p = clamp01(v);
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
};
const rp = (v: number) =>
  "Rp" + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function Scene() {
  const f = useFrame();
  const t = () => f() / 30;
  const lt = (start: number) => t() - start;

  // Pembungkus segmen pilot: masuk naik + memudar, keluar naik + memudar,
  // tumpang tindih 0,35 detik. Semua nilai waktu WAJIB dihitung di dalam
  // ekspresi JSX (reaktif raea); const di badan komponen membeku frame pertama.
  const segOpacity = (start: number, end: number) => {
    const enter = start === 0 ? 1 : easeOut((t() - start) / 0.35);
    const exit = end >= 30 ? 0 : easeInOut((t() - end) / 0.35);
    return enter * (1 - exit);
  };
  const segTranslate = (start: number, end: number) => {
    const enter = start === 0 ? 1 : easeOut((t() - start) / 0.35);
    const exit = end >= 30 ? 0 : easeInOut((t() - end) / 0.35);
    return `0px ${mix(50, 0, enter) + mix(0, -50, exit)}px`;
  };
  const segStyle = (start: number, end: number) => ({
    position: "absolute" as const,
    inset: 0,
    opacity: segOpacity(start, end),
    translate: segTranslate(start, end),
  });
  // Antisipasi judul: menyusut sedikit lalu membesar menetap (spring).
  const titleScale = (v: number) =>
    mix(0.94, 1, spring(Math.max(0, v - 0.05), { stiffness: 140, damping: 13 }));

  // Beat 1: garis harga naik (11 segmen, stagger) lawan garis gaji datar.
  const hargaSeg = (i: number, start: number, yBase: number, rise: number) => {
    const px = (k: number) => 120 + k * 76;
    const py = (k: number) => yBase - (rise * k) / 11;
    const g = easeOut((lt(start) - 0.7 - i * 0.28) / 0.7);
    return {
      x: px(i), y: py(i),
      len: Math.hypot(px(i + 1) - px(i), py(i + 1) - py(i)) * g,
      ang: (Math.atan2(py(i + 1) - py(i), px(i + 1) - px(i)) * 180) / Math.PI,
    };
  };
  const hargaDot = (i: number) => easeBack((lt(0) - 0.7 - i * 0.28) / 0.5);
  // Beat 5: garis akumulasi 12 batang, tiap langkah Rp25.000.
  const lineSeg = (i: number) => {
    const x1 = 96 + i * 76 + 26, x2 = 96 + (i + 1) * 76 + 26;
    const g1 = easeOut((lt(20) - 0.7 - i * 0.22) / 0.7);
    const g2 = easeOut((lt(20) - 0.7 - (i + 1) * 0.22) / 0.7);
    const y1 = 1280 - ((420 * (i + 1)) / 12) * g1;
    const y2 = 1280 - ((420 * (i + 2)) / 12) * g2;
    return { x1, y1, len: Math.hypot(x2 - x1, y2 - y1),
      ang: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, op: Math.min(g1, g2) };
  };

  const title = {
    position: "absolute" as const,
    left: 80,
    width: 920,
    fontWeight: 900,
    lineHeight: 1.08,
    color: CREAM,
    transformOrigin: "0 0",
  };
  const bigNum = {
    position: "absolute" as const,
    left: 80,
    width: 920,
    textAlign: "center" as const,
    fontWeight: 900,
    color: YELLOW,
    lineHeight: 1,
  };

  return (
    <div style={{ position: "absolute", inset: 0, background: BG, color: CREAM, overflow: "hidden", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", left: 80, top: 140, fontSize: 30, fontWeight: 800, letterSpacing: 5, color: YELLOW }}>
        PSIKOLOGI UANG
      </div>
      <div style={{ position: "absolute", left: 80, top: 1570, width: 920, textAlign: "center", fontSize: 28, color: MUTED }}>
        Contoh ilustrasi, bukan data survei
      </div>

      {t() >= 0 && t() < 5.35 && (
        <div style={segStyle(0, 5)}>
          <div style={{ ...title, top: 205, fontSize: 88, scale: `${titleScale(lt(0))}` }}>
            Harga naik<br />pelan-pelan,<br /><span style={{ color: YELLOW }}>gajimu diam.</span>
          </div>
          {/* kolom area di bawah garis harga, tumbuh berjenjang */}
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: 90 + i * 76, bottom: 1920 - 1200, width: 60,
              height: ((480 * i) / 11) * easeOut((lt(0) - 0.7 - i * 0.28) / 0.7),
              borderRadius: "8px 8px 0 0", background: "rgba(255,122,89,0.5)",
            }} />
          ))}
          {/* garis gaji datar */}
          <div style={{ position: "absolute", left: 120, top: 1196, width: 836 * easeOut((lt(0) - 0.6) / 3.4), height: 10, borderRadius: 5, background: TEAL_LIGHT }} />
          {/* garis harga naik, segmen berjenjang */}
          {Array.from({ length: 11 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: hargaSeg(i, 0, 1200, 480).x, top: hargaSeg(i, 0, 1200, 480).y - 5,
              width: hargaSeg(i, 0, 1200, 480).len, height: 14,
              borderRadius: 5, background: CORAL, transform: `rotate(${hargaSeg(i, 0, 1200, 480).ang}deg)`,
              transformOrigin: "0 50%",
            }} />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: 120 + i * 76 - 13, top: 1200 - (480 * i) / 11 - 13,
              width: 26, height: 26, borderRadius: 13, background: YELLOW,
              scale: `${Math.max(0, hargaDot(i))}`,
            }} />
          ))}
          <div style={{ position: "absolute", left: 790, top: 640, width: 210, fontSize: 48, fontWeight: 900, color: CORAL, opacity: ramp(f(), 112, 130) }}>
            harga
          </div>
          <div style={{ position: "absolute", left: 790, top: 1240, width: 210, fontSize: 48, fontWeight: 900, color: TEAL_LIGHT, opacity: ramp(f(), 112, 130) }}>
            gaji
          </div>
          <div style={{ position: "absolute", left: 80, top: 1330, width: 920, textAlign: "center", fontSize: 42, fontWeight: 700, color: MUTED, opacity: ramp(f(), 116, 134) }}>
            yang satu bergerak, yang satu diam
          </div>
        </div>
      )}

      {t() >= 5 && t() < 10.35 && (
        <div style={segStyle(5, 10)}>
          <div style={{ ...title, top: 205, fontSize: 88, scale: `${titleScale(lt(5))}` }}>
            Contohnya, belanja<br /><span style={{ color: CORAL }}>sebulan.</span>
          </div>
          <div style={{ ...bigNum, top: 445, fontSize: 128 }}>
            {rp(500000 * easeOut((lt(5) - 0.6) / 3.4))}
          </div>
          {/* batang acuan belanja, antisipasi menyusut lalu tumbuh */}
          <div style={{
            position: "absolute", left: 410, bottom: 1920 - 1290, width: 260,
            height: 460 * easeBack((lt(5) - 0.8) / 3.0),
            borderRadius: "16px 16px 0 0", background: TEAL_LIGHT,
          }} />
          <div style={{ position: "absolute", left: 80, top: 1294, width: 920, height: 4, background: MUTED }} />
          <div style={{ position: "absolute", left: 80, top: 1340, width: 920, textAlign: "center", fontSize: 46, fontWeight: 800, color: CREAM, opacity: ramp(f(), 150 + 108, 150 + 128) }}>
            belanja sebulan
          </div>
        </div>
      )}

      {t() >= 10 && t() < 15.35 && (
        <div style={segStyle(10, 15)}>
          <div style={{ ...title, top: 205, fontSize: 92, scale: `${titleScale(lt(10))}` }}>
            Naik <span style={{ color: CORAL }}>5%</span> saja.
          </div>
          <div style={{ ...bigNum, top: 330, fontSize: 124 }}>
            {rp(500000 + 25000 * easeOut((lt(10) - 0.8) / 3.2))}
          </div>
          {/* dua batang skala jujur: 500.000 = 400px, 525.000 = 420px */}
          <div style={{ position: "absolute", left: 150, top: 790, width: 320, textAlign: "center", fontSize: 46, fontWeight: 900, color: TEAL_LIGHT, opacity: ramp(f(), 300 + 40, 300 + 60) }}>
            Rp500.000
          </div>
          <div style={{ position: "absolute", left: 210, bottom: 1920 - 1290, width: 200, height: 400 * easeBack((lt(10) - 0.7) / 1.6), borderRadius: "14px 14px 0 0", background: TEAL_LIGHT }} />
          <div style={{ position: "absolute", left: 610, top: 770, width: 320, textAlign: "center", fontSize: 46, fontWeight: 900, color: YELLOW, opacity: ramp(f(), 300 + 80, 300 + 100) }}>
            Rp525.000
          </div>
          <div style={{ position: "absolute", left: 670, bottom: 1920 - 1290, width: 200, height: 400 * easeBack((lt(10) - 0.9) / 1.6), borderRadius: "14px 14px 0 0", background: TEAL_LIGHT }} />
          {/* ujung selisih coral 20px, sebanding 25.000 dari 525.000 */}
          <div style={{ position: "absolute", left: 670, bottom: 1920 - 890, width: 200, height: 20 * easeOut((lt(10) - 2.7) / 0.9), borderRadius: "14px 14px 0 0", background: CORAL }} />
          <div style={{
            position: "absolute", left: 790, top: 700, width: 170, height: 62, borderRadius: 31,
            background: CORAL, color: "#3d1408", textAlign: "center", lineHeight: "62px",
            fontSize: 40, fontWeight: 900, opacity: ramp(f(), 300 + 100, 300 + 118),
            scale: `${mix(0.85, 1, spring(Math.max(0, lt(10) - 3.35), { stiffness: 150, damping: 12 }))}`,
          }}>
            +5%
          </div>
          <div style={{ position: "absolute", left: 80, top: 1294, width: 920, height: 4, background: MUTED }} />
          <div style={{ position: "absolute", left: 80, top: 1375, width: 920, textAlign: "center", fontSize: 48, fontWeight: 800, color: CREAM, opacity: ramp(f(), 300 + 118, 300 + 136) }}>
            500.000 x 1,05 = 525.000
          </div>
        </div>
      )}

      {t() >= 15 && t() < 20.35 && (
        <div style={segStyle(15, 20)}>
          <div style={{ ...title, top: 205, fontSize: 88, scale: `${titleScale(lt(15))}` }}>
            Selisihnya<br /><span style={{ color: CORAL }}>tiap bulan.</span>
          </div>
          <div style={{ ...bigNum, top: 445, fontSize: 132, color: CORAL }}>
            {rp(25000 * easeOut((lt(15) - 0.6) / 3.4))}
          </div>
          {/* batang mendatar skala jujur: 500 dari 525 = 876px, 25 = 44px */}
          <div style={{ position: "absolute", left: 80, top: 880, width: 876 * easeOut((lt(15) - 0.8) / 2.6), height: 110, borderRadius: "16px 0 0 16px", background: TEAL_LIGHT }} />
          <div style={{ position: "absolute", left: 956, top: 880, width: 44 * easeBack((lt(15) - 3.0) / 0.8), height: 110, borderRadius: "0 16px 16px 0", background: CORAL }} />
          {/* kurung penunjuk irisan selisih */}
          <div style={{ position: "absolute", left: 956, top: 796, width: 44, height: 6, background: CORAL, opacity: ramp(f(), 450 + 105, 450 + 122) }} />
          <div style={{ position: "absolute", left: 976, top: 802, width: 4, height: 68, background: CORAL, opacity: ramp(f(), 450 + 105, 450 + 122) }} />
          <div style={{ position: "absolute", left: 700, top: 1010, width: 300, textAlign: "right", fontSize: 46, fontWeight: 900, color: CORAL, opacity: ramp(f(), 450 + 108, 450 + 126) }}>
            +Rp25.000
          </div>
          <div style={{ position: "absolute", left: 80, top: 1010, width: 500, fontSize: 46, fontWeight: 900, color: TEAL_LIGHT, opacity: ramp(f(), 450 + 60, 450 + 80) }}>
            Rp500.000
          </div>
          <div style={{ position: "absolute", left: 80, top: 1240, width: 920, textAlign: "center", fontSize: 48, fontWeight: 800, color: CREAM, opacity: ramp(f(), 450 + 120, 450 + 138) }}>
            525.000 - 500.000 = 25.000
          </div>
        </div>
      )}

      {t() >= 20 && t() < 25.35 && (
        <div style={segStyle(20, 25)}>
          <div style={{ ...title, top: 205, fontSize: 88, scale: `${titleScale(lt(20))}` }}>
            Setahun ikut<br /><span style={{ color: CORAL }}>berpindah.</span>
          </div>
          <div style={{ ...bigNum, top: 445, fontSize: 124 }}>
            {rp(300000 * easeOut((lt(20) - 0.6) / 3.6))}
          </div>
          {/* 12 batang akumulasi, tiap langkah Rp25.000 */}
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: 96 + i * 76, bottom: 1920 - 1280, width: 52,
              height: ((420 * (i + 1)) / 12) * easeBack((lt(20) - 0.7 - i * 0.22) / 0.7),
              borderRadius: "8px 8px 0 0", background: i === 11 ? YELLOW : TEAL_LIGHT,
            }} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: lineSeg(i).x1, top: lineSeg(i).y1 - 3,
              width: lineSeg(i).len, height: 7,
              borderRadius: 4, background: CORAL, transform: `rotate(${lineSeg(i).ang}deg)`,
              transformOrigin: "0 50%", opacity: lineSeg(i).op,
            }} />
          ))}
          <div style={{ position: "absolute", left: 80, top: 1284, width: 920, height: 4, background: MUTED }} />
          <div style={{ position: "absolute", left: 80, top: 1312, fontSize: 34, fontWeight: 700, color: MUTED }}>bulan 1</div>
          <div style={{ position: "absolute", right: 80, top: 1312, fontSize: 34, fontWeight: 700, color: MUTED }}>bulan 12</div>
          <div style={{ position: "absolute", left: 80, top: 1405, width: 920, textAlign: "center", fontSize: 48, fontWeight: 800, color: CREAM, opacity: ramp(f(), 600 + 122, 600 + 140) }}>
            12 x Rp25.000 = Rp300.000
          </div>
        </div>
      )}

      {t() >= 25 && t() < 30 && (
        <div style={segStyle(25, 30)}>
          <div style={{ ...title, top: 250, fontSize: 96, scale: `${titleScale(lt(25))}` }}>
            Sadari <span style={{ color: YELLOW }}>polanya.</span>
          </div>
          <div style={{ ...title, top: 375, fontSize: 84, scale: `${titleScale(Math.max(0, lt(25) - 0.35))}` }}>
            Atur ulang prioritasmu.
          </div>
          {/* kolom area rekap di bawah garis harga */}
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: 90 + i * 76, bottom: 1920 - 1050, width: 60,
              height: ((340 * i) / 11) * easeOut((lt(25) - 0.7 - i * 0.28) / 0.7),
              borderRadius: "8px 8px 0 0", background: "rgba(255,122,89,0.5)",
            }} />
          ))}
          {/* rekap dua garis skala kecil */}
          <div style={{ position: "absolute", left: 120, top: 1046, width: 836 * easeOut((lt(25) - 0.7) / 3.2), height: 10, borderRadius: 5, background: TEAL_LIGHT }} />
          {Array.from({ length: 11 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: hargaSeg(i, 25, 1050, 340).x, top: hargaSeg(i, 25, 1050, 340).y - 5,
              width: hargaSeg(i, 25, 1050, 340).len, height: 14,
              borderRadius: 5, background: CORAL, transform: `rotate(${hargaSeg(i, 25, 1050, 340).ang}deg)`,
              transformOrigin: "0 50%",
            }} />
          ))}
          <div style={{ position: "absolute", left: 790, top: 640, width: 210, fontSize: 48, fontWeight: 900, color: CORAL, opacity: ramp(f(), 750 + 105, 750 + 125) }}>
            harga
          </div>
          <div style={{ position: "absolute", left: 790, top: 1090, width: 210, fontSize: 48, fontWeight: 900, color: TEAL_LIGHT, opacity: ramp(f(), 750 + 105, 750 + 125) }}>
            gaji
          </div>
          <div style={{
            position: "absolute", left: 190, top: 1240, width: 700, height: 94, borderRadius: 47,
            background: YELLOW, color: "#4a3605", textAlign: "center", lineHeight: "94px",
            fontSize: 44, fontWeight: 900,
            opacity: ramp(f(), 750 + 112, 750 + 130),
            scale: `${mix(0.9, 1, spring(Math.max(0, lt(25) - 3.75), { stiffness: 150, damping: 12 }))}`,
          }}>
            Rp25.000 x 12 = Rp300.000
          </div>
        </div>
      )}
    </div>
  );
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 900, view: Scene });

import { easeOut, film, mix, ramp, spring, useFrame } from "raea";

// Pilot Infografis Data AveniaSTD: infografis data dinamis, tanpa VO/audio.
// 1080x1920, 30fps, 900 frame = 30 detik. Data contoh ilustrasi:
// Rp20.000/hari x 20 hari = Rp400.000/bulan x 12 = Rp4.800.000/tahun.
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

  // Pembungkus segmen: masuk naik + memudar, keluar naik + memudar,
  // tumpang tindih 0,35 detik dengan segmen berikutnya.
  // Semua nilai waktu WAJIB dihitung di dalam ekspresi JSX (reaktif raea);
  // const di badan komponen membeku pada frame pertama.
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
  const coinP = (i: number) => easeInOut((lt(0) - 0.9 - i * 0.38) / 0.9);
  const coinX0 = (i: number) => (i % 2 === 0 ? 130 + i * 30 : 860 - i * 30);
  const coinY0 = (i: number) => 700 + (i % 3) * 60;
  const layerP = (i: number) => easeOut((lt(17) - 0.7 - i * 0.3) / 0.5);
  const amount4 = () =>
    400000 * Array.from({ length: 12 }, (_, i) => layerP(i)).reduce((a, b) => a + b, 0);
  const barB = () =>
    lt(23) < 2.0 ? 320 * easeBack((lt(23) - 1.1) / 0.6)
    : lt(23) < 2.2 ? mix(320, 345, easeInOut((lt(23) - 2.0) / 0.2))
    : mix(345, 160, easeInOut((lt(23) - 2.2) / 2.0));
  const lineSeg = (i: number) => {
    const x1 = 96 + i * 76 + 26, x2 = 96 + (i + 1) * 76 + 26;
    const g1 = easeOut((lt(11) - 0.7 - i * 0.18) / 0.7);
    const g2 = easeOut((lt(11) - 0.7 - (i + 1) * 0.18) / 0.7);
    const y1 = 1240 - ((500 * (i + 1)) / 12) * g1;
    const y2 = 1240 - ((500 * (i + 2)) / 12) * g2;
    return { x1, y1, len: Math.hypot(x2 - x1, y2 - y1),
      ang: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, op: Math.min(g1, g2) };
  };
  const curveSeg = (i: number) => {
    const px = (k: number) => 110 + k * 86;
    const py = (k: number) => 800 - 250 * (1 - Math.exp(-k / 3.0));
    return { x: px(i), y: py(i),
      len: Math.hypot(px(i + 1) - px(i), py(i + 1) - py(i)) * easeInOut((lt(23) - 0.6 - i * 0.2) / 0.5),
      ang: (Math.atan2(py(i + 1) - py(i), px(i + 1) - px(i)) * 180) / Math.PI };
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
          <div style={{ ...title, top: 205, fontSize: 92, scale: `${titleScale(lt(0))}` }}>
            Jajan Rp20 ribu<br /><span style={{ color: CORAL }}>terasa kecil?</span>
          </div>
          <div style={{ ...bigNum, top: 465, fontSize: 132 }}>
            {rp(20000 * easeOut((lt(0) - 0.6) / 3.0))}
          </div>
          <div style={{ position: "absolute", left: 80, top: 620, width: 920, textAlign: "center", fontSize: 44, fontWeight: 700, color: MUTED, opacity: ramp(f(), 82, 102) }}>
            per hari
          </div>
          {/* gelas primitif */}
          <div style={{ position: "absolute", left: 370, top: 800, width: 340, height: 470, border: `10px solid ${CREAM}`, borderRadius: "24px 24px 64px 64px", overflow: "hidden", background: "rgba(245,236,215,0.06)" }}>
            <div style={{ position: "absolute", left: 0, bottom: 0, width: 340, height: 40 + 270 * easeOut((lt(0) - 1.2) / 2.8), background: CORAL, opacity: 0.9 }} />
          </div>
          <div style={{ position: "absolute", left: 585, top: 690, width: 26, height: 300, borderRadius: 13, background: YELLOW, transform: "rotate(18deg)", transformOrigin: "50% 100%" }} />
          {/* koin melengkung masuk gelas, berjenjang */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{
                position: "absolute", width: 74, height: 74, borderRadius: 37,
                left: mix(coinX0(i), 503, coinP(i)),
                top: mix(coinY0(i), 770, coinP(i)) - Math.sin(coinP(i) * Math.PI) * 190 + (lt(0) > 0.75 + i * 0.38 && coinP(i) === 0 ? 12 : 0),
                background: YELLOW, border: "5px solid #c9962e", color: "#7a5510",
                fontSize: 28, fontWeight: 900, textAlign: "center", lineHeight: "64px",
                opacity: coinP(i) >= 1 ? 0 : ramp(f(), 18 + i * 11, 30 + i * 11),
                scale: `${coinP(i) > 0 && coinP(i) < 1 ? 1 - Math.sin(coinP(i) * Math.PI) * 0.15 : 1}`,
              }}>Rp</div>
            ))}
          <div style={{ position: "absolute", left: 80, top: 1330, width: 920, textAlign: "center", fontSize: 42, fontWeight: 700, color: MUTED, opacity: ramp(f(), 95, 120) }}>
            satu gelas, satu hari
          </div>
        </div>
      )}

      {t() >= 5 && t() < 11.35 && (
        <div style={segStyle(5, 11)}>
          <div style={{ ...title, top: 205, fontSize: 90, scale: `${titleScale(lt(5))}` }}>
            20 hari sebulan
          </div>
          <div style={{ position: "absolute", left: 80, top: 320, fontSize: 46, fontWeight: 800, color: CORAL }}>
            x Rp20.000 per hari
          </div>
          <div style={{ ...bigNum, top: 430, fontSize: 128 }}>
            {rp(400000 * easeOut((lt(5) - 0.6) / 4.4))}
          </div>
          {/* 20 batang hari, muncul berjenjang */}
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: 80 + i * 46, bottom: 1920 - 1080, width: 32,
              height: 300 * easeBack((lt(5) - 0.7 - i * 0.13) / 0.6),
              borderRadius: "8px 8px 0 0", background: i === 19 ? CORAL : TEAL_LIGHT,
            }} />
          ))}
          <div style={{ position: "absolute", left: 80, top: 1084, width: 920, height: 4, background: MUTED }} />
          <div style={{ position: "absolute", left: 80, top: 1110, fontSize: 34, fontWeight: 700, color: MUTED }}>hari ke-1</div>
          <div style={{ position: "absolute", right: 80, top: 1110, fontSize: 34, fontWeight: 700, color: MUTED }}>hari ke-20</div>
          <div style={{ position: "absolute", left: 80, top: 1215, fontSize: 40, fontWeight: 800, color: CREAM }}>total 1 bulan</div>
          <div style={{ position: "absolute", left: 80, top: 1280, width: 920, height: 64, borderRadius: 32, background: TEAL }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 920 * easeOut((lt(5) - 0.6) / 4.4), height: 64, borderRadius: 32, background: YELLOW, color: "#4a3605", fontSize: 38, fontWeight: 900, textAlign: "right", lineHeight: "64px", paddingRight: 28, overflow: "hidden" }}>
              <span style={{ opacity: ramp(f(), 150 + 138, 150 + 152) }}>Rp400.000</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 80, top: 1405, width: 920, textAlign: "center", fontSize: 48, fontWeight: 800, color: CREAM, opacity: ramp(f(), 150 + 142, 150 + 158) }}>
            20 x Rp20.000 = Rp400.000
          </div>
        </div>
      )}

      {t() >= 11 && t() < 17.35 && (
        <div style={segStyle(11, 17)}>
          <div style={{ ...title, top: 205, fontSize: 90, scale: `${titleScale(lt(11))}` }}>
            Setahun: <span style={{ color: CORAL }}>Rp4,8 juta.</span>
          </div>
          <div style={{ position: "absolute", left: 80, top: 320, fontSize: 46, fontWeight: 800, color: CORAL }}>
            12 bulan x Rp400.000
          </div>
          <div style={{ ...bigNum, top: 425, fontSize: 124 }}>
            {rp(4800000 * easeOut((lt(11) - 0.6) / 4.4))}
          </div>
          <div style={{ position: "absolute", left: 80, top: 650, fontSize: 34, fontWeight: 700, color: MUTED }}>
            akumulasi tiap bulan
          </div>
          {/* 12 batang akumulasi bulan */}
          {Array.from({ length: 12 }, (_, i) => (
              <div key={i} style={{
                position: "absolute", left: 96 + i * 76, bottom: 1920 - 1240, width: 52,
                height: ((500 * (i + 1)) / 12) * easeBack((lt(11) - 0.7 - i * 0.18) / 0.7),
                borderRadius: "8px 8px 0 0", background: i === 11 ? YELLOW : TEAL_LIGHT,
              }} />
            ))}
          {/* garis akumulasi menghubungkan puncak batang */}
          {Array.from({ length: 11 }, (_, i) => (
              <div key={i} style={{
                position: "absolute", left: lineSeg(i).x1, top: lineSeg(i).y1 - 3,
                width: lineSeg(i).len, height: 7,
                borderRadius: 4, background: CORAL, transform: `rotate(${lineSeg(i).ang}deg)`,
                transformOrigin: "0 50%", opacity: lineSeg(i).op,
              }} />
            ))}
          <div style={{ position: "absolute", left: 80, top: 1244, width: 920, height: 4, background: MUTED }} />
          <div style={{ position: "absolute", left: 80, top: 1272, fontSize: 34, fontWeight: 700, color: MUTED }}>bulan 1</div>
          <div style={{ position: "absolute", right: 80, top: 1272, fontSize: 34, fontWeight: 700, color: MUTED }}>bulan 12</div>
          <div style={{ position: "absolute", left: 80, top: 1375, width: 920, textAlign: "center", fontSize: 48, fontWeight: 800, color: CREAM, opacity: ramp(f(), 330 + 145, 330 + 160) }}>
            12 x Rp400.000 = Rp4.800.000
          </div>
        </div>
      )}

      {t() >= 17 && t() < 23.35 && (
        <div style={segStyle(17, 23)}>
          <div style={{ ...title, top: 205, fontSize: 90, scale: `${titleScale(lt(17))}` }}>
            Dialihkan,<br /><span style={{ color: YELLOW }}>jadi dana darurat.</span>
          </div>
          <div style={{ position: "absolute", left: 80, top: 445, fontSize: 46, fontWeight: 800, color: CORAL }}>
            Rp400.000 tiap bulan
          </div>
          {/* toples primitif, 12 lapisan terisi berjenjang */}
          <div style={{ position: "absolute", left: 300, top: 545, width: 480, height: 46, borderRadius: 23, background: CORAL }} />
          <div style={{ position: "absolute", left: 320, top: 600, width: 440, height: 630, border: `10px solid ${CREAM}`, borderRadius: 40, overflow: "hidden", background: "rgba(245,236,215,0.06)" }}>
            {Array.from({ length: 12 }, (_, i) => (
                <div key={i} style={{
                  position: "absolute", left: 16, width: 388, height: 43,
                  bottom: 16 + i * 49 + mix(70, 0, layerP(i)),
                  borderRadius: 10, opacity: layerP(i),
                  background: i === 11 ? CORAL : i % 2 === 0 ? YELLOW : "#d9a93f",
                }} />
              ))}
          </div>
          <div style={{ position: "absolute", left: 270, top: 855, width: 540, height: 88, borderRadius: 44, background: BG, border: `4px solid ${CREAM}`, textAlign: "center", lineHeight: "80px", fontSize: 50, fontWeight: 900, letterSpacing: 3, color: CREAM, opacity: ramp(f(), 510 + 60, 510 + 85) }}>
            DANA DARURAT
          </div>
          <div style={{ ...bigNum, top: 1285, fontSize: 92 }}>
            {rp(amount4())}
          </div>
          <div style={{ position: "absolute", left: 80, top: 1405, width: 920, textAlign: "center", fontSize: 42, fontWeight: 700, color: MUTED }}>
            terkumpul dalam setahun
          </div>
        </div>
      )}

      {t() >= 23 && t() < 30 && (
        <div style={segStyle(23, 30)}>
          <div style={{ ...title, top: 205, fontSize: 78, scale: `${titleScale(lt(23))}` }}>
            Bukan berhenti jajan.
          </div>
          <div style={{ ...title, top: 305, fontSize: 96, color: YELLOW, scale: `${titleScale(Math.max(0, lt(23) - 0.35))}` }}>
            Sadari polanya.
          </div>
          <div style={{ position: "absolute", left: 80, top: 455, fontSize: 36, fontWeight: 700, color: MUTED }}>
            pengeluaran yang melandai
          </div>
          {/* kurva melandai, segmen garis berjenjang */}
          {Array.from({ length: 10 }, (_, i) => (
              <div key={i} style={{
                position: "absolute", left: curveSeg(i).x, top: curveSeg(i).y - 4,
                width: curveSeg(i).len, height: 10,
                borderRadius: 4, background: TEAL_LIGHT, transform: `rotate(${curveSeg(i).ang}deg)`,
                transformOrigin: "0 50%",
              }} />
            ))}
          <div style={{ position: "absolute", left: 80, top: 824, width: 920, height: 4, background: MUTED }} />
          {/* batang jajan mengecil separuh */}
          <div style={{ position: "absolute", left: 170, top: 895, width: 300, textAlign: "center", fontSize: 42, fontWeight: 900, color: CORAL, opacity: ramp(f(), 690 + 30, 690 + 50) }}>
            Rp20.000/hari
          </div>
          <div style={{ position: "absolute", left: 220, bottom: 1920 - 1290, width: 200, height: 320 * easeBack((lt(23) - 0.9) / 0.6), borderRadius: "14px 14px 0 0", background: CORAL }} />
          <div style={{
            position: "absolute", left: 610, width: 300, textAlign: "center", fontSize: 42, fontWeight: 900, color: YELLOW,
            top: 1290 - barB() - 65,
            opacity: ramp(f(), 690 + 55, 690 + 75),
          }}>
            Rp10.000/hari
          </div>
          <div style={{
            position: "absolute", left: 660, bottom: 1920 - 1290, width: 200,
            height: barB(),
            borderRadius: "14px 14px 0 0", background: YELLOW,
          }} />
          <div style={{ position: "absolute", left: 80, top: 1294, width: 920, height: 4, background: MUTED }} />
          <div style={{ position: "absolute", left: 170, top: 1320, width: 300, textAlign: "center", fontSize: 36, fontWeight: 700, color: MUTED }}>sebelum</div>
          <div style={{ position: "absolute", left: 610, top: 1320, width: 300, textAlign: "center", fontSize: 36, fontWeight: 700, color: MUTED }}>separuhnya</div>
          <div style={{
            position: "absolute", left: 190, top: 1425, width: 700, height: 94, borderRadius: 47,
            background: YELLOW, color: "#4a3605", textAlign: "center", lineHeight: "94px",
            fontSize: 46, fontWeight: 900,
            opacity: ramp(f(), 690 + 132, 690 + 147),
            scale: `${mix(0.9, 1, spring(Math.max(0, lt(23) - 4.4), { stiffness: 150, damping: 12 }))}`,
          }}>
            Simpan buat akhir bulan.
          </div>
        </div>
      )}
    </div>
  );
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 900, view: Scene });

import { film, mix, ramp, useFrame } from "raea";

// Adegan contoh AveniaSTD, berdasar uji raea 30 Des 2026 (gaya Anatomi Pasar).
// 1920x1080, 30fps, 90 frame = 3 detik. Bukan pilot episode.
const CANDLES = [0.72,0.78,0.74,0.80,0.76,0.82,0.79,0.75,0.77,0.71,0.74,0.69,0.72,0.66,0.69,0.63,0.66,0.60,0.63,0.57,0.60,0.54,0.57,0.51,0.54,0.48,0.50,0.44];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const fmt = (v: number) => v.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function Scene() {
  const f = useFrame();
  const t = () => f() / 30;
  const head = () => ease(t() / 0.8);
  const count = () => ease((t() - 0.5) / 2.0);
  const ihsg = () => 5173.86 + (5120.60 - 5173.86) * count();
  const scan = () => ((t() * 220) % 1760) + 80;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#071826", color: "#f4f7fa", overflow: "hidden" }}>
      {Array.from({ length: 17 }, (_, i) => (
        <div style={{ position: "absolute", left: i * 120, top: 0, width: 1, height: 1080, background: "rgba(56,189,248,0.10)" }} />
      ))}
      <div style={{ position: "absolute", left: scan(), top: 0, width: 2, height: 1080, background: "rgba(251,191,36,0.18)" }} />
      <div style={{ position: "absolute", left: 120, top: 56, fontSize: 34, fontWeight: 800, letterSpacing: 4, color: "#fbbf24" }}>SESI TERAKHIR 2026</div>
      <div style={{ position: "absolute", right: 120, top: 56, fontSize: 30, fontWeight: 700, letterSpacing: 3, color: "rgba(244,247,250,0.75)" }}>ANATOMI PASAR</div>
      <div style={{ position: "absolute", left: 120, top: 130, fontSize: 118, fontWeight: 900, lineHeight: 1.02, opacity: head(), translate: `${mix(-70, 0, head())}px 0px` }}>
        IHSG TURUN<br /><span style={{ color: "#f87171" }}>SENDIRIAN</span>
      </div>
      <div style={{ position: "absolute", right: 120, top: 150, textAlign: "right", opacity: ramp(f(), 12, 30) }}>
        <div style={{ fontSize: 150, fontWeight: 900, color: "#38bdf8" }}>{fmt(ihsg())}</div>
        <div style={{ fontSize: 54, fontWeight: 800, color: "#f87171" }}>-1,03% hari ini</div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 430, width: 1680, height: 360, background: "rgba(2,12,22,0.72)", borderRadius: 24, border: "2px solid rgba(56,189,248,0.35)" }}>
        {CANDLES.map((v, i) => {
          const grow = () => ease((t() - 0.6 - i * 0.04) / 0.6);
          const down = i % 3 !== 1;
          const h = 60 + v * 220;
          return <div style={{ position: "absolute", left: 50 + i * 57, bottom: 40, width: 34, height: h * grow(), borderRadius: 6, background: down ? "#ef4444" : "#22c55e", opacity: 0.92 }} />;
        })}
        <div style={{ position: "absolute", left: 40, top: 24, fontSize: 32, fontWeight: 700, color: "rgba(244,247,250,0.8)" }}>Mayoritas Asia menguat, Jakarta merah</div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 850, fontSize: 40, fontWeight: 800 }}>
        <span style={{ color: "#f87171" }}>532 melemah</span>
        <span style={{ color: "rgba(244,247,250,0.65)" }}>  lawan  </span>
        <span style={{ color: "#4ade80" }}>168 menguat</span>
      </div>
      <div style={{ position: "absolute", right: 120, top: 900, fontSize: 42, fontWeight: 800, color: "#fbbf24", textAlign: "right" }}>
        Asing justru beli bersih<br />Rp525,95 miliar
      </div>
    </div>
  );
}

export default film({ width: 1920, height: 1080, fps: 30, frames: 90, view: Scene });

import { easeOut, film, mix, ramp, spring, useFrame } from "raea";

// Siap unggah infografis-data jaritangan: "Langganan Kecil, Tagihan Besar".
// Adaptasi scenes/master-tahap1/infografis-harga-naik. 1080x1920 30fps 617 frame.
// Timing piecewise dari alignment VO Orus (awal kalimat frame
// 0/94/190/294/421/509), kata kunci frame 0/139/259/342/421/517.
// Contoh ilustrasi: 4 x Rp50rb = Rp200rb/bln; x12 = Rp2,4jt/thn.
// Tanpa caption karaoke/kalimat berjalan.
const BG = "#0c2b26";
const CREAM = "#f5ecd7";
const YELLOW = "#f2c94c";
const CORAL = "#ff7a59";
const MUTED = "rgba(245,236,215,0.68)";
const TEAL = "#1d4a3f";
const TEAL_LIGHT = "#7fb8a6";
const S = [0, 94, 190, 294, 421, 509, 617].map((v) => v / 30);
const KW = [0, 139, 259, 342, 421, 517].map((v) => v / 30);
const CARDS = ["VIDEO", "MUSIK", "GAME", "APLIKASI"];
const CARD_COLORS = [CORAL, YELLOW, TEAL_LIGHT, "#e8a2c0"];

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

function Scene() {
  const f = useFrame();
  const t = () => f() / 30;
  const lt = (i: number) => t() - S[i];
  const segOpacity = (i: number) => {
    const enter = i === 0 ? 1 : easeOut((t() - S[i]) / 0.3);
    const exit = i === 5 ? 0 : easeInOut((t() - S[i + 1]) / 0.3);
    return enter * (1 - exit);
  };
  const segStyle = (i: number) => ({
    position: "absolute" as const,
    inset: 0,
    opacity: segOpacity(i),
    translate: `0px ${mix(46, 0, i === 0 ? 1 : easeOut((t() - S[i]) / 0.3)) + mix(0, -46, i === 5 ? 0 : easeInOut((t() - S[i + 1]) / 0.3))}px`,
  });
  const titleScale = (v: number) =>
    mix(0.94, 1, spring(Math.max(0, v - 0.03), { stiffness: 140, damping: 13 }));
  const bob = (ph: number) => Math.sin(t() * 2.2 + ph) * 5;

  const title = {
    position: "absolute" as const, left: 80, width: 920, fontWeight: 900,
    lineHeight: 1.08, color: CREAM, transformOrigin: "0 0",
  };
  const bigNum = {
    position: "absolute" as const, left: 80, width: 920,
    textAlign: "center" as const, fontWeight: 900, color: YELLOW, lineHeight: 1,
  };
  // kartu langganan 2x2
  const card = (i: number, opts: { price?: boolean; dim?: boolean; ring?: number; badge?: string; drop?: number }) => {
    const x = i % 2 === 0 ? 100 : 560;
    const y = i < 2 ? 780 : 1110;
    return (
      <div key={i} style={{
        position: "absolute", left: x, top: y + (opts.drop ?? 0), width: 420, height: 280,
        borderRadius: 28, background: TEAL, overflow: "hidden",
        opacity: opts.dim ? 0.38 : 1,
        outline: opts.ring ? `8px solid ${opts.ring === 2 ? TEAL_LIGHT : YELLOW}` : "none",
        translate: `0px ${bob(i * 1.7)}px`,
      }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 420, height: 26, background: CARD_COLORS[i] }} />
        <div style={{
          position: "absolute", left: 36, top: 58, width: 92, height: 92, borderRadius: 46,
          background: CARD_COLORS[i], scale: `${0.9 + 0.1 * Math.sin(t() * 3 + i)}`,
        }} />
        <div style={{ position: "absolute", left: 150, top: 82, fontSize: i === 3 ? 40 : 50, fontWeight: 900, color: CREAM }}>
          {CARDS[i]}
        </div>
        {opts.price && (
          <div style={{ position: "absolute", left: 36, top: 185, fontSize: 56, fontWeight: 900, color: YELLOW }}>
            Rp50rb<span style={{ fontSize: 34, color: MUTED }}> / bulan</span>
          </div>
        )}
        {opts.badge && (
          <div style={{
            position: "absolute", right: 20, top: 46, width: 66, height: 66, borderRadius: 33,
            background: CORAL, color: "#14201c",
            textAlign: "center", lineHeight: "66px", fontSize: 42, fontWeight: 900,
          }}>{opts.badge}</div>
        )}
      </div>
    );
  };
  const cardIn = (i: number, seg: number, delay: number) =>
    easeBack((lt(seg) - delay - i * 0.32) / 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, background: BG, color: CREAM, overflow: "hidden", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", left: 80, top: 140, fontSize: 30, fontWeight: 800, letterSpacing: 5, color: YELLOW }}>
        PSIKOLOGI UANG
      </div>
      <div style={{ position: "absolute", left: 80, top: 1570, width: 920, textAlign: "center", fontSize: 30, color: MUTED }}>
        Contoh ilustrasi
      </div>

      {t() < S[1] + 0.3 && (
        <div style={segStyle(0)}>
          <div style={{ ...bigNum, top: 215, fontSize: 210, scale: `${titleScale(t() - KW[0])}` }}>EMPAT</div>
          <div style={{ ...title, top: 465, fontSize: 76, textAlign: "center", opacity: ramp(f(), 18, 34) }}>
            langganan <span style={{ color: CORAL }}>kecil</span>
          </div>
          <div style={{ position: "absolute", left: 80, top: 585, width: 920, textAlign: "center", fontSize: 44, fontWeight: 700, color: MUTED, opacity: ramp(f(), 42, 60) }}>
            menguras dompetmu diam-diam
          </div>
          {CARDS.map((_, i) => (
            <div key={i} style={{ position: "absolute", inset: 0, opacity: clamp01(cardIn(i, 0, 0.55)), translate: `0px ${mix(90, 0, clamp01(cardIn(i, 0, 0.55)))}px` }}>
              {card(i, {})}
            </div>
          ))}
          {/* tetesan coral bocor dari kartu */}
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: 170 + i * 105,
              top: 1430 + ((t() * 130 + i * 47) % 110),
              width: 16, height: 16, borderRadius: 8, background: CORAL,
              opacity: 0.85 * ramp(f(), 55, 75),
            }} />
          ))}
        </div>
      )}

      {t() >= S[1] && t() < S[2] + 0.3 && (
        <div style={segStyle(1)}>
          <div style={{ ...title, top: 215, fontSize: 80, textAlign: "center", scale: `${titleScale(lt(1))}` }}>
            masing-masing
          </div>
          <div style={{ ...bigNum, top: 340, fontSize: 190 }}>
            Rp{Math.round(50 * easeOut((t() - (KW[1] - 0.85)) / 0.85))}rb
          </div>
          <div style={{ position: "absolute", left: 80, top: 565, width: 920, textAlign: "center", fontSize: 48, fontWeight: 800, color: MUTED, opacity: ramp(f(), 139, 152) }}>
            per bulan
          </div>
          {CARDS.map((_, i) => (
            <div key={i} style={{ position: "absolute", inset: 0, opacity: clamp01(cardIn(i, 1, 0.25)), translate: `0px ${mix(70, 0, clamp01(cardIn(i, 1, 0.25)))}px` }}>
              {card(i, { price: t() >= KW[1] + i * 0.28 })}
            </div>
          ))}
        </div>
      )}

      {t() >= S[2] && t() < S[3] + 0.3 && (
        <div style={segStyle(2)}>
          <div style={{ ...title, top: 215, fontSize: 80, textAlign: "center", scale: `${titleScale(lt(2))}` }}>
            sebulan jadi
          </div>
          <div style={{ ...bigNum, top: 340, fontSize: 185, color: CORAL }}>
            Rp{Math.round(200 * easeOut((t() - (KW[2] - 1.15)) / 1.15))}rb
          </div>
          {/* empat batang Rp50rb berskala sama, tumbuh sebelum kata kunci */}
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i}>
              <div style={{
                position: "absolute", left: 130 + i * 220, bottom: 1920 - 1280, width: 160,
                height: 430 * easeBack((lt(2) - 0.25 - i * 0.38) / 0.8),
                borderRadius: "16px 16px 0 0", background: CARD_COLORS[i],
              }} />
              <div style={{
                position: "absolute", left: 105 + i * 220, top: 1305, width: 210, textAlign: "center",
                fontSize: 40, fontWeight: 900, color: CREAM,
                opacity: ramp(f(), 190 + 22 + i * 11, 190 + 36 + i * 11),
              }}>Rp50rb</div>
            </div>
          ))}
          <div style={{ position: "absolute", left: 80, top: 1284, width: 920, height: 4, background: MUTED }} />
          <div style={{
            position: "absolute", left: 190, top: 1400, width: 700, height: 92, borderRadius: 46,
            background: YELLOW, color: "#4a3605", textAlign: "center", lineHeight: "92px",
            fontSize: 48, fontWeight: 900, opacity: ramp(f(), 259, 272),
            scale: `${mix(0.9, 1, spring(Math.max(0, t() - KW[2]), { stiffness: 150, damping: 12 }))}`,
            translate: `0px ${bob(1)}px`,
          }}>4 x Rp50rb = Rp200rb</div>
        </div>
      )}

      {t() >= S[3] && t() < S[4] + 0.3 && (
        <div style={segStyle(3)}>
          <div style={{ ...title, top: 215, fontSize: 80, textAlign: "center", scale: `${titleScale(lt(3))}` }}>
            dalam setahun
          </div>
          <div style={{ ...bigNum, top: 340, fontSize: 185 }}>
            Rp{(2.4 * easeOut((t() - (KW[3] - 1.25)) / 1.25)).toFixed(1).replace(".", ",")}jt
          </div>
          {/* akumulasi 12 bulan, tiap batang Rp200rb */}
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", left: 96 + i * 76, bottom: 1920 - 1280, width: 52,
              height: ((430 * (i + 1)) / 12) * easeBack((lt(3) - 0.2 - i * 0.24) / 0.65),
              borderRadius: "8px 8px 0 0", background: i === 11 ? YELLOW : TEAL_LIGHT,
            }} />
          ))}
          <div style={{ position: "absolute", left: 80, top: 1284, width: 920, height: 4, background: MUTED }} />
          <div style={{ position: "absolute", left: 80, top: 1312, fontSize: 34, fontWeight: 700, color: MUTED }}>bulan 1</div>
          <div style={{ position: "absolute", right: 80, top: 1312, fontSize: 34, fontWeight: 700, color: MUTED }}>bulan 12</div>
          <div style={{
            position: "absolute", left: 170, top: 1400, width: 740, height: 92, borderRadius: 46,
            background: CORAL, color: "#3d1408", textAlign: "center", lineHeight: "92px",
            fontSize: 48, fontWeight: 900, opacity: ramp(f(), 342, 355),
            scale: `${mix(0.9, 1, spring(Math.max(0, t() - KW[3]), { stiffness: 150, damping: 12 }))}`,
            translate: `0px ${bob(2)}px`,
          }}>Rp200rb x 12 = Rp2,4jt</div>
        </div>
      )}

      {t() >= S[4] && t() < S[5] + 0.3 && (
        <div style={segStyle(4)}>
          <div style={{ ...bigNum, top: 215, fontSize: 175, scale: `${titleScale(t() - KW[4])}` }}>PERIKSA</div>
          <div style={{ ...title, top: 450, fontSize: 68, textAlign: "center", opacity: ramp(f(), 421 + 16, 421 + 32) }}>
            masih kamu <span style={{ color: CORAL }}>pakai?</span>
          </div>
          {CARDS.map((_, i) => {
            const active = Math.floor(Math.max(0, lt(4) - 0.5) / 0.55) % 4 === i && lt(4) > 0.5;
            return (
              <div key={i} style={{ position: "absolute", inset: 0, opacity: clamp01(cardIn(i, 4, 0.35)), translate: `0px ${mix(70, 0, clamp01(cardIn(i, 4, 0.35)))}px` }}>
                {card(i, { price: true, ring: active ? 1 : 0, badge: lt(4) > 0.6 + i * 0.3 ? "?" : undefined })}
              </div>
            );
          })}
        </div>
      )}

      {t() >= S[5] && (
        <div style={segStyle(5)}>
          <div style={{ ...title, top: 215, fontSize: 80, textAlign: "center", scale: `${titleScale(lt(5))}` }}>
            berhenti
          </div>
          <div style={{
            ...bigNum, top: 325, fontSize: 200, color: CORAL,
            opacity: ramp(f(), 517, 520),
            scale: `${titleScale(t() - KW[5])}`,
          }}>SATU</div>
          <div style={{ position: "absolute", left: 80, top: 565, width: 920, textAlign: "center", fontSize: 52, fontWeight: 800, color: MUTED, opacity: ramp(f(), 525, 540) }}>
            saja
          </div>
          {CARDS.map((_, i) => {
            const stopped = i === 0 && t() > KW[5] + 0.35;
            const drop = stopped ? 46 * easeOut((t() - KW[5] - 0.35) / 0.7) : 0;
            return (
              <div key={i} style={{ position: "absolute", inset: 0, opacity: clamp01(cardIn(i, 5, 0.2)) }}>
                {card(i, {
                  price: true, dim: stopped, drop,
                  badge: stopped ? "X" : undefined, ring: !stopped && t() > KW[5] + 0.6 ? 2 : 0,
                })}
              </div>
            );
          })}
          <div style={{
            position: "absolute", left: 80, top: 1425, width: 920, textAlign: "center",
            fontSize: 58, fontWeight: 900, color: TEAL_LIGHT, opacity: ramp(f(), 545, 562),
            translate: `0px ${bob(0)}px`,
          }}>uangmu bernapas</div>
          <div style={{
            position: "absolute", left: 320, top: 1500, width: 440, height: 58, borderRadius: 29,
            background: YELLOW, color: "#4a3605", textAlign: "center", lineHeight: "58px",
            fontSize: 36, fontWeight: 900, opacity: ramp(f(), 558, 574),
          }}>-Rp50rb / bulan</div>
        </div>
      )}
    </div>
  );
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 617, view: Scene });

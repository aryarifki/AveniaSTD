import { easeOut, film, mix, ramp, spring, useFrame } from "raea";
// Background Format 4 Wealthnest yang benar (audit bukti terbit
// 31 Des 2026): biru dongker gradient data-science + grid data
// halus + glow, sama di Foreign Flow/FTSE/Dividen/Dana Pinjol.
// bg-abstrak-v2 BUKAN background Format 4.
// crossfade + drift + scrim + vignette + blob ambien + titik
// paralaks. Aset prosedural milik sendiri, tercatat assets/bg/.

// Siap unggah infografis-data jaritangan: "Langganan Kecil, Tagihan Besar" diperdalam.
// 1080x1920 30fps 1793 frame. Timing piecewise dari alignment VO Orus.
// Contoh ilustrasi: 4 x Rp50rb = Rp200rb/bln; x12 = Rp2,4jt/thn;
// Rp50rb/2 pakai = Rp25rb; Rp50rb/10 pakai = Rp5rb; berhenti 1 = Rp600rb/thn.
// Tanpa caption karaoke/kalimat berjalan.
const BG = "#06101F";
const CREAM = "#f5ecd7";
const YELLOW = "#f2c94c";
const CORAL = "#ff7a59";
const MUTED = "rgba(245,236,215,0.68)";
const TEAL = "#12233F";
const TEAL_LIGHT = "#38BDF8";
const S = [0, 152, 372, 559, 732, 941, 1120, 1295, 1448, 1593, 1793].map((v: number) => v / 30);
const KW = [0, 310, 505, 602, 889, 1012, 1248, 1392, 1493, 1681].map((v: number) => v / 30);
const CARDS = ["VIDEO", "MUSIK", "GAME", "APLIKASI"];
const CARD_COLORS = [CORAL, YELLOW, TEAL_LIGHT, "#e8a2c0"];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOut = (v: number) => { const p = clamp01(v); return p < 0.5 ? 4*p*p*p : 1 - Math.pow(-2*p+2,3)/2; };
const easeBack = (v: number) => { const p = clamp01(v); const c = 1.4; return 1 + (c+1)*Math.pow(p-1,3) + c*Math.pow(p-1,2); };

function Scene() {
  const f = useFrame();
  const t = () => f() / 30;
  const lt = (i: number) => t() - S[i];
  const segOpacity = (i: number) => {
    const enter = i === 0 ? 1 : easeOut((t() - S[i]) / 0.3);
    const exit = i === 9 ? 0 : easeInOut((t() - S[i+1]) / 0.3);
    return enter * (1 - exit);
  };
  const segStyle = (i: number) => ({
    position: "absolute" as const, inset: 0, opacity: segOpacity(i),
    translate: `0px ${mix(46,0,i===0?1:easeOut((t()-S[i])/0.3)) + mix(0,-46,i===9?0:easeInOut((t()-S[i+1])/0.3))}px`,
  });
  const titleScale = (v: number) => mix(0.94, 1, spring(Math.max(0, v - 0.03), { stiffness: 140, damping: 13 }));
  const bob = (ph: number) => Math.sin(t() * 2.2 + ph) * 12;
  const title = { position: "absolute" as const, left: 80, width: 920, fontWeight: 900, lineHeight: 1.08, color: CREAM, transformOrigin: "0 0" };
  const bigNum = { position: "absolute" as const, left: 80, width: 920, textAlign: "center" as const, fontWeight: 900, color: YELLOW, lineHeight: 1 };
  const sub = (top: number, size = 48) => ({ position: "absolute" as const, left: 80, top, width: 920, textAlign: "center" as const, fontSize: size, fontWeight: 800, color: MUTED });
  const pill = (top: number, bg: string, fg: string, w = 740) => ({
    position: "absolute" as const, left: (1080-w)/2, top, width: w, height: 92, borderRadius: 46,
    background: bg, color: fg, textAlign: "center" as const, lineHeight: "92px", fontSize: 46, fontWeight: 900,
  });
  const card = (i: number, opts: { price?: boolean; dim?: boolean; ring?: number; badge?: string; drop?: number }) => {
    const x = i % 2 === 0 ? 100 : 560;
    const y = i < 2 ? 780 : 1110;
    return (
      <div key={i} style={{ position: "absolute", left: x, top: y + (opts.drop ?? 0), width: 420, height: 280, borderRadius: 28, background: TEAL, overflow: "hidden", opacity: opts.dim ? 0.38 : 1, outline: opts.ring ? `8px solid ${opts.ring === 2 ? TEAL_LIGHT : YELLOW}` : "none", translate: `0px ${bob(i*1.7)}px` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 420, height: 26, background: CARD_COLORS[i] }} />
        <div style={{ position: "absolute", left: 36, top: 58, width: 92, height: 92, borderRadius: 46, background: CARD_COLORS[i], scale: `${0.9 + 0.1*Math.sin(t()*3+i)}` }} />
        <div style={{ position: "absolute", left: 150, top: 82, fontSize: i === 3 ? 40 : 50, fontWeight: 900, color: CREAM }}>{CARDS[i]}</div>
        {opts.price && (<div style={{ position: "absolute", left: 36, top: 185, fontSize: 56, fontWeight: 900, color: YELLOW }}>Rp50rb<span style={{ fontSize: 34, color: MUTED }}> / bulan</span></div>)}
        {opts.badge && (<div style={{ position: "absolute", right: 20, top: 46, width: 66, height: 66, borderRadius: 33, background: CORAL, color: "#14201c", textAlign: "center", lineHeight: "66px", fontSize: 42, fontWeight: 900 }}>{opts.badge}</div>)}
      </div>
    );
  };
  const cardIn = (i: number, seg: number, delay: number) => easeBack((lt(seg) - delay - i*0.32) / 0.55);
  const cards = (seg: number, delay: number, optsFn: (i: number) => object) => CARDS.map((_, i) => (
    <div key={i} style={{ position: "absolute", inset: 0, opacity: clamp01(cardIn(i, seg, delay)), translate: `0px ${mix(80,0,clamp01(cardIn(i,seg,delay)))}px` }}>{card(i, optsFn(i))}</div>
  ));
  const counter = (seg: number, target: number, lead: number) => Math.round(target * easeOut((t() - (KW[seg]-lead)) / lead));

  return (
    <div style={{ position: "absolute", inset: 0, background: BG, color: CREAM, overflow: "hidden", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,#0D2142 0%,#0A1834 45%,#06101F 100%)" }} />
      <div style={{ position: "absolute", inset: -60,
        backgroundImage: "linear-gradient(rgba(56,189,248,0.10) 2px, transparent 2px), linear-gradient(90deg, rgba(56,189,248,0.10) 2px, transparent 2px)",
        backgroundSize: "90px 90px",
        transform: `translate(${Math.sin(t()*0.4)*18}px, ${Math.cos(t()*0.33)*18}px) scale(1.05)` }} />
      {[0,1,2].map((i) => (
        <div key={i} style={{
          position: "absolute",
          left: [240,830,540][i] + Math.sin(t()*0.4 + i*2.1)*34 - [420,500,380][i],
          top: [420,1080,1680][i] + Math.cos(t()*0.4 + i*1.3)*26 - [420,500,380][i],
          width: [420,500,380][i]*2, height: [420,500,380][i]*2, borderRadius: "50%",
          background: `radial-gradient(circle, ${["rgba(37,99,235,0.35)","rgba(242,201,76,0.35)","rgba(255,122,89,0.4)"][i]} 0%, transparent 65%)`,
          opacity: 0.4 + 0.1*Math.sin(t()*0.8 + i*1.7),
        }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)" }} />
      <div style={{ position: "absolute", left: 80, top: 140, fontSize: 30, fontWeight: 800, letterSpacing: 5, color: YELLOW }}>PSIKOLOGI UANG</div>
      <div style={{ position: "absolute", left: 80, top: 1570, width: 920, textAlign: "center", fontSize: 30, color: MUTED }}>Contoh ilustrasi</div>

      {Array.from({ length: 14 }, (_, i) => (<div key={i} style={{ position: "absolute", left: 90 + (i % 7) * 150, top: 240 + ((i * 173 + t() * 85) % 1320), width: 18, height: 18, borderRadius: 9, background: TEAL_LIGHT, opacity: 0.55 }} />))}
      {t() < S[1] + 0.3 && (
        <div style={segStyle(0)}>
          <div style={{ ...bigNum, top: 215, fontSize: 210, scale: `${titleScale(t()-KW[0])}` }}>EMPAT</div>
          <div style={{ ...title, top: 465, fontSize: 76, textAlign: "center", opacity: ramp(f(), S[0]*30+18, S[0]*30+34) }}>langganan <span style={{ color: CORAL }}>kecil</span></div>
          <div style={{ ...sub(585,44), opacity: ramp(f(), S[0]*30+42, S[0]*30+60) }}>menguras dompetmu diam-diam</div>
          {cards(0, 0.55, () => ({}))}
          {Array.from({ length: 8 }, (_, i) => (<div key={i} style={{ position: "absolute", left: 170+i*105, top: 1430 + ((t()*130+i*47)%110), width: 16, height: 16, borderRadius: 8, background: CORAL, opacity: 0.85*ramp(f(), S[0]*30+55, S[0]*30+75) }} />))}
        </div>
      )}

      {t() >= S[1] && t() < S[2] + 0.3 && (
        <div style={segStyle(1)}>
          <div style={{ ...title, top: 215, fontSize: 80, textAlign: "center", scale: `${titleScale(lt(1))}` }}>masing-masing</div>
          <div style={{ ...bigNum, top: 340, fontSize: 190 }}>Rp{counter(1,50,0.85)}rb</div>
          <div style={{ ...sub(565), opacity: ramp(f(), KW[1]*30, KW[1]*30+13) }}>per bulan</div>
          {cards(1, 0.25, (i) => ({ price: t() >= KW[1] + i*0.28 }))}
        </div>
      )}

      {t() >= S[2] && t() < S[3] + 0.3 && (
        <div style={segStyle(2)}>
          <div style={{ ...title, top: 215, fontSize: 80, textAlign: "center", scale: `${titleScale(lt(2))}` }}>sebulan jadi</div>
          <div style={{ ...bigNum, top: 340, fontSize: 185, color: CORAL }}>Rp{counter(2,200,1.15)}rb</div>
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i}>
              <div style={{ position: "absolute", left: 130+i*220, bottom: 1920-1280, width: 160, height: 430*easeBack((lt(2)-0.25-i*0.38)/0.8), borderRadius: "16px 16px 0 0", background: CARD_COLORS[i], translate: `0px ${bob(i*1.3)}px` }} />
              <div style={{ position: "absolute", left: 105+i*220, top: 1305, width: 210, textAlign: "center", fontSize: 40, fontWeight: 900, color: CREAM, opacity: ramp(f(), S[2]*30+22+i*11, S[2]*30+36+i*11) }}>Rp50rb</div>
            </div>
          ))}
          <div style={{ position: "absolute", left: 80, top: 1284, width: 920, height: 4, background: MUTED }} />
          <div style={{ ...pill(1400, YELLOW, "#4a3605", 700), opacity: ramp(f(), KW[2]*30, KW[2]*30+13), scale: `${mix(0.9,1,spring(Math.max(0,t()-KW[2]),{stiffness:150,damping:12}))}`, translate: `0px ${bob(1)}px` }}>4 x Rp50rb = Rp200rb</div>
        </div>
      )}

      {t() >= S[3] && t() < S[4] + 0.3 && (
        <div style={segStyle(3)}>
          <div style={{ ...title, top: 215, fontSize: 80, textAlign: "center", scale: `${titleScale(lt(3))}` }}>dalam setahun</div>
          <div style={{ ...bigNum, top: 340, fontSize: 185 }}>Rp{(2.4*easeOut((t()-(KW[3]-1.25))/1.25)).toFixed(1).replace(".",",")}jt</div>
          {Array.from({ length: 12 }, (_, i) => (<div key={i} style={{ position: "absolute", left: 96+i*76, bottom: 1920-1280, width: 52, height: ((430*(i+1))/12)*easeBack((lt(3)-0.2-i*0.24)/0.65), borderRadius: "8px 8px 0 0", background: i===11?YELLOW:TEAL_LIGHT, translate: `0px ${bob(i*0.7)}px` }} />))}
          <div style={{ position: "absolute", left: 80, top: 1284, width: 920, height: 4, background: MUTED }} />
          <div style={{ position: "absolute", left: 80, top: 1312, fontSize: 34, fontWeight: 700, color: MUTED }}>bulan 1</div>
          <div style={{ position: "absolute", right: 80, top: 1312, fontSize: 34, fontWeight: 700, color: MUTED }}>bulan 12</div>
          <div style={{ ...pill(1400, CORAL, "#3d1408"), opacity: ramp(f(), KW[3]*30, KW[3]*30+13), scale: `${mix(0.9,1,spring(Math.max(0,t()-KW[3]),{stiffness:150,damping:12}))}`, translate: `0px ${bob(2)}px` }}>Rp200rb x 12 = Rp2,4jt</div>
        </div>
      )}

      {t() >= S[4] && t() < S[5] + 0.3 && (
        <div style={segStyle(4)}>
          <div style={{ ...title, top: 215, fontSize: 72, textAlign: "center", scale: `${titleScale(lt(4))}` }}>jarang dipakai?</div>
          <div style={{ ...bigNum, top: 335, fontSize: 185, color: CORAL }}>Rp{counter(4,25,1.0)}rb</div>
          <div style={{ ...sub(560), opacity: ramp(f(), KW[4]*30, KW[4]*30+13) }}>sekali pakai</div>
          {/* batang Rp50rb terbelah dua */}
          {[0,1].map((i) => (
            <div key={i} style={{ position: "absolute", left: 150+i*420, top: 760, width: 360, height: 300*easeBack((lt(4)-0.4-i*0.45)/0.7), borderRadius: 24, background: i===0?CORAL:"#e8a2c0", translate: `0px ${bob(i*2)}px` }}>
              <div style={{ position: "absolute", left: 0, top: 105, width: 360, textAlign: "center", fontSize: 64, fontWeight: 900, color: "#14201c" }}>Rp25rb</div>
            </div>
          ))}
          <div style={{ ...sub(1130,52), color: CREAM, opacity: ramp(f(), S[4]*30+30, S[4]*30+48) }}>2 kali pakai</div>
          <div style={{ ...pill(1260, YELLOW, "#4a3605", 780), opacity: ramp(f(), KW[4]*30+10, KW[4]*30+24), translate: `0px ${bob(3)}px` }}>Rp50rb / 2 = Rp25rb</div>
        </div>
      )}

      {t() >= S[5] && t() < S[6] + 0.3 && (
        <div style={segStyle(5)}>
          <div style={{ ...title, top: 215, fontSize: 72, textAlign: "center", scale: `${titleScale(lt(5))}` }}>sering dipakai?</div>
          <div style={{ ...bigNum, top: 335, fontSize: 200, color: TEAL_LIGHT }}>Rp{counter(5,5,0.9)}rb</div>
          <div style={{ ...sub(575), opacity: ramp(f(), KW[5]*30, KW[5]*30+13) }}>sekali pakai</div>
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 130+(i%5)*175, top: 740+Math.floor(i/5)*230, width: 130, height: 170*easeBack((lt(5)-0.3-i*0.22)/0.6), borderRadius: 20, background: TEAL_LIGHT, translate: `0px ${bob(i)}px` }}>
              <div style={{ position: "absolute", left: 0, top: 55, width: 130, textAlign: "center", fontSize: 40, fontWeight: 900, color: "#0c2b26" }}>Rp5rb</div>
            </div>
          ))}
          <div style={{ ...sub(1230,52), color: CREAM, opacity: ramp(f(), S[5]*30+36, S[5]*30+54) }}>10 kali pakai</div>
          <div style={{ ...pill(1340, TEAL_LIGHT, "#0c2b26", 780), opacity: ramp(f(), KW[5]*30+10, KW[5]*30+24), translate: `0px ${bob(4)}px` }}>Rp50rb / 10 = Rp5rb</div>
        </div>
      )}

      {t() >= S[6] && t() < S[7] + 0.3 && (
        <div style={segStyle(6)}>
          <div style={{ ...bigNum, top: 215, fontSize: 150, scale: `${titleScale(lt(6))}` }}>SEBULAN</div>
          <div style={{ ...title, top: 415, fontSize: 68, textAlign: "center", opacity: ramp(f(), KW[6]*30, KW[6]*30+16) }}>tidak <span style={{ color: CORAL }}>tersentuh?</span></div>
          <div style={{ ...sub(545,44), opacity: ramp(f(), S[6]*30+20, S[6]*30+38) }}>periksa kapan terakhir dibuka</div>
          {cards(6, 0.35, (i) => ({ price: true, ring: Math.floor(Math.max(0,lt(6)-0.5)/0.55)%4===i && lt(6)>0.5 ? 1 : 0, badge: lt(6) > 0.6+i*0.3 ? "?" : undefined }))}
        </div>
      )}

      {t() >= S[7] && t() < S[8] + 0.3 && (
        <div style={segStyle(7)}>
          <div style={{ ...title, top: 215, fontSize: 76, textAlign: "center", scale: `${titleScale(lt(7))}` }}>berhenti satu</div>
          <div style={{ ...bigNum, top: 335, fontSize: 185 }}>Rp{counter(7,600,1.2)}rb</div>
          <div style={{ ...sub(560), opacity: ramp(f(), KW[7]*30, KW[7]*30+13) }}>kembali dalam setahun</div>
          {cards(7, 0.25, (i) => ({ price: true, dim: i===0 && t()>S[7]+0.8, drop: i===0&&t()>S[7]+0.8 ? 46*easeOut((t()-S[7]-0.8)/0.7) : 0, badge: i===0&&t()>S[7]+0.8 ? "X" : undefined, ring: i!==0&&t()>S[7]+1.1 ? 2 : 0 }))}
          <div style={{ ...pill(1425, YELLOW, "#4a3605", 800), opacity: ramp(f(), KW[7]*30+10, KW[7]*30+24), translate: `0px ${bob(5)}px` }}>Rp50rb x 12 = Rp600rb</div>
        </div>
      )}

      {t() >= S[8] && t() < S[9] + 0.3 && (
        <div style={segStyle(8)}>
          <div style={{ ...bigNum, top: 215, fontSize: 175, color: TEAL_LIGHT, opacity: ramp(f(), KW[8]*30, KW[8]*30+3), scale: `${titleScale(t()-KW[8])}` }}>BAYAR</div>
          <div style={{ ...title, top: 440, fontSize: 66, textAlign: "center", opacity: ramp(f(), KW[8]*30+14, KW[8]*30+30) }}>yang dipakai, <span style={{ color: CORAL }}>lepaskan lupa</span></div>
          {cards(8, 0.3, (i) => ({ price: true, dim: i===0, badge: i===0 ? "X" : undefined, ring: i!==0 ? 2 : 0 }))}
          <div style={{ ...sub(1440,50), color: CREAM, opacity: ramp(f(), S[8]*30+55, S[8]*30+73), translate: `0px ${bob(6)}px` }}>jangan berhenti semua</div>
        </div>
      )}

      {t() >= S[9] && (
        <div style={segStyle(9)}>
          <div style={{ ...title, top: 215, fontSize: 76, textAlign: "center", scale: `${titleScale(lt(9))}` }}>malam ini periksa</div>
          <div style={{ ...bigNum, top: 340, fontSize: 135, color: CORAL, whiteSpace: "nowrap" as const }}>YANG MANA?</div>
          <div style={{ ...sub(555,46), opacity: ramp(f(), S[9]*30+24, S[9]*30+42) }}>yang paling jarang kamu pakai</div>
          {cards(9, 0.3, (i) => ({ price: true, ring: Math.floor(Math.max(0,lt(9)-0.5)/0.55)%4===i && lt(9)>0.5 ? 1 : 0, badge: "?" }))}
          <div style={{ ...pill(1425, YELLOW, "#4a3605", 700), opacity: ramp(f(), KW[9]*30, KW[9]*30+13), scale: `${mix(0.9,1,spring(Math.max(0,t()-KW[9]),{stiffness:150,damping:12}))}`, translate: `0px ${bob(7)}px` }}>tulis di komentar</div>
        </div>
      )}
    </div>
  );
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 1793, view: Scene });

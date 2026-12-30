import { film, mix, ramp, useFrame, easeOut, easeInOut, spring } from "raea";

// Siap unggah Karakter AveniaSTD: "Diskon Bukan Berarti Hemat" (diperdalam).
// Gaya karakter resmi channels/jaritangan/styles/karakter (karakter primitif
// RAEA sama: badan koin krem, syal teal, antena bintang). 13 beat mengikuti
// alignment kata VO final (bukan bagi rata): hook, janji tiga poin, 3 poin
// bercontoh angka berlabel Contoh, uji kebutuhan, simpulan, CTA.
// Headline tampil awal beat; kata kunci headline dan angka pop tepat pada
// frame kata kunci alignment (toleransi maks 3 frame). Tanpa caption bakar:
// teks layar hanya headline gaya + label angka Contoh.

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const eio = (v: number) => easeInOut(clamp01(v));
const seg01 = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

function track(t: number, keys: [number, number][]): number {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, v0] = keys[i - 1];
      const [t1, v1] = keys[i];
      return mix(v0, v1, eio((t - t0) / (t1 - t0)));
    }
  }
  return keys[keys.length - 1][1];
}
function jump(t: number, start: number, dur: number, height: number): number {
  const p = (t - start) / dur;
  if (p <= 0 || p >= 1) return 0;
  return -height * 4 * p * (1 - p);
}
function arc(p0: number, pc: number, p1: number, p: number): number {
  const q = 1 - p;
  return q * q * p0 + 2 * q * p * pc + p * p * p1;
}

// BEATS-MULAI (diisi dari alignment whisper.cpp VO final; frame 30fps)
const BEATS = [
  { start: 0.0000, end: 5.1333, kw: 1.34 }, // b1
  { start: 5.1333, end: 8.9000, kw: 5.78 }, // b2
  { start: 8.9000, end: 12.7333, kw: 11.42 }, // b3
  { start: 12.7333, end: 17.1667, kw: 15.80 }, // b4
  { start: 17.1667, end: 21.3667, kw: 18.66 }, // b5
  { start: 21.3667, end: 26.2667, kw: 23.32 }, // b6
  { start: 26.2667, end: 30.5333, kw: 28.64 }, // b7
  { start: 30.5333, end: 35.3333, kw: 33.26 }, // b8
  { start: 35.3333, end: 39.5333, kw: 37.66 }, // b9
  { start: 39.5333, end: 44.9333, kw: 42.34 }, // b10
  { start: 44.9333, end: 48.8667, kw: 46.22 }, // b11
  { start: 48.8667, end: 54.0667, kw: 49.50 }, // b12
  { start: 54.0667, end: 59.1333, kw: 54.70 }, // b13
];
const TOTAL_FRAMES = 1774;
// BEATS-SELESAI

const HEADLINES: { pre: string; kw: string; post: string }[] = [
  { pre: "DISKON BESAR BELUM TENTU\u00A0", kw: "HEMAT", post: "" },
  { pre: "PERIKSA\u00A0", kw: "3", post: "\u00A0JEBAKAN ANGKA" },
  { pre: "BUKAN UANG KEMBALI KE\u00A0", kw: "DOMPETMU", post: "" },
  { pre: "CONTOH: TURUN JADI\u00A0", kw: "Rp150rb", post: "" },
  { pre: "UANG\u00A0", kw: "KELUAR", post: "\u00A0TETAP" },
  { pre: "PROMO MENGAJAK\u00A0", kw: "MENAMBAH", post: "\u00A0BARANG" },
  { pre: "TOTAL BAYAR\u00A0", kw: "Rp230rb", post: "" },
  { pre: "", kw: "MELEBIHI", post: "\u00A0HARGA AWAL" },
  { pre: "", kw: "JARANG", post: "\u00A0DIPAKAI, TETAP MAHAL" },
  { pre: "BIAYA PER PAKAI TURUN DI\u00A0", kw: "10×", post: "" },
  { pre: "AKAN\u00A0", kw: "TERPAKAI", post: ", ATAU CUMA MURAH?" },
  { pre: "DISKON BARU\u00A0", kw: "HEMAT", post: "\u00A0KALAU…" },
  { pre: "IKUTI\u00A0", kw: "JARITANGAN", post: "" },
];

function Coin(props: { x: number; y: number; size: number; opacity?: number; scaleX?: number; scaleY?: number; rotate?: number }) {
  const s = props.size;
  return (
    <div style={{
      position: "absolute", left: props.x - s / 2, top: props.y - s / 2,
      width: s, height: s, borderRadius: "50%",
      background: "radial-gradient(circle, #FFE29A 0 40%, #FFC93C 41% 100%)",
      border: `${Math.max(4, s * 0.09)}px solid #E89B1C`, boxSizing: "border-box",
      opacity: props.opacity ?? 1,
      transform: `rotate(${props.rotate ?? 0}deg) scale(${props.scaleX ?? 1}, ${props.scaleY ?? 1})`,
    }} />
  );
}

// Label harga primitif: badan label + lubang tali + teks penonton.
function TagHarga(props: { x: number; y: number; w: number; text: string; sub?: string; color?: string; opacity?: number; rotate?: number; scale?: number; coret?: number }) {
  const w = props.w, h = w * 0.62;
  return (
    <div style={{ position: "absolute", left: props.x - w / 2, top: props.y - h / 2, width: w, height: h,
      opacity: props.opacity ?? 1, transform: `rotate(${props.rotate ?? 0}deg) scale(${props.scale ?? 1})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 28, background: props.color ?? "#FB7185",
        border: "7px solid #FFF7E6", boxSizing: "border-box", boxShadow: "0 18px 0 rgba(0,0,0,0.22)",
        clipPath: "polygon(18% 0, 100% 0, 100% 100%, 18% 100%, 0 50%)" }} />
      <div style={{ position: "absolute", left: w * 0.13, top: h / 2 - 17, width: 34, height: 34, borderRadius: "50%",
        background: "#0B1D3A", border: "6px solid #FFF7E6", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: w * 0.24, top: props.sub ? h * 0.16 : h * 0.3, width: w * 0.72,
        textAlign: "center", fontSize: w * 0.145, fontWeight: 900, color: "#FFF7E6", lineHeight: 1.05 }}>{props.text}</div>
      {props.sub && <div style={{ position: "absolute", left: w * 0.24, top: h * 0.58, width: w * 0.72,
        textAlign: "center", fontSize: w * 0.078, fontWeight: 800, color: "#FFE4E6" }}>{props.sub}</div>}
      {(props.coret ?? 0) > 0 && <div style={{ position: "absolute", left: w * 0.26, top: h * 0.52,
        width: w * 0.66 * clamp01(props.coret ?? 0), height: 9, borderRadius: 7, background: "#0B1D3A",
        transform: "rotate(-7deg)", transformOrigin: "0 50%" }} />}
    </div>
  );
}

// Tas belanja primitif.
function Tas(props: { x: number; y: number; w: number; opacity?: number; rotate?: number; scale?: number; isi?: number }) {
  const w = props.w, h = w * 1.08;
  return (
    <div style={{ position: "absolute", left: props.x - w / 2, top: props.y - h / 2, width: w, height: h,
      opacity: props.opacity ?? 1, transform: `rotate(${props.rotate ?? 0}deg) scale(${props.scale ?? 1})` }}>
      <div style={{ position: "absolute", left: w * 0.24, top: -h * 0.16, width: w * 0.52, height: h * 0.34,
        borderRadius: "50%", border: `${Math.max(10, w * 0.045)}px solid #F2B544`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 0, top: h * 0.12, width: w, height: h * 0.88, borderRadius: 24,
        background: "linear-gradient(160deg, #14B8A6, #0F766E)", border: "6px solid #2DD4BF",
        boxSizing: "border-box", boxShadow: "0 18px 0 rgba(0,0,0,0.22)" }} />
      <div style={{ position: "absolute", left: w * 0.16, top: h * 0.42, width: w * 0.68, height: h * 0.1,
        borderRadius: 999, background: "rgba(255,247,230,0.85)" }} />
      <div style={{ position: "absolute", left: w * 0.16, top: h * 0.6, width: w * 0.5, height: h * 0.1,
        borderRadius: 999, background: "rgba(255,247,230,0.55)" }} />
      {(props.isi ?? 0) > 0 && <Coin x={w * 0.5} y={h * 0.1} size={w * 0.34} scaleX={props.isi} scaleY={props.isi} />}
    </div>
  );
}

// Kotak barang primitif.
function Kotak(props: { x: number; y: number; w: number; opacity?: number; rotate?: number; scale?: number; label?: string }) {
  const w = props.w, h = w * 0.86;
  return (
    <div style={{ position: "absolute", left: props.x - w / 2, top: props.y - h / 2, width: w, height: h,
      opacity: props.opacity ?? 1, transform: `rotate(${props.rotate ?? 0}deg) scale(${props.scale ?? 1})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: "#D97706",
        border: "6px solid #F2B544", boxSizing: "border-box", boxShadow: "0 18px 0 rgba(0,0,0,0.22)" }} />
      <div style={{ position: "absolute", left: w * 0.44, top: 0, width: w * 0.12, height: h, background: "#92400E", opacity: 0.75 }} />
      <div style={{ position: "absolute", left: 0, top: h * 0.2, width: w, height: 12, background: "#92400E", opacity: 0.55 }} />
      {props.label && <div style={{ position: "absolute", left: w * 0.08, top: h * 0.52, width: w * 0.84,
        textAlign: "center", fontSize: w * 0.13, fontWeight: 900, color: "#FFF7E6" }}>{props.label}</div>}
    </div>
  );
}

// Dompet primitif.
function Dompet(props: { x: number; y: number; w: number; opacity?: number; rotate?: number; scale?: number }) {
  const w = props.w, h = w * 0.68;
  return (
    <div style={{ position: "absolute", left: props.x - w / 2, top: props.y - h / 2, width: w, height: h,
      opacity: props.opacity ?? 1, transform: `rotate(${props.rotate ?? 0}deg) scale(${props.scale ?? 1})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#7C2D12",
        border: "6px solid #F2B544", boxSizing: "border-box", boxShadow: "0 18px 0 rgba(0,0,0,0.22)" }} />
      <div style={{ position: "absolute", right: 0, top: h * 0.3, width: w * 0.34, height: h * 0.4,
        borderRadius: "24px 0 0 24px", background: "#92400E", border: "5px solid #F2B544", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", right: w * 0.08, top: h * 0.44, width: 30, height: 30, borderRadius: "50%", background: "#FFC93C" }} />
    </div>
  );
}

function Centang(props: { x: number; y: number; s: number; p: number }) {
  return (
    <div style={{ position: "absolute", left: props.x - props.s / 2, top: props.y - props.s / 2,
      width: props.s, height: props.s, borderRadius: "50%", background: "#14B8A6",
      border: "6px solid #FFF7E6", boxSizing: "border-box", opacity: clamp01(props.p),
      transform: `scale(${Math.max(0.01, props.p)})` }}>
      <div style={{ position: "absolute", left: props.s * 0.2, top: props.s * 0.48, width: props.s * 0.34,
        height: props.s * 0.15, borderRadius: 8, background: "#FFF7E6", transform: "rotate(42deg)" }} />
      <div style={{ position: "absolute", left: props.s * 0.38, top: props.s * 0.3, width: props.s * 0.52,
        height: props.s * 0.15, borderRadius: 8, background: "#FFF7E6", transform: "rotate(-48deg)" }} />
    </div>
  );
}

function LabelContoh(props: { x: number; y: number; opacity?: number }) {
  return (
    <div style={{ position: "absolute", left: props.x - 150, top: props.y - 30, width: 300, height: 60,
      borderRadius: 30, background: "#FFF7E6", color: "#0B1D3A", textAlign: "center",
      fontSize: 34, fontWeight: 900, lineHeight: "60px", opacity: props.opacity ?? 1 }}>
      Contoh ilustrasi
    </div>
  );
}

function Scene() {
  const f = useFrame();
  const view = () => {
  const frame = f();
  const t = frame / 30;
  let seg = BEATS.length - 1;
  for (let i = 0; i < BEATS.length; i++) if (t < BEATS[i].end) { seg = i; break; }
  const beat = BEATS[seg];
  const lt = t - beat.start;
  const dur = beat.end - beat.start;
  const fadeOut = 1 - seg01(t, beat.end - 0.22, beat.end);
  const pop = (delay: number) => spring(Math.max(0, lt - delay), { stiffness: 160, damping: 14 });
  const kwP = spring(Math.max(0, t - beat.kw), { stiffness: 190, damping: 12 });

  // Kamera: diam terancang, dolly in beat uji (b11), dolly out penutup (b13).
  const b11 = BEATS[10], b13 = BEATS[12];
  const stageScale = track(t, [[0, 1], [b11.start, 1], [b11.start + 1.2, 1.1],
    [b11.end, 1.1], [b13.start + 0.6, 0.96], [BEATS[12].end, 0.96]]);

  // Karakter: posisi per beat (staging satu fokus, props di kanan).
  const charXPer = [-150, -180, -180, -190, -180, -185, -190, -200, -180, -200, -165, -190, -40];
  const charKeys: [number, number][] = [[0, -460], [0.5, -460]];
  BEATS.forEach((b, i) => { charKeys.push([b.start + 0.55, charXPer[i]]); });
  const charX = track(t, charKeys);
  const crouchY = track(t, [[0, 0], [0.18, 32], [0.5, 34], [0.72, 0],
    [b13.start + 0.1, 0], [b13.start + 0.42, 32], [b13.start + 0.6, 0], [BEATS[12].end, 0]]);
  const jumpY = jump(t, 0.5, 0.95, 300) + jump(t, BEATS[0].kw + 0.1, 0.55, 80)
    + jump(t, b13.start + 0.6, 1.05, 215) + jump(t, b13.start + 2.1, 0.5, 70);
  const breath = Math.sin((t * Math.PI * 2) / 2.2);
  const charY = crouchY + jumpY + breath * 7;
  const squash = track(t, [[0, 1], [0.18, 0.85], [0.5, 0.84], [0.78, 1.09], [1.2, 1.03],
    [1.45, 0.83], [1.8, 1.02], [2.05, 1], [b13.start + 0.1, 1], [b13.start + 0.42, 0.85],
    [b13.start + 0.85, 1.09], [b13.start + 1.35, 1.02], [b13.start + 1.65, 0.84],
    [b13.start + 2.0, 1.02], [BEATS[12].end, 1]]);
  const scaleY = squash * (1 + breath * 0.02);
  const scaleX = 1 + (1 - scaleY) * 0.7;

  // Ekspresi per beat: exaggeration kaget/senang, fokus, ragu.
  const eyePer = [1.3, 1.15, 1.1, 1.35, 0.95, 1.2, 1.3, 1.25, 1.05, 1.15, 1.2, 1.15, 1.3];
  const mouthWPer = [1.5, 0.9, 0.85, 1.3, 0.8, 1.0, 0.8, 0.75, 0.85, 1.1, 0.8, 1.2, 1.9];
  const mouthHPer = [1.15, 1.1, 1.3, 1.4, 0.5, 1.2, 1.5, 0.55, 0.8, 1.1, 0.9, 1.0, 1.15];
  const browPer = [14, 6, -14, -18, -8, -12, -18, -16, -6, 4, -12, 8, 12];
  const armLPer = [100, 55, 42, 92, 38, 62, 42, 38, 82, 55, 82, 62, 122];
  const armRPer = [-100, -55, -88, -92, -88, -85, -88, -85, -32, -72, -32, -85, -122];
  const perBeat = (arr: number[]) => {
    const keys: [number, number][] = [[0, arr[0]]];
    BEATS.forEach((b, i) => keys.push([b.start + 0.45, arr[i]]));
    return track(t, keys);
  };
  const eyeScale = perBeat(eyePer);
  const blinkPhase = t % 2.8;
  const blinkD = Math.abs(blinkPhase - 2.71);
  const blink = blinkD < 0.09 ? 0.08 + 0.92 * (blinkD / 0.09) : 1;
  const mouthW = perBeat(mouthWPer);
  const mouthH = perBeat(mouthHPer);
  const browRot = perBeat(browPer);
  const lookX = seg === 12 ? 0 : 12;
  const lookY = seg === 10 ? -7 : 4;
  const antennaRot = Math.sin(t * 2.4 - 0.9) * 11 + Math.sin(t * 5.1 - 1.6) * 3;
  const scarfRot = 26 + Math.sin(t * 2.4 - 1.7) * 7;
  const armL = perBeat(armLPer) + Math.sin(t * 2.4 - 0.5) * 6;
  const armR = perBeat(armRPer) + Math.sin(t * 2.4 - 1.1) * 6;
  const legSwing = jumpY < -20 ? 14 : 0;
  const shadowScale = clamp01(1 + jumpY / 900);

  const groundCoins = [
    { x: 185, y: 1472, s: 64, at: 1.6 },
    { x: 845, y: 1502, s: 76, at: 1.85 },
    { x: 925, y: 1448, s: 52, at: 2.1 },
  ];

  // Props per beat (satu gerak utama, stagger pendukung, arcs koin).
  const props = () => {
    const cx = 770, cy = 1010;
    if (seg === 0) {
      const swing = Math.sin(lt * 2.6) * 7 * seg01(lt, 0.4, 1.2);
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <TagHarga x={cx} y={cy + Math.sin(t * 2.2) * 9} w={385} text="DISKON" sub="BESAR" rotate={-9 + swing} scale={Math.max(0.01, pop(0.35))} />
        {[0, 1, 2].map((i) => { const p = pop(0.9 + i * 0.26);
          return <Coin key={i} x={640 + i * 125} y={700 - (i % 2) * 36 + Math.sin(t * 2.6 + i * 1.4) * 7} size={60}
            opacity={clamp01(p)} scaleX={Math.max(0.01, p)} scaleY={Math.max(0.01, p)} />; })}
      </div>);
    }
    if (seg === 1) {
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <TagHarga x={640} y={880} w={250} text="DISKON" rotate={-8} scale={Math.max(0.01, pop(0.25))} />
        <Tas x={845} y={920} w={215} rotate={4} scale={Math.max(0.01, pop(0.55))} />
        <Kotak x={735} y={1190} w={250} rotate={-3} scale={Math.max(0.01, pop(0.85))} />
      </div>);
    }
    if (seg === 2) {
      const coinP = eio(seg01(lt, 1.1, 2.3));
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <TagHarga x={cx} y={900} w={380} text="Rp200rb" sub="HARGA CORET" rotate={-7}
          scale={Math.max(0.01, pop(0.3))} coret={seg01(lt, 0.9, 1.7)} />
        <Dompet x={745} y={1225} w={330} rotate={3} scale={Math.max(0.01, pop(0.6))} />
        <Coin x={arc(745, 880, 985, coinP)} y={arc(1140, 880, 1080, coinP)} size={72}
          rotate={coinP * 220} opacity={seg01(lt, 1.1, 1.3) * (1 - seg01(coinP, 0.92, 1))} />
        <LabelContoh x={cx} y={1405} opacity={seg01(lt, 0.5, 0.9)} />
      </div>);
    }
    if (seg === 3) {
      const turunP = eio(seg01(t, beat.kw - 1.15, beat.kw));
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <TagHarga x={cx} y={885} w={385} text="Rp200rb" rotate={-6} scale={Math.max(0.01, pop(0.25))}
          coret={seg01(t, beat.kw - 0.7, beat.kw)} />
        <div style={{ position: "absolute", left: cx - 26, top: 1005, width: 52, height: 92,
          background: "#FFC93C", clipPath: "polygon(30% 0, 70% 0, 70% 55%, 100% 55%, 50% 100%, 0 55%, 30% 55%)",
          opacity: seg01(t, beat.kw - 0.45, beat.kw), transform: `translateY(${mix(-26, 0, turunP)}px)` }} />
        <TagHarga x={cx} y={1210} w={385} text="Rp150rb" color="#0F766E" rotate={4}
          scale={Math.max(0.01, spring(Math.max(0, t - beat.kw), { stiffness: 170, damping: 13 }))} />
        <LabelContoh x={cx} y={1420} opacity={seg01(lt, 0.3, 0.7)} />
      </div>);
    }
    if (seg === 4) {
      const coinP = eio(seg01(t, beat.kw, beat.kw + 1.25));
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <Dompet x={720} y={1050} w={360} rotate={-4} scale={Math.max(0.01, pop(0.3))} />
        <Kotak x={850} y={800} w={215} rotate={6} scale={Math.max(0.01, pop(0.55))} />
        <Coin x={arc(760, 900, 990, coinP)} y={arc(970, 760, 980, coinP)} size={86}
          rotate={coinP * 240} opacity={seg01(t, beat.kw, beat.kw + 0.2)} />
        <TagHarga x={760} y={1310} w={380} text="Rp150rb" sub="KELUAR" color="#7C2D12" rotate={3}
          scale={Math.max(0.01, spring(Math.max(0, t - beat.kw - 0.55), { stiffness: 170, damping: 13 }))} />
        <LabelContoh x={760} y={1480} opacity={seg01(lt, 0.4, 0.8)} />
      </div>);
    }
    if (seg === 5) {
      const tambahP = eio(seg01(t, beat.kw, beat.kw + 1.15));
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <Tas x={735} y={1085} w={330} rotate={-3} scale={Math.max(0.01, pop(0.3))} isi={clamp01(pop(0.7))} />
        <Kotak x={arc(980, 920, 790, tambahP)} y={arc(700, 760, 900, tambahP)} w={225} rotate={mix(14, 3, tambahP)}
          scale={0.75 + 0.25 * tambahP} opacity={seg01(t, beat.kw - 0.15, beat.kw + 0.15)} />
        <TagHarga x={820} y={760} w={300} text="PROMO" rotate={8} scale={Math.max(0.01, pop(0.55))} />
      </div>);
    }
    if (seg === 6) {
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <Tas x={730} y={1120} w={345} rotate={3} scale={Math.max(0.01, pop(0.3))} isi={1} />
        <Kotak x={855} y={845} w={220} rotate={-6} scale={Math.max(0.01, pop(0.5))} label="+Rp80rb" />
        <TagHarga x={765} y={1365} w={380} text="Rp230rb" sub="TOTAL BAYAR" color="#7C2D12" rotate={-3}
          scale={Math.max(0.01, spring(Math.max(0, t - beat.kw), { stiffness: 170, damping: 13 }))} />
        <LabelContoh x={765} y={1520} opacity={seg01(lt, 0.4, 0.8)} />
      </div>);
    }
    if (seg === 7) {
      const barP = eio(seg01(lt, 0.45, 1.65));
      const h200 = 330 * barP, h230 = 330 * (230 / 200) * barP;
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <div style={{ position: "absolute", left: 620, top: 1280 - h200, width: 150, height: h200,
          borderRadius: "18px 18px 0 0", background: "#14B8A6" }} />
        <div style={{ position: "absolute", left: 825, top: 1280 - h230, width: 150, height: h230,
          borderRadius: "18px 18px 0 0", background: "#FB7185" }} />
        <div style={{ position: "absolute", left: 580, top: 1280, width: 470, height: 14, borderRadius: 7, background: "#FFF7E6" }} />
        <div style={{ position: "absolute", left: 585, top: 1312, width: 220, textAlign: "center",
          fontSize: 40, fontWeight: 900, color: "#CCFBF1", opacity: seg01(lt, 0.8, 1.2) }}>Rp200rb</div>
        <div style={{ position: "absolute", left: 790, top: 1312, width: 220, textAlign: "center",
          fontSize: 40, fontWeight: 900, color: "#FFE4E6", opacity: seg01(t, beat.kw, beat.kw + 0.4) }}>Rp230rb</div>
        <div style={{ position: "absolute", left: 585, top: 1372, width: 220, textAlign: "center",
          fontSize: 30, fontWeight: 800, color: "#94A3B8", opacity: seg01(lt, 0.8, 1.2) }}>harga awal</div>
        <div style={{ position: "absolute", left: 790, top: 1372, width: 220, textAlign: "center",
          fontSize: 30, fontWeight: 800, color: "#94A3B8", opacity: seg01(t, beat.kw, beat.kw + 0.4) }}>total bayar</div>
        <LabelContoh x={815} y={1490} opacity={seg01(lt, 0.4, 0.8)} />
      </div>);
    }
    if (seg === 8) {
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <Kotak x={cx} y={1050 + Math.sin(t * 1.6) * 5} w={350} rotate={-3} scale={Math.max(0.01, pop(0.3))} />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ position: "absolute", left: 620 + i * 95, top: 800 - (i % 2) * 42,
            width: 52, height: 52, borderRadius: "50%", border: "7px solid #94A3B8", boxSizing: "border-box",
            opacity: 0.25 + 0.45 * seg01(lt, 0.7 + i * 0.3, 1.2 + i * 0.3) }} />
        ))}
        <div style={{ position: "absolute", left: cx - 190, top: 1300, width: 380, textAlign: "center",
          fontSize: 44, fontWeight: 900, color: "#CBD5E1", opacity: seg01(t, beat.kw, beat.kw + 0.4) }}>jarang dipakai</div>
      </div>);
    }
    if (seg === 9) {
      const p10 = spring(Math.max(0, t - beat.kw), { stiffness: 170, damping: 13 });
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <TagHarga x={740} y={870} w={380} text="Rp150rb" sub="SEKALI PAKAI" color="#7C2D12" rotate={-4}
          scale={Math.max(0.01, pop(0.35))} />
        <TagHarga x={740} y={1185} w={380} text="Rp15rb" sub="PER PAKAI · 10×" color="#0F766E" rotate={3}
          scale={Math.max(0.01, p10)} />
        {[0, 1, 2, 3, 4].map((i) => { const p = spring(Math.max(0, t - beat.kw - 0.35 - i * 0.14), { stiffness: 170, damping: 13 });
          return <Coin key={i} x={580 + i * 82} y={1405} size={54} opacity={clamp01(p)}
            scaleX={Math.max(0.01, p)} scaleY={Math.max(0.01, p)} />; })}
        <LabelContoh x={740} y={1525} opacity={seg01(lt, 0.4, 0.8)} />
      </div>);
    }
    if (seg === 10) {
      const lensX = 700 + Math.sin(t * 1.9) * 30;
      const lensY = 930 + Math.cos(t * 1.6) * 22;
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <Kotak x={cx} y={1080} w={330} rotate={3} scale={Math.max(0.01, pop(0.3))} />
        <div style={{ position: "absolute", left: lensX - 95, top: lensY - 95, width: 190, height: 190,
          borderRadius: "50%", border: "18px solid #14B8A6", boxSizing: "border-box",
          background: "rgba(125,211,252,0.18)", opacity: seg01(lt, 0.55, 0.95) }} />
        <div style={{ position: "absolute", left: lensX + 62, top: lensY + 72, width: 36, height: 135,
          borderRadius: 18, background: "#0F766E", transform: "rotate(-42deg)", transformOrigin: "50% 0",
          opacity: seg01(lt, 0.55, 0.95) }} />
        <div style={{ position: "absolute", left: 855, top: 690, width: 110, textAlign: "center",
          fontSize: 120, fontWeight: 900, color: "#FFC93C",
          opacity: seg01(t, beat.kw, beat.kw + 0.35),
          transform: `scale(${Math.max(0.01, kwP)}) rotate(${Math.sin(t * 3.2) * 6}deg)` }}>?</div>
      </div>);
    }
    if (seg === 11) {
      const items = ["direncanakan", "terpakai", "total lebih kecil"];
      return (<div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <div style={{ position: "absolute", left: 575, top: 760, width: 430, height: 560, borderRadius: 30,
          background: "#FFF7E6", boxShadow: "0 18px 0 rgba(0,0,0,0.22)", opacity: seg01(lt, 0.25, 0.65),
          transform: `translateY(${mix(70, 0, easeOut(seg01(lt, 0.25, 0.85)))}px)` }} />
        {items.map((label, i) => {
          const p = spring(Math.max(0, lt - 0.85 - i * 0.75), { stiffness: 170, damping: 13 });
          return (<div key={i} style={{ position: "absolute", inset: 0 }}>
            <Centang x={660} y={875 + i * 165} s={82} p={p} />
            <div style={{ position: "absolute", left: 725, top: 845 + i * 165, width: 270,
              fontSize: 40, fontWeight: 900, color: "#0B1D3A", lineHeight: 1.15, opacity: clamp01(p) }}>{label}</div>
          </div>);
        })}
      </div>);
    }
    // b13 penutup: koin ditangkap arcs, bintang stagger, tas rapi.
    const catchP = eio(seg01(lt, 0.55, 1.75));
    const catchX = lt < 1.75 ? arc(980, 840, 625, catchP) : 625 + charX + 40;
    const catchY = lt < 1.75 ? arc(560, 390, 690, catchP) : 695 + charY;
    return (<div style={{ position: "absolute", inset: 0 }}>
      <Tas x={830} y={1270} w={265} rotate={5} scale={Math.max(0.01, pop(0.7))} isi={1} />
      {[[250, 730], [830, 675], [900, 960]].map(([x, y], i) => {
        const p = spring(Math.max(0, lt - 1.85 - i * 0.22), { stiffness: 170, damping: 13 });
        const tw = 0.82 + 0.18 * Math.sin(t * 6 + i * 2.1);
        return (<div key={i} style={{ position: "absolute", left: x - 36, top: y - 36, width: 72, height: 72,
          background: "#FFC93C", clipPath: "polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)",
          opacity: clamp01(p), transform: `scale(${Math.max(0.01, p * tw)}) rotate(${Math.sin(t * 3 + i) * 14}deg)` }} />);
      })}
      <Coin x={catchX} y={catchY} size={94} opacity={seg01(lt, 0.5, 0.7)} rotate={catchP * 200} />
    </div>);
  };

  const hl = HEADLINES[seg];
  const hlOp = ramp(frame, Math.round(beat.start * 30), Math.round(beat.start * 30) + 9) * fadeOut;
  const hlPop = spring(Math.max(0, lt), { stiffness: 150, damping: 16 });

  return (
    <div style={{ position: "absolute", inset: 0, background: "#0B1D3A", color: "#FFF7E6", overflow: "hidden", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${stageScale})`, transformOrigin: "540px 1080px" }}>
        <div style={{ position: "absolute", left: 190, top: 545, width: 700, height: 700, borderRadius: "50%", background: "#12325E", opacity: 0.85 }} />
        {[[150, 560], [920, 520], [120, 900], [950, 1080]].map(([x, y], i) => (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 14, height: 14, borderRadius: "50%",
            background: "#7DD3FC", opacity: 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.7)) }} />
        ))}
        <div style={{ position: "absolute", left: -200, top: 1425, width: 1480, height: 560, background: "#0D2748" }} />
        <div style={{ position: "absolute", left: 90, top: 1392, width: 900, height: 92, borderRadius: "50%", background: "#16406B" }} />
        <div style={{ position: "absolute", left: 540 + charX - 155 * shadowScale, top: 1452,
          width: 310 * shadowScale, height: 46, borderRadius: "50%",
          background: "rgba(0,0,0,0.38)", opacity: 0.45 + shadowScale * 0.4 }} />
        {groundCoins.map((c, i) => {
          const p = spring(t - c.at, { stiffness: 170, damping: 14 });
          return <Coin key={i} x={c.x} y={c.y} size={c.s} opacity={clamp01(p)} scaleX={Math.max(0.01, p)} scaleY={Math.max(0.01, p)} />;
        })}

        {props()}

        {/* KARAKTER resmi: badan koin krem, syal teal, antena bintang */}
        <div style={{ position: "absolute", left: 270, top: 770, width: 540, height: 720,
          transform: `translate(${charX}px, ${charY}px) scale(${scaleX}, ${scaleY})`, transformOrigin: "50% 92%" }}>
          <div style={{ position: "absolute", left: 188, top: 538, width: 54, height: 122, borderRadius: 27, background: "#0F766E", transform: `rotate(${legSwing}deg)`, transformOrigin: "50% 0" }} />
          <div style={{ position: "absolute", left: 300, top: 538, width: 54, height: 122, borderRadius: 27, background: "#0F766E", transform: `rotate(${-legSwing}deg)`, transformOrigin: "50% 0" }} />
          <div style={{ position: "absolute", left: 158, top: 640, width: 100, height: 44, borderRadius: 22, background: "#12325E" }} />
          <div style={{ position: "absolute", left: 284, top: 640, width: 100, height: 44, borderRadius: 22, background: "#12325E" }} />
          <div style={{ position: "absolute", left: 50, top: 88, width: 440, height: 462, borderRadius: "50%", background: "#FFE3A3", border: "10px solid #F2B544", boxSizing: "border-box" }} />
          <div style={{ position: "absolute", left: 86, top: 124, width: 368, height: 390, borderRadius: "50%", border: "6px solid rgba(232,155,28,0.5)", boxSizing: "border-box" }} />
          <div style={{ position: "absolute", left: 102, top: 316, width: 66, height: 38, borderRadius: "50%", background: "#FF9E9E", opacity: 0.8 }} />
          <div style={{ position: "absolute", left: 372, top: 316, width: 66, height: 38, borderRadius: "50%", background: "#FF9E9E", opacity: 0.8 }} />
          <div style={{ position: "absolute", left: 150, top: 192, width: 84, height: 106, borderRadius: "50%", background: "#FFFFFF", transform: `scale(${eyeScale}, ${eyeScale * blink})` }} />
          <div style={{ position: "absolute", left: 306, top: 192, width: 84, height: 106, borderRadius: "50%", background: "#FFFFFF", transform: `scale(${eyeScale}, ${eyeScale * blink})` }} />
          <div style={{ position: "absolute", left: 175 + lookX, top: 226 + lookY, width: 34, height: 46, borderRadius: "50%", background: "#1F2937", transform: `scale(${eyeScale}, ${eyeScale * blink})` }} />
          <div style={{ position: "absolute", left: 331 + lookX, top: 226 + lookY, width: 34, height: 46, borderRadius: "50%", background: "#1F2937", transform: `scale(${eyeScale}, ${eyeScale * blink})` }} />
          <div style={{ position: "absolute", left: 156, top: 168, width: 68, height: 15, borderRadius: 8, background: "#92400E", transform: `rotate(${-browRot}deg)` }} />
          <div style={{ position: "absolute", left: 316, top: 168, width: 68, height: 15, borderRadius: 8, background: "#92400E", transform: `rotate(${browRot}deg)` }} />
          <div style={{ position: "absolute", left: 243, top: 326, width: 54, height: 30, borderRadius: "50%", background: "#7C2D12", transform: `scale(${mouthW}, ${mouthH})` }} />
          <div style={{ position: "absolute", left: 40, top: 348, width: 50, height: 176, borderRadius: 25, background: "#F2B544", transform: `rotate(${armL}deg)`, transformOrigin: "50% 12%" }} />
          <div style={{ position: "absolute", left: 450, top: 348, width: 50, height: 176, borderRadius: 25, background: "#F2B544", transform: `rotate(${armR}deg)`, transformOrigin: "50% 12%" }} />
          <div style={{ position: "absolute", left: 92, top: 396, width: 356, height: 60, borderRadius: 30, background: "#14B8A6", transform: "rotate(-3deg)" }} />
          <div style={{ position: "absolute", left: 368, top: 442, width: 54, height: 104, borderRadius: 27, background: "#2DD4BF", transform: `rotate(${scarfRot}deg)`, transformOrigin: "50% 0" }} />
          <div style={{ position: "absolute", left: 264, top: 16, width: 13, height: 88, borderRadius: 7, background: "#0F766E", transform: `rotate(${antennaRot}deg)`, transformOrigin: "50% 100%" }} />
          <div style={{ position: "absolute", left: 232 + Math.sin(t * 2.4 - 0.9) * 16, top: -34, width: 78, height: 78,
            background: "#FFC93C", clipPath: "polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)",
            transform: `rotate(${antennaRot * 1.4}deg)` }} />
        </div>
      </div>

      {/* Headline gaya (bukan caption): kata kunci pop pada frame alignment */}
      <div style={{ position: "absolute", left: 86, top: 300, width: 908, textAlign: "center",
        fontSize: 72, fontWeight: 900, lineHeight: 1.14, color: "#FFF7E6",
        textShadow: "0 6px 0 rgba(0,0,0,0.20)", opacity: hlOp,
        transform: `translateY(${mix(46, 0, easeOut(seg01(lt, 0, 0.45)))}px) scale(${0.94 + 0.06 * hlPop})` }}>
        <span>{hl.pre}</span>
        <span style={{ color: t >= beat.kw ? "#FFC93C" : "#FFF7E6",
          display: "inline-block", marginLeft: hl.pre ? "0.16em" : 0, marginRight: hl.post ? "0.16em" : 0, padding: "0 0.14em",
          transform: `scale(${t >= beat.kw ? 0.82 + 0.3 * clamp01(kwP) : 1})` }}>{hl.kw}</span>
        <span>{hl.post}</span>
      </div>
      <div style={{ position: "absolute", left: 440, top: 512, width: 200, height: 14, borderRadius: 7,
        background: "#FFC93C", opacity: 0.95 * fadeOut,
        transform: `scaleX(${0.55 + 0.45 * spring(Math.max(0, lt), { stiffness: 140, damping: 15 })})` }} />
    </div>
  );
  };
  return <div style={{ position: "absolute", inset: 0 }}>{view}</div>;
}

export default film({ width: 1080, height: 1920, fps: 30, frames: TOTAL_FRAMES, view: Scene });

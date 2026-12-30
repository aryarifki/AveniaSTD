import { film, mix, ramp, useFrame, easeOut, easeInOut, spring } from "raea";

// Pilot Format 1 AveniaSTD: karakter BARU dari primitif RAEA (div/bentuk).
// 1080x1920, 30fps, 900 frame = 30 detik, tanpa VO/audio.
// Prinsip per segmen dicatat di brief.json/BRIEF.md; tidak ada label
// prinsip/segmen/internal di layar, hanya teks penonton.

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const eio = (v: number) => easeInOut(clamp01(v));
const seg01 = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

// Interpolasi halus antar titik kunci [waktu, nilai].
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

// Lompatan parabola (arcs): 0 di awal/akhir, -height di puncak.
function jump(t: number, start: number, dur: number, height: number): number {
  const p = (t - start) / dur;
  if (p <= 0 || p >= 1) return 0;
  return -height * 4 * p * (1 - p);
}

// Titik pada kurva kuadratik (arcs) p0 -> kontrol -> p1.
function arc(p0: number, pc: number, p1: number, p: number): number {
  const q = 1 - p;
  return q * q * p0 + 2 * q * p * pc + p * p * p1;
}

const TEXTS = [
  "Gaji masuk, kok cepat habis?",
  "Bukan gajinya yang kecil.",
  "Bocornya dari jajan kecil yang sering.",
  "Catat dulu sebelum bayar.",
  "Tunda 10 menit: butuh atau ingin?",
  "Uang aman karena dijaga.",
];

function Coin(props: {
  x: number; y: number; size: number; opacity?: number;
  scaleX?: number; scaleY?: number; rotate?: number; zIndex?: number;
}) {
  const s = props.size;
  return (
    <div style={{
      position: "absolute", left: props.x - s / 2, top: props.y - s / 2,
      width: s, height: s, borderRadius: "50%",
      background: "radial-gradient(circle, #FFE29A 0 40%, #FFC93C 41% 100%)",
      border: `${Math.max(4, s * 0.09)}px solid #E89B1C`,
      boxSizing: "border-box",
      opacity: props.opacity ?? 1, zIndex: props.zIndex,
      transform: `rotate(${props.rotate ?? 0}deg) scale(${props.scaleX ?? 1}, ${props.scaleY ?? 1})`,
    }} />
  );
}

function Scene() {
  const f = useFrame();
  // RAEA reaktif: frame harus dibaca di dalam fungsi anak JSX agar
  // dievaluasi ulang tiap frame; membaca f() sekali di badan komponen
  // membekukan adegan di frame 0 (terbukti di pratinjau pertama).
  const view = () => {
  const frame = f();
  const t = frame / 30;
  const seg = Math.min(5, Math.floor(t / 5));
  const lt = t - seg * 5;

  // Kamera: diam terancang, dolly in segmen 5, dolly out segmen 6.
  const stageScale = track(t, [[0, 1], [20, 1], [24.6, 1.13], [25.2, 1.13], [27.4, 0.95], [30, 0.95]]);

  // Posisi karakter: masuk melompat, bergeser memberi ruang props, kembali tengah.
  const charX = track(t, [[0, -430], [0.55, -430], [1.45, 0], [5, 0], [5.8, -95], [10, -95],
    [10.8, -155], [15, -155], [15.8, -70], [20, -70], [20.8, -45], [25, -45], [25.7, -10], [30, 0]]);
  const crouchY = track(t, [[0, 0], [0.2, 30], [0.55, 34], [0.75, 0], [25.55, 0], [25.9, 30], [26.05, 32], [26.25, 0], [30, 0]]);
  const jumpY = jump(t, 0.55, 0.9, 300) + jump(t, 2.7, 0.55, 85)
    + jump(t, 26.05, 1.05, 210) + jump(t, 27.7, 0.5, 70) + jump(t, 28.55, 0.5, 60);
  // Moving hold: napas selalu hidup, amplitudo kecil.
  const breath = Math.sin((t * Math.PI * 2) / 2.2);
  const charY = crouchY + jumpY + breath * 3;

  // Squash & stretch: anticipation jongkok, stretch naik, squash mendarat.
  const scaleY = track(t, [[0, 1], [0.2, 0.86], [0.55, 0.84], [0.8, 1.09], [1.2, 1.04], [1.45, 0.82],
    [1.75, 1.03], [2, 1], [2.7, 0.92], [2.9, 1.06], [3.25, 0.9], [3.5, 1], [25.55, 1], [25.9, 0.85],
    [26.3, 1.09], [26.85, 1.03], [27.1, 0.83], [27.45, 1.03], [27.7, 0.94], [27.95, 1.05], [28.2, 0.92],
    [28.45, 1], [28.55, 0.94], [28.8, 1.05], [29.05, 0.93], [29.3, 1], [30, 1]]) * (1 + breath * 0.012);
  const scaleX = 1 + (1 - scaleY) * 0.7;

  // Ekspresi: exaggeration kaget segmen 1, fokus catat, senang penutup.
  const eyeScale = track(t, [[0, 1], [1.5, 1.35], [3.6, 1.3], [4.4, 1.05], [10.8, 1.15], [15, 1.1],
    [15.8, 0.95], [20, 0.95], [20.8, 1.1], [25, 1.1], [26.3, 1.25], [27.5, 1.3], [30, 1.25]]);
  const blinkPhase = t % 2.8;
  const blinkD = Math.abs(blinkPhase - 2.71);
  const blink = blinkD < 0.09 ? 0.08 + 0.92 * (blinkD / 0.09) : 1;
  const mouthW = track(t, [[0, 1], [1.5, 0.8], [3.6, 0.85], [4.4, 1.1], [15.8, 0.9], [20.8, 0.85], [26.3, 1.4], [27.5, 1.95], [30, 1.9]]);
  const mouthH = track(t, [[0, 1], [1.5, 1.7], [3.6, 1.5], [4.4, 0.7], [15.8, 0.5], [20.8, 0.4], [26.3, 1.1], [27.5, 1.15], [30, 1.05]]);
  const browRot = track(t, [[0, 0], [1.5, -18], [3.6, -14], [4.4, 0], [20.8, -10], [25, -8], [27.5, 12], [30, 10]]);
  const lookX = track(t, [[0, 0], [5, 0], [5.8, 10], [10, 10], [10.8, 13], [15, 13], [15.8, 0], [20, 0], [20.8, 9], [25, 9], [26.3, 0], [30, 0]]);
  const lookY = track(t, [[0, 0], [5.8, 6], [15, 4], [15.8, 9], [20, 9], [20.8, -8], [25, -8], [26.3, -10], [27.5, -4], [30, -2]]);

  // Secondary action: antena + ujung syal bergoyang fase bergeser dari badan.
  const antennaRot = Math.sin(t * 2.4 - 0.9) * 11 + Math.sin(t * 5.1 - 1.6) * 3;
  const scarfRot = 26 + Math.sin(t * 2.4 - 1.7) * 7;

  const armL = track(t, [[0, 18], [1.45, 18], [1.9, 125], [3.4, 125], [4.2, 30], [5, 30], [5.8, 55],
    [9.5, 55], [10.8, 25], [15, 25], [15.8, -38], [19.5, -38], [20.8, -105], [24.8, -105],
    [25.7, 40], [26.3, 140], [27.4, 140], [28, 115], [28.6, 145], [29.2, 115], [30, 130]])
    + Math.sin(t * 2.4 - 0.5) * 3;
  const armR = track(t, [[0, -18], [1.45, -18], [1.9, -125], [3.4, -125], [4.2, -30], [5, -30],
    [5.8, -75], [9.5, -75], [10.8, -95], [14.5, -95], [15.8, 38], [19.5, 38], [20.8, -25],
    [24.8, -25], [25.7, -40], [26.3, -140], [27.4, -140], [28, -115], [28.6, -145], [29.2, -115], [30, -130]])
    + Math.sin(t * 2.4 - 1.1) * 3;
  const legSwing = jumpY < -20 ? 14 : 0;

  const shadowScale = clamp01(1 + jumpY / 900);
  const barY = 412; // semua teks layar ter-render 2 baris

  // Koin tanah: muncul berjenjang (stagger) sesudah karakter mendarat.
  const groundCoins = [
    { x: 185, y: 1472, s: 64, at: 1.6 },
    { x: 845, y: 1502, s: 76, at: 1.85 },
    { x: 925, y: 1448, s: 52, at: 2.1 },
  ];

  // Segmen 3: koin melengkung ke gelas/tas; koin tengah smear 2 frame.
  const flyCoins = [
    { start: 10.7, tx: 838, ty: 905 },
    { start: 11.5, tx: 800, ty: 1215 },
    { start: 12.3, tx: 862, ty: 888 },
  ];
  const propIn = easeOut(seg01(t, 10.15, 10.85));
  const propOut = 1 - seg01(t, 15.0, 15.55);
  const propOpacity = propIn * propOut;
  const pulse = (at: number) => {
    const d = t - at;
    return d > 0 && d < 0.7 ? Math.sin(d * 18) * Math.exp(-d * 6) * 0.09 : 0;
  };
  const cupScale = 1 + pulse(11.95) + pulse(13.55);
  const bagScale = 1 + pulse(12.75);

  // Segmen 4: buku, pensil menulis, koin berat turun lambat 36 frame.
  const bookIn = easeOut(seg01(t, 15.3, 16.0));
  const bookOpacity = bookIn * (1 - seg01(t, 20.0, 20.45));
  const heavyP = eio(seg01(t, 16.2, 17.4)); // 36 frame: timing berat
  const heavySquash = t > 17.4 && t < 17.75 ? 0.84 + 0.16 * seg01(t, 17.4, 17.75) : 1;
  const pencilX = Math.sin(t * 7) * (t > 16.5 && t < 19.3 ? 16 : 0);
  const pencilY = Math.cos(t * 9.3) * (t > 16.5 && t < 19.3 ? 7 : 0);

  // Segmen 5: gelembung pikiran.
  const bubbleIn = spring(t - 20.4, { stiffness: 120, damping: 15 });
  const bubbleOpacity = clamp01(bubbleIn) * (1 - seg01(t, 24.85, 25.3));

  // Segmen 6: koin ditangkap lewat arcs, lalu dipegang di atas kepala.
  const catchP = eio(seg01(t, 25.9, 27.1));
  const catchX = t < 27.1 ? arc(980, 820, 540, catchP) : 540 + charX;
  const catchY = t < 27.1 ? arc(560, 400, 688, catchP) : 695 + charY;

  return (
    <div style={{ position: "absolute", inset: 0, background: "#0B1D3A", color: "#FFF7E6", overflow: "hidden", fontFamily: "sans-serif" }}>
      {/* Panggung (yang kena dolly), teks di luar panggung agar tetap zona aman */}
      <div style={{ position: "absolute", inset: 0, transform: `scale(${stageScale})`, transformOrigin: "540px 1080px" }}>
        <div style={{ position: "absolute", left: 190, top: 545, width: 700, height: 700, borderRadius: "50%", background: "#12325E", opacity: 0.85 }} />
        {[[150, 560], [920, 520], [120, 900], [950, 1080]].map(([x, y], i) => (
          <div key={i} style={{
            position: "absolute", left: x, top: y, width: 14, height: 14, borderRadius: "50%",
            background: "#7DD3FC", opacity: 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.7)),
          }} />
        ))}
        <div style={{ position: "absolute", left: -200, top: 1425, width: 1480, height: 560, background: "#0D2748" }} />
        <div style={{ position: "absolute", left: 90, top: 1392, width: 900, height: 92, borderRadius: "50%", background: "#16406B" }} />

        {/* Bayangan tanah mengikuti lompatan */}
        <div style={{
          position: "absolute", left: 540 + charX - 155 * shadowScale, top: 1452,
          width: 310 * shadowScale, height: 46, borderRadius: "50%",
          background: "rgba(0,0,0,0.38)", opacity: 0.45 + shadowScale * 0.4,
        }} />

        {groundCoins.map((c, i) => {
          const pop = spring(t - c.at, { stiffness: 170, damping: 14 });
          return <Coin key={i} x={c.x} y={c.y} size={c.s} opacity={clamp01(pop)} scaleX={Math.max(0.01, pop)} scaleY={Math.max(0.01, pop)} />;
        })}

        {/* Segmen 2: koin menetes bocor dari sisi badan */}
        {t > 4.9 && t < 10.4 && [0, 1, 2].map((i) => {
          const phase = ((t - 5 - i * 0.38) / 1.15) % 1;
          const p = clamp01(phase / 0.82);
          const x = arc(638, 735 + i * 26, 772 + i * 44, p);
          const y = mix(1175, 1448, Math.pow(p, 1.55));
          const op = phase < 0.82 ? seg01(phase, 0, 0.08) * (1 - seg01(p, 0.88, 1)) : 0;
          return <Coin key={i} x={x} y={y} size={54} opacity={op} rotate={p * 160} />;
        })}

        {/* Segmen 3: gelas + tas belanja dari primitif */}
        {t > 10 && t < 15.7 && (
          <div style={{ position: "absolute", inset: 0, opacity: propOpacity, transform: `translateX(${mix(130, 0, propIn) + (1 - propOut) * 160}px)` }}>
            <div style={{ position: "absolute", left: 838, top: 782, width: 27, height: 128, borderRadius: 14, background: "#14B8A6", transform: "rotate(17deg)", transformOrigin: "50% 100%" }} />
            <div style={{ position: "absolute", left: 758, top: 898, width: 164, height: 196, background: "#FB7185", clipPath: "polygon(0 0, 100% 0, 86% 100%, 14% 100%)", transform: `scale(${cupScale})`, transformOrigin: "50% 100%" }} />
            <div style={{ position: "absolute", left: 748, top: 874, width: 184, height: 36, borderRadius: 18, background: "#FFF7E6" }} />
            <div style={{ position: "absolute", left: 758, top: 1132, width: 104, height: 86, borderRadius: "52px 52px 0 0", border: "15px solid #0284C7", borderBottom: "none", boxSizing: "border-box" }} />
            <div style={{ position: "absolute", left: 712, top: 1192, width: 196, height: 212, borderRadius: 20, background: "#38BDF8", transform: `scale(${bagScale})`, transformOrigin: "50% 100%" }} />
          </div>
        )}

        {/* Segmen 3: koin terbang melengkung; koin tengah smear frame 362-363 */}
        {t > 10.5 && t < 14.1 && flyCoins.map((c, i) => {
          const p = eio(seg01(t, c.start, c.start + 1.25));
          const x = arc(575, 760, c.tx, p);
          const y = arc(1095, Math.min(1095, c.ty) - 300, c.ty, p);
          const op = seg01(t, c.start, c.start + 0.12) * (1 - seg01(p, 0.9, 1));
          const smear = i === 1 && (frame === 362 || frame === 363);
          return (
            <Coin key={i} x={x} y={y} size={58} opacity={op} rotate={p * 220}
              scaleX={(1 - p * 0.3) * (smear ? 2.3 : 1)} scaleY={(1 - p * 0.3) * (smear ? 0.72 : 1)} />
          );
        })}

        {/* Segmen 4: buku catatan + pensil primitif, garis tumbuh berjenjang */}
        {t > 15.1 && t < 20.6 && (
          <div style={{ position: "absolute", inset: 0, opacity: bookOpacity, zIndex: 5, transform: `translateY(${mix(90, 0, bookIn)}px)` }}>
            <div style={{ position: "absolute", left: 278, top: 1168, width: 384, height: 264, borderRadius: 22, background: "#0F766E", transform: "rotate(-4deg)" }} />
            <div style={{ position: "absolute", left: 296, top: 1184, width: 348, height: 232, borderRadius: 16, background: "#FFF7E6", transform: "rotate(-4deg)" }} />
            {[0, 1, 2].map((i) => (
              <div key={i} style={{
                position: "absolute", left: 344, top: 1242 + i * 52, height: 15, borderRadius: 8,
                width: 252 * easeOut(seg01(t, 16.6 + i * 0.85, 17.35 + i * 0.85)),
                background: "#94A3B8", transform: "rotate(-4deg)", transformOrigin: "0 50%",
              }} />
            ))}
            <div style={{
              position: "absolute", left: 618 + pencilX, top: 1108 + pencilY, width: 34, height: 216,
              borderRadius: 17, background: "#F59E0B", transform: "rotate(38deg)", transformOrigin: "50% 100%",
            }} />
            <div style={{
              position: "absolute", left: 566 + pencilX, top: 1288 + pencilY, width: 40, height: 52,
              background: "#FDE68A", clipPath: "polygon(50% 100%, 0 0, 100% 0)", transform: "rotate(38deg)",
            }} />
          </div>
        )}
        {t > 15.9 && t < 20.6 && (
          <Coin x={470} y={mix(730, 1160, heavyP) + (t > 17.75 ? breath * 2.5 : 0)} size={104}
            opacity={seg01(t, 15.95, 16.2) * bookOpacity} zIndex={6} scaleY={heavySquash} scaleX={2 - heavySquash > 1.16 ? 1.16 : 2 - heavySquash} />
        )}

        {/* Segmen 5: gelembung pikiran */}
        {t > 20.2 && t < 25.4 && (
          <div style={{
            position: "absolute", inset: 0, opacity: bubbleOpacity,
            transform: `scale(${0.7 + 0.3 * clamp01(bubbleIn)})`, transformOrigin: "700px 720px",
          }}>
            <div style={{ position: "absolute", left: 540, top: 792, width: 36, height: 36, borderRadius: "50%", background: "#FFF7E6" }} />
            <div style={{ position: "absolute", left: 582, top: 730, width: 56, height: 56, borderRadius: "50%", background: "#FFF7E6" }} />
            <div style={{ position: "absolute", left: 622, top: 542, width: 324, height: 208, borderRadius: "50%", background: "#FFF7E6" }} />
            <div style={{ position: "absolute", left: 622, top: 566, width: 324, textAlign: "center", fontSize: 132, fontWeight: 900, lineHeight: 1, color: "#0B1D3A" }}>?</div>
          </div>
        )}

        {/* Segmen 6: percik bintang sesudah tangkapan */}
        {t > 27 && [[248, 748], [806, 692], [868, 972]].map(([x, y], i) => {
          const pop = spring(t - (27.25 + i * 0.22), { stiffness: 170, damping: 13 });
          const tw = 0.82 + 0.18 * Math.sin(t * 6 + i * 2.1);
          return (
            <div key={i} style={{
              position: "absolute", left: x - 36, top: y - 36, width: 72, height: 72,
              background: "#FFC93C",
              clipPath: "polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)",
              opacity: clamp01(pop), transform: `scale(${Math.max(0.01, pop * tw)}) rotate(${Math.sin(t * 3 + i) * 14}deg)`,
            }} />
          );
        })}

        {/* KARAKTER: badan koin krem, syal teal, antena bintang */}
        <div style={{
          position: "absolute", left: 270, top: 770, width: 540, height: 720,
          transform: `translate(${charX}px, ${charY}px) scale(${scaleX}, ${scaleY})`,
          transformOrigin: "50% 92%",
        }}>
          <div style={{ position: "absolute", left: 188, top: 538, width: 54, height: 122, borderRadius: 27, background: "#0F766E", transform: `rotate(${legSwing}deg)`, transformOrigin: "50% 0" }} />
          <div style={{ position: "absolute", left: 300, top: 538, width: 54, height: 122, borderRadius: 27, background: "#0F766E", transform: `rotate(${-legSwing}deg)`, transformOrigin: "50% 0" }} />
          <div style={{ position: "absolute", left: 158, top: 640, width: 100, height: 44, borderRadius: 22, background: "#12325E" }} />
          <div style={{ position: "absolute", left: 284, top: 640, width: 100, height: 44, borderRadius: 22, background: "#12325E" }} />
          {/* badan bulat krem/kuning koin */}
          <div style={{ position: "absolute", left: 50, top: 88, width: 440, height: 462, borderRadius: "50%", background: "#FFE3A3", border: "10px solid #F2B544", boxSizing: "border-box" }} />
          <div style={{ position: "absolute", left: 86, top: 124, width: 368, height: 390, borderRadius: "50%", border: "6px solid rgba(232,155,28,0.5)", boxSizing: "border-box" }} />
          {/* pipi */}
          <div style={{ position: "absolute", left: 102, top: 316, width: 66, height: 38, borderRadius: "50%", background: "#FF9E9E", opacity: 0.8 }} />
          <div style={{ position: "absolute", left: 372, top: 316, width: 66, height: 38, borderRadius: "50%", background: "#FF9E9E", opacity: 0.8 }} />
          {/* mata besar + pupil mengikuti fokus */}
          <div style={{ position: "absolute", left: 150, top: 192, width: 84, height: 106, borderRadius: "50%", background: "#FFFFFF", transform: `scale(${eyeScale}, ${eyeScale * blink})` }} />
          <div style={{ position: "absolute", left: 306, top: 192, width: 84, height: 106, borderRadius: "50%", background: "#FFFFFF", transform: `scale(${eyeScale}, ${eyeScale * blink})` }} />
          <div style={{ position: "absolute", left: 175 + lookX, top: 226 + lookY, width: 34, height: 46, borderRadius: "50%", background: "#1F2937", transform: `scale(${eyeScale}, ${eyeScale * blink})` }} />
          <div style={{ position: "absolute", left: 331 + lookX, top: 226 + lookY, width: 34, height: 46, borderRadius: "50%", background: "#1F2937", transform: `scale(${eyeScale}, ${eyeScale * blink})` }} />
          {/* alis + mulut */}
          <div style={{ position: "absolute", left: 156, top: 168, width: 68, height: 15, borderRadius: 8, background: "#92400E", transform: `rotate(${-browRot}deg)` }} />
          <div style={{ position: "absolute", left: 316, top: 168, width: 68, height: 15, borderRadius: 8, background: "#92400E", transform: `rotate(${browRot}deg)` }} />
          <div style={{ position: "absolute", left: 243, top: 326, width: 54, height: 30, borderRadius: "50%", background: "#7C2D12", transform: `scale(${mouthW}, ${mouthH})` }} />
          {/* lengan kapsul */}
          <div style={{ position: "absolute", left: 40, top: 348, width: 50, height: 176, borderRadius: 25, background: "#F2B544", transform: `rotate(${armL}deg)`, transformOrigin: "50% 12%" }} />
          <div style={{ position: "absolute", left: 450, top: 348, width: 50, height: 176, borderRadius: 25, background: "#F2B544", transform: `rotate(${armR}deg)`, transformOrigin: "50% 12%" }} />
          {/* syal teal + ujung bergoyang (secondary action) */}
          <div style={{ position: "absolute", left: 92, top: 396, width: 356, height: 60, borderRadius: 30, background: "#14B8A6", transform: "rotate(-3deg)" }} />
          <div style={{ position: "absolute", left: 368, top: 442, width: 54, height: 104, borderRadius: 27, background: "#2DD4BF", transform: `rotate(${scarfRot}deg)`, transformOrigin: "50% 0" }} />
          {/* antena berujung bintang kecil */}
          <div style={{ position: "absolute", left: 264, top: 16, width: 13, height: 88, borderRadius: 7, background: "#0F766E", transform: `rotate(${antennaRot}deg)`, transformOrigin: "50% 100%" }} />
          <div style={{
            position: "absolute", left: 232 + Math.sin(t * 2.4 - 0.9) * 16, top: -34, width: 78, height: 78,
            background: "#FFC93C",
            clipPath: "polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)",
            transform: `rotate(${antennaRot * 1.4}deg)`,
          }} />
        </div>

        {/* Segmen 6: koin ditangkap lalu dipegang */}
        {t > 25.8 && <Coin x={catchX} y={catchY} size={94} opacity={seg01(t, 25.85, 26.05)} rotate={catchP * 200} />}
      </div>

      {/* Teks layar penonton, zona aman x 80-1000, y 140-1650 */}
      {TEXTS.map((text, i) => {
        const start = i * 5;
        const local = t - start;
        const op = ramp(frame, start * 30, start * 30 + 10) * (1 - seg01(t, start + 4.62, start + 5));
        const pop = spring(Math.max(0, local), { stiffness: 150, damping: 16 });
        return (
          <div key={i} style={{
            position: "absolute", left: 80, top: 172, width: 920, textAlign: "center",
            fontSize: 82, fontWeight: 900, lineHeight: 1.14, color: "#FFF7E6",
            textShadow: "0 6px 0 rgba(0,0,0,0.20)", opacity: op,
            transform: `translateY(${mix(46, 0, easeOut(seg01(local, 0, 0.45)))}px) scale(${0.94 + 0.06 * pop})`,
          }}>{text}</div>
        );
      })}
      <div style={{
        position: "absolute", left: 440, top: barY, width: 200, height: 14, borderRadius: 7,
        background: "#FFC93C", opacity: 0.95,
        transform: `scaleX(${0.55 + 0.45 * spring(Math.max(0, lt), { stiffness: 140, damping: 15 })})`,
      }} />
      <div style={{
        position: "absolute", left: 80, top: 1546, width: 920, textAlign: "center",
        fontSize: 47, fontWeight: 800, color: "#99F6E4",
        opacity: seg01(t, 27.8, 28.6),
        transform: `translateY(${mix(30, 0, easeOut(seg01(t, 27.8, 28.6)))}px)`,
      }}>Simpan buat akhir bulan.</div>
    </div>
  );
  };
  return <div style={{ position: "absolute", inset: 0 }}>{view}</div>;
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 900, view: Scene });

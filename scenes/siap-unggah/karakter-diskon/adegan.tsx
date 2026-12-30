import { film, mix, ramp, useFrame, easeOut, easeInOut, spring } from "raea";

// Siap unggah Karakter AveniaSTD: "Diskon Bukan Berarti Hemat".
// Adaptasi templat gaya resmi scenes/pilot-tahap1/karakter/ (karakter sama,
// props kartu/tagihan/kalender primitif RAEA). 1080x1920, 30fps,
// 900 frame = 30 detik. VO Orus ditangani induk, master ini tanpa audio.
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
  "Diskon besar belum tentu membuatmu hemat.",
  "Kamu tetap mengeluarkan uang untuk barang yang belum tentu perlu.",
  "Contohnya, harga turun dari dua ratus ribu menjadi seratus lima puluh ribu.",
  "Yang keluar tetap seratus lima puluh ribu, bukan yang kamu simpan.",
  "Sebelum membeli, tanya dulu: tanpa diskon, masih mau?",
  "Hemat itu menahan uang, bukan mengejar potongan.",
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

// Props paylater primitif RAEA: kartu, kalender, tagihan. Tanpa merek.
function Kartu(props: { x: number; y: number; w: number; opacity?: number; rotate?: number; scale?: number }) {
  const w = props.w, h = w * 0.625;
  return (
    <div style={{ position: "absolute", left: props.x - w / 2, top: props.y - h / 2, width: w, height: h,
      borderRadius: w * 0.07, background: "linear-gradient(135deg, #0F766E, #155E75)",
      border: "6px solid #2DD4BF", boxSizing: "border-box", opacity: props.opacity ?? 1,
      transform: `rotate(${props.rotate ?? 0}deg) scale(${props.scale ?? 1})`,
      boxShadow: "0 18px 0 rgba(0,0,0,0.22)" }}>
      <div style={{ position: "absolute", left: 0, top: h * 0.16, width: "100%", height: h * 0.14, background: "#0B1D3A", opacity: 0.55 }} />
      <div style={{ position: "absolute", left: w * 0.09, top: h * 0.44, width: w * 0.17, height: h * 0.2, borderRadius: 10, background: "#FFC93C" }} />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: w * (0.09 + i * 0.2), top: h * 0.78, width: w * 0.13, height: 13, borderRadius: 7, background: "#CCFBF1", opacity: 0.9 }} />
      ))}
    </div>
  );
}

function Kalender(props: { x: number; y: number; w: number; opacity?: number; rotate?: number; markP?: number }) {
  const w = props.w, h = w * 1.16;
  return (
    <div style={{ position: "absolute", left: props.x - w / 2, top: props.y - h / 2, width: w, height: h,
      borderRadius: 26, background: "#FFF7E6", boxSizing: "border-box", opacity: props.opacity ?? 1,
      transform: `rotate(${props.rotate ?? 0}deg)`, boxShadow: "0 18px 0 rgba(0,0,0,0.22)" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: h * 0.2, borderRadius: "26px 26px 0 0", background: "#FB7185" }} />
      {[0.22, 0.5, 0.78].map((fx, i) => (
        <div key={i} style={{ position: "absolute", left: w * fx - 11, top: -20, width: 22, height: 52, borderRadius: 11, background: "#94A3B8" }} />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const cx = w * (0.2 + (i % 4) * 0.2), cy = h * (0.36 + Math.floor(i / 4) * 0.19);
        const marked = i === 10;
        return (
          <div key={i} style={{ position: "absolute", left: cx - 17, top: cy - 17, width: 34, height: 34, borderRadius: "50%",
            background: marked ? "#FFC93C" : "#CBD5E1",
            transform: `scale(${marked ? 0.4 + 0.9 * (props.markP ?? 1) : 1})`,
            border: marked ? "6px solid #E89B1C" : "none", boxSizing: "border-box" }} />
        );
      })}
    </div>
  );
}

function Tagihan(props: { x: number; y: number; w: number; opacity?: number; rotate?: number; scaleX?: number; scaleY?: number }) {
  const w = props.w, h = w * 1.3;
  return (
    <div style={{ position: "absolute", left: props.x - w / 2, top: props.y - h / 2, width: w, height: h,
      borderRadius: 18, background: "#FFF7E6", boxSizing: "border-box", opacity: props.opacity ?? 1,
      transform: `rotate(${props.rotate ?? 0}deg) scale(${props.scaleX ?? 1}, ${props.scaleY ?? 1})`,
      boxShadow: "0 18px 0 rgba(0,0,0,0.22)" }}>
      <div style={{ position: "absolute", left: w * 0.1, top: h * 0.08, width: w * 0.5, height: 22, borderRadius: 11, background: "#0F766E" }} />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: w * 0.1, top: h * (0.22 + i * 0.13), width: w * (0.8 - i * 0.12), height: 16, borderRadius: 8, background: "#94A3B8" }} />
      ))}
      <div style={{ position: "absolute", left: w * 0.1, top: h * 0.64, width: w * 0.8, height: 10, borderRadius: 5, background: "#CBD5E1" }} />
      <div style={{ position: "absolute", left: w * 0.1, top: h * 0.72, width: w * 0.62, height: 30, borderRadius: 15, background: "#FFC93C" }} />
    </div>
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
  const charX = track(t, [[0, -430], [0.55, -430], [1.45, -130], [5, -130], [5.8, -150], [10, -150],
    [10.8, -150], [15, -150], [15.8, -170], [20, -170], [20.8, -80], [25, -80], [25.7, -10], [30, 0]]);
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
  const eyeScale = track(t, [[0, 1], [1.5, 1.3], [3.6, 1.28], [5.8, 1.22], [10, 1.12],
    [11.3, 1.38], [14.4, 1.3], [15.8, 0.95], [20, 0.95], [20.8, 1.12], [25, 1.05], [26.3, 1.25], [27.5, 1.3], [30, 1.25]]);
  const blinkPhase = t % 2.8;
  const blinkD = Math.abs(blinkPhase - 2.71);
  const blink = blinkD < 0.09 ? 0.08 + 0.92 * (blinkD / 0.09) : 1;
  const mouthW = track(t, [[0, 1], [1.5, 1.5], [4.4, 1.6], [5.8, 0.8], [10, 0.85], [11.3, 0.75], [15, 0.85], [15.8, 0.9], [20.8, 0.8], [24.4, 1.15], [26.3, 1.4], [27.5, 1.95], [30, 1.9]]);
  const mouthH = track(t, [[0, 1], [1.5, 1.15], [4.4, 1.05], [5.8, 1.45], [10, 1.2], [11.3, 1.7], [15, 1.3], [15.8, 0.5], [20.8, 0.45], [24.4, 0.8], [26.3, 1.1], [27.5, 1.15], [30, 1.05]]);
  const browRot = track(t, [[0, 0], [1.5, 14], [4.4, 10], [5.8, -16], [10, -12], [11.3, -20], [15, -14], [15.8, -6], [20.8, -12], [24.4, 4], [27.5, 12], [30, 10]]);
  const lookX = track(t, [[0, 0], [1.6, 12], [10, 12], [10.8, 13], [15, 13], [15.8, 12], [20, 12], [20.8, 9], [25, 9], [26.3, 0], [30, 0]]);
  const lookY = track(t, [[0, 0], [1.6, 2], [5.8, 4], [15, 6], [15.8, 6], [20, 6], [20.8, -6], [25, -8], [26.3, -10], [27.5, -4], [30, -2]]);

  // Secondary action: antena + ujung syal bergoyang fase bergeser dari badan.
  const antennaRot = Math.sin(t * 2.4 - 0.9) * 11 + Math.sin(t * 5.1 - 1.6) * 3;
  const scarfRot = 26 + Math.sin(t * 2.4 - 1.7) * 7;

  const armL = track(t, [[0, 18], [1.45, 18], [1.9, 125], [4.2, 125], [5, 40], [5.8, 35],
    [9.5, 35], [10.8, 30], [15, 30], [15.8, 45], [19.5, 45], [20.8, 95], [24.8, 95],
    [25.7, 40], [26.3, 140], [27.4, 140], [28, 115], [28.6, 145], [29.2, 115], [30, 130]])
    + Math.sin(t * 2.4 - 0.5) * 3;
  const armR = track(t, [[0, -18], [1.45, -18], [1.9, -125], [4.2, -125], [5, -60], [5.8, -95],
    [9.5, -95], [10.8, -105], [14.5, -80], [15.8, -100], [19.5, -100], [20.8, -35],
    [24.8, -35], [25.7, -40], [26.3, -140], [27.4, -140], [28, -115], [28.6, -145], [29.2, -115], [30, -130]])
    + Math.sin(t * 2.4 - 1.1) * 3;
  const legSwing = jumpY < -20 ? 14 : 0;

  const shadowScale = clamp01(1 + jumpY / 900);
  const barY = 512; // teks layar 2 baris di zona aman y288-1536

  // Koin tanah: muncul berjenjang (stagger) sesudah karakter mendarat.
  const groundCoins = [
    { x: 185, y: 1472, s: 64, at: 1.6 },
    { x: 845, y: 1502, s: 76, at: 1.85 },
    { x: 925, y: 1448, s: 52, at: 2.1 },
  ];

  // Beat 1: kartu melayang (staging satu fokus), koin kecil stagger di atasnya.
  const cardIn = spring(t - 0.95, { stiffness: 130, damping: 15 });
  const cardOpacity = clamp01(cardIn) * (1 - seg01(t, 5.0, 5.5));
  const cardFloat = Math.sin(t * 2.2) * 9;

  // Beat 2: kalender bulan depan; koin gaji melengkung (arcs) masuk kalender.
  const calIn = easeOut(seg01(t, 5.35, 6.05));
  const calOpacity = calIn * (1 - seg01(t, 10.0, 10.5));
  const gajiP = eio(seg01(t, 6.0, 7.2));
  const gajiX = arc(560, 700, 800, gajiP);
  const gajiY = arc(1060, 760, 1010, gajiP);
  const markP = spring(t - 7.25, { stiffness: 160, damping: 13 });

  // Beat 3: kursor klik kartu, lalu tagihan datang belakangan (timing berat
  // 27 frame), smear 2 frame pada tagihan di puncak kecepatan (frame 367-368).
  const clickIn = easeOut(seg01(t, 10.3, 10.9));
  const cursorP = eio(seg01(t, 10.55, 11.15));
  const cursorX = arc(920, 880, 762, cursorP);
  const cursorY = arc(660, 760, 872, cursorP);
  const press = t > 11.15 && t < 11.45 ? 0.92 : 1;
  const ringP = seg01(t, 11.15, 11.85);
  const billP = eio(seg01(t, 11.8, 12.7));
  const billX = mix(1180, 792, billP);
  const billSmear = frame === 367 || frame === 368;
  const billOpacity = seg01(t, 11.8, 12.0) * (1 - seg01(t, 15.0, 15.5));

  // Beat 4: tagihan besar + kaca pembesar; contoh ilustrasi berjenjang.
  const bigIn = easeOut(seg01(t, 15.3, 16.0));
  const bigOpacity = bigIn * (1 - seg01(t, 20.0, 20.45));
  const lensX = 622 + Math.sin(t * 1.9) * 24;
  const lensY = 884 + Math.cos(t * 1.6) * 18;

  // Beat 5: kalender + matahari pagi naik melengkung, moving hold karakter.
  const cal2In = easeOut(seg01(t, 20.35, 21.05));
  const cal2Opacity = cal2In * (1 - seg01(t, 25.0, 25.45));
  const sunP = eio(seg01(t, 20.7, 23.6));
  const sunX = arc(648, 760, 862, sunP);
  const sunY = arc(1010, 700, 742, sunP);

  // Segmen 6: koin ditangkap lewat arcs, lalu dipegang di atas kepala.
  const catchP = eio(seg01(t, 25.9, 27.1));
  const catchX = t < 27.1 ? arc(980, 840, 635, catchP) : 635 + charX;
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

        {/* Beat 1: kartu paylater melayang + koin stagger */}
        {t > 0.85 && t < 5.6 && (
          <div style={{ position: "absolute", inset: 0, opacity: cardOpacity }}>
            <Kartu x={762} y={884 + cardFloat} w={356} rotate={-8 + Math.sin(t * 2.2 - 0.6) * 2.5}
              scale={Math.max(0.01, cardIn)} />
            {[0, 1, 2].map((i) => {
              const pop = spring(t - (1.7 + i * 0.28), { stiffness: 170, damping: 13 });
              return <Coin key={i} x={648 + i * 112} y={648 - (i % 2) * 34 + Math.sin(t * 2.6 + i * 1.4) * 7}
                size={58} opacity={clamp01(pop)} scaleX={Math.max(0.01, pop)} scaleY={Math.max(0.01, pop)} />;
            })}
          </div>
        )}

        {/* Beat 2: kalender bulan depan, koin gaji masuk melengkung */}
        {t > 5.2 && t < 10.6 && (
          <div style={{ position: "absolute", inset: 0, opacity: calOpacity,
            transform: `translateX(${mix(140, 0, calIn)}px)` }}>
            <Kalender x={776} y={968 + Math.sin(t * 2.0) * 7} w={336} rotate={3 + Math.sin(t * 1.7) * 1.6} markP={clamp01(markP)} />
          </div>
        )}
        {t > 5.9 && t < 7.6 && (
          <Coin x={gajiX} y={gajiY} size={72} rotate={gajiP * 200}
            opacity={seg01(t, 6.0, 6.2) * (1 - seg01(gajiP, 0.9, 1))} />
        )}

        {/* Beat 3: kartu ditekan kursor, tagihan meluncur belakangan */}
        {t > 10.2 && t < 15.6 && (
          <div style={{ position: "absolute", inset: 0, opacity: clickIn * (1 - seg01(t, 15.0, 15.5)) }}>
            <Kartu x={742} y={852 + Math.sin(t * 2.2) * 7} w={344} rotate={-6} scale={press} />
            {ringP > 0 && ringP < 1 && (
              <div style={{ position: "absolute", left: 762 - 30 - ringP * 85, top: 872 - 30 - ringP * 85,
                width: 60 + ringP * 170, height: 60 + ringP * 170, borderRadius: "50%",
                border: "9px solid #FFC93C", boxSizing: "border-box", opacity: 1 - ringP }} />
            )}
            <div style={{ position: "absolute", left: cursorX, top: cursorY, width: 64, height: 84,
              background: "#FFF7E6", clipPath: "polygon(0 0, 100% 62%, 58% 66%, 76% 100%, 52% 100%, 38% 70%, 0 100%)",
              opacity: 1 - seg01(t, 12.1, 12.6), transform: `rotate(-8deg) scale(${press === 1 ? 1 : 0.88})`,
              transformOrigin: "0 0" }} />
          </div>
        )}
        {t > 11.75 && t < 15.6 && (
          <Tagihan x={billX} y={1236 + Math.sin(t * 2.1) * 6} w={292} rotate={5} scaleX={billSmear ? 1.55 : 1}
            scaleY={billSmear ? 0.82 : 1} opacity={billOpacity} />
        )}

        {/* Beat 4: tagihan besar, contoh ilustrasi, kaca pembesar */}
        {t > 15.2 && t < 20.55 && (
          <div style={{ position: "absolute", inset: 0, opacity: bigOpacity,
            transform: `translateY(${mix(90, 0, bigIn)}px)` }}>
            <Tagihan x={786} y={1068} w={384} rotate={2} />
            <div style={{ position: "absolute", left: 660, top: 1046, width: 310, textAlign: "center",
              fontSize: 34, fontWeight: 800, lineHeight: 1.3, color: "#0B1D3A",
              opacity: seg01(t, 15.9, 16.4) }}>Contoh: Rp200rb</div>
            <div style={{ position: "absolute", left: 660, top: 1114, width: 310, textAlign: "center",
              fontSize: 34, fontWeight: 800, lineHeight: 1.3, color: "#0B1D3A",
              opacity: seg01(t, 16.5, 17.0) }}>turun jadi</div>
            <div style={{ position: "absolute", left: 660, top: 1182, width: 310, textAlign: "center",
              fontSize: 42, fontWeight: 900, lineHeight: 1.3, color: "#92400E",
              opacity: seg01(t, 17.1, 17.6) }}>Rp150rb</div>
            <div style={{ position: "absolute", left: lensX - 88, top: lensY - 88, width: 176, height: 176,
              borderRadius: "50%", border: "17px solid #14B8A6", boxSizing: "border-box",
              background: "rgba(125,211,252,0.18)" }} />
            <div style={{ position: "absolute", left: lensX + 58, top: lensY + 66, width: 34, height: 128,
              borderRadius: 17, background: "#0F766E", transform: "rotate(-42deg)", transformOrigin: "50% 0" }} />
          </div>
        )}

        {/* Beat 5: kalender besok + matahari pagi */}
        {t > 20.25 && t < 25.55 && (
          <div style={{ position: "absolute", inset: 0, opacity: cal2Opacity }}>
            <Kalender x={788} y={1076 + Math.sin(t * 2.0 + 1) * 7} w={318} rotate={-3 + Math.sin(t * 1.7 + 1) * 1.6} markP={clamp01(spring(t - 23.7, { stiffness: 160, damping: 13 }))} />
            <div style={{ position: "absolute", left: sunX - 62, top: sunY - 62, width: 124, height: 124,
              borderRadius: "50%", background: "#FFC93C", border: "8px solid #E89B1C", boxSizing: "border-box",
              opacity: seg01(t, 20.7, 21.2) }} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} style={{ position: "absolute", left: sunX - 7, top: sunY - 108, width: 14, height: 38,
                borderRadius: 7, background: "#FFC93C", opacity: seg01(t, 21.2, 21.8),
                transform: `rotate(${i * 45 + t * 14}deg)`, transformOrigin: "50% 108px" }} />
            ))}
          </div>
        )}

        {/* Beat 6: kartu rapi di tanah + tanda centang */}
        {t > 25.2 && (
          <div style={{ position: "absolute", inset: 0, opacity: seg01(t, 25.5, 26.1) }}>
            <Kartu x={806} y={1326} w={296} rotate={6} />
            <div style={{ position: "absolute", left: 872, top: 1186, width: 96, height: 96, borderRadius: "50%",
              background: "#14B8A6", border: "7px solid #FFF7E6", boxSizing: "border-box",
              transform: `scale(${Math.max(0.01, spring(t - 27.3, { stiffness: 160, damping: 13 }))})` }}>
              <div style={{ position: "absolute", left: 20, top: 44, width: 34, height: 15, borderRadius: 8,
                background: "#FFF7E6", transform: "rotate(42deg)" }} />
              <div style={{ position: "absolute", left: 38, top: 30, width: 52, height: 15, borderRadius: 8,
                background: "#FFF7E6", transform: "rotate(-48deg)" }} />
            </div>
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

      {/* Teks layar penonton, zona aman x 86-994, y 288-1536 */}
      {TEXTS.map((text, i) => {
        const start = i * 5;
        const local = t - start;
        const op = ramp(frame, start * 30, start * 30 + 10) * (1 - seg01(t, start + 4.62, start + 5));
        const pop = spring(Math.max(0, local), { stiffness: 150, damping: 16 });
        return (
          <div key={i} style={{
            position: "absolute", left: 86, top: 300, width: 908, textAlign: "center",
            fontSize: i === 3 ? 68 : 76, fontWeight: 900, lineHeight: 1.14, color: "#FFF7E6",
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
    </div>
  );
  };
  return <div style={{ position: "absolute", inset: 0 }}>{view}</div>;
}

export default film({ width: 1080, height: 1920, fps: 30, frames: 900, view: Scene });

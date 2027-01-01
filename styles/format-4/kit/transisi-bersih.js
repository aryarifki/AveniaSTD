/**
 * Kit transisi bersih — Format 4 (infografis-data)
 * HyperFrames + GSAP deterministik (timeline paused, di-seek via hf-seek).
 *
 * Aturan wajib:
 * - z-index: bg_far (dongker+grid+glow) 10 | beat belakang 20 | beat masuk/masker 30 | aksen transisi 40 | hud_fixed 50
 * - Semua beat selain beat aktif awal dimulai dengan { autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }.
 * - Satu transisi selesai sebelum beat berikutnya masuk (kecuali crossfade_lembut eksplisit 14–21 frame).
 * - Tepat di akhir transisi, beat lama wajib di-set autoAlpha: 0, visibility: "hidden" tanpa sisa angka/kartu.
 * - Semua animasi clipPath wajib memakai gsap.fromTo() dengan bentuk awal & akhir sepadan.
 */

export function initBeats(tl, beatSelectors, activeIndex = 0) {
  beatSelectors.forEach((sel, i) => {
    const isActive = i === activeIndex;
    const state = {
      autoAlpha: isActive ? 1 : 0,
      visibility: isActive ? "visible" : "hidden",
      pointerEvents: "none",
      zIndex: isActive ? 20 : 15,
      clipPath: "inset(0% 0% 0% 0%)",
      x: 0,
      y: 0,
      scale: 1,
    };
    if (typeof gsap !== "undefined") gsap.set(sel, state);
    tl.set(sel, state, 0);
  });
}

/**
 * 1. geser_kartu (14–21 frame @ 30fps) — Sekuensial bersih, nol overlap.
 * Beat lama keluar penuh dan disembunyikan dulu, baru beat baru masuk.
 */
export function geserKartu(tl, oldSel, newSel, startTime, duration = 18 / 30, distance = 1120) {
  const exitDur = duration * 0.45;
  const enterDur = duration - exitDur;

  tl.set(oldSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, startTime);
  tl.set(newSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime);

  tl.fromTo(
    oldSel,
    { x: 0, autoAlpha: 1 },
    { x: -distance, autoAlpha: 0, duration: exitDur, ease: "power3.in", overwrite: "auto", immediateRender: false },
    startTime
  );
  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", x: 0, zIndex: 15 }, startTime + exitDur);

  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 30 }, startTime + exitDur);
  tl.fromTo(
    newSel,
    { x: distance, autoAlpha: 0 },
    { x: 0, autoAlpha: 1, duration: enterDur, ease: "power4.out", overwrite: "auto", immediateRender: false },
    startTime + exitDur
  );
  tl.set(newSel, { zIndex: 20 }, startTime + duration);
}

/**
 * 2. grid_wipe (14–21 frame @ 30fps) — Masker inset() sepadan + garis sapuan.
 */
export function gridWipe(tl, oldSel, newSel, barSel, startTime, duration = 16 / 30) {
  tl.set(oldSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, startTime);
  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 30 }, startTime);
  if (barSel) {
    tl.set(barSel, { autoAlpha: 1, visibility: "visible", zIndex: 40 }, startTime);
    tl.fromTo(barSel, { x: 0 }, { x: 1080, duration, ease: "power3.inOut", overwrite: "auto", immediateRender: false }, startTime);
  }

  tl.fromTo(
    newSel,
    { clipPath: "inset(0% 100% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration, ease: "power3.inOut", overwrite: "auto", immediateRender: false },
    startTime
  );

  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + duration);
  if (barSel) tl.set(barSel, { autoAlpha: 0, visibility: "hidden", x: 0 }, startTime + duration);
  tl.set(newSel, { zIndex: 20, clipPath: "inset(0% 0% 0% 0%)" }, startTime + duration);
}

/**
 * Pastikan isi beat baru sudah terlihat (autoAlpha: 1, visibility: "visible")
 * saat transisi reveal dimulai — mencegah reveal membuka beat kosong.
 */
function ensureVisible(tl, sel, zIndex, time) {
  tl.set(sel, { autoAlpha: 1, visibility: "visible", zIndex }, time);
}

/**
 * Hitung diameter piksel untuk clip-path: circle(pct% at origin)
 * sesuai spesifikasi CSS Shapes: reference length = hypot(W, H) / sqrt(2).
 */
function irisDiameterPx(pct, width = 1080, height = 1920) {
  const refLen = Math.hypot(width, height) / Math.SQRT2;
  return (pct / 100) * refLen * 2;
}

/**
 * Ambil dimensi stage elemen target jika tersedia di DOM.
 */
function getStageSize(sel) {
  if (typeof document === "undefined") return { width: 1080, height: 1920 };
  const target = Array.isArray(sel) ? sel[0] : sel;
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el || !el.clientWidth || !el.clientHeight) return { width: 1080, height: 1920 };
  return { width: el.clientWidth, height: el.clientHeight };
}

/**
 * 3. glow_iris (14–21 frame @ 30fps) — Masker circle() sepadan + cincin border konstan.
 * Cincin dianimasikan via width/height (bukan scale) agar border tidak menebal berlebihan.
 */
export function glowIris(tl, oldSel, newSel, ringSel, startTime, duration = 16 / 30, origin = "50% 50%") {
  const { width, height } = getStageSize(newSel);
  const startDiam = irisDiameterPx(0, width, height);
  const endDiam = irisDiameterPx(150, width, height);
  const [cx = "50%", cy = "50%"] = origin.trim().split(/\s+/);

  ensureVisible(tl, oldSel, 20, startTime);
  ensureVisible(tl, newSel, 30, startTime);
  if (ringSel) {
    tl.set(ringSel, {
      autoAlpha: 1,
      visibility: "visible",
      zIndex: 40,
      left: cx,
      top: cy,
      marginLeft: 0,
      marginTop: 0,
      xPercent: -50,
      yPercent: -50,
      scale: 1,
    }, startTime);
    tl.fromTo(
      ringSel,
      { width: startDiam, height: startDiam, autoAlpha: 0.9 },
      { width: endDiam, height: endDiam, autoAlpha: 0, duration, ease: "power2.out", overwrite: "auto", immediateRender: false },
      startTime
    );
  }

  tl.fromTo(
    newSel,
    { clipPath: `circle(0% at ${origin})` },
    { clipPath: `circle(150% at ${origin})`, duration, ease: "power2.out", overwrite: "auto", immediateRender: false },
    startTime
  );

  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + duration);
  if (ringSel) tl.set(ringSel, { autoAlpha: 0, visibility: "hidden" }, startTime + duration);
  tl.set(newSel, { zIndex: 20, clipPath: `circle(150% at ${origin})` }, startTime + duration);
}

/**
 * 4. crossfade_lembut (14–21 frame @ 30fps) — Satu-satunya crossfade resmi repo.
 * Overlap eksplisit dan terbatas hanya di dalam jendela durasi ini; beat lama
 * wajib ditutup penuh (autoAlpha: 0, visibility: "hidden") di akhir frame.
 */
export function crossfadeLembut(tl, oldSel, newSel, startTime, duration = 18 / 30) {
  ensureVisible(tl, oldSel, 20, startTime);
  tl.set(newSel, { autoAlpha: 0, visibility: "hidden", zIndex: 30 }, startTime);

  tl.to(oldSel, { autoAlpha: 0, duration, ease: "power2.inOut", overwrite: "auto", immediateRender: false }, startTime);
  tl.fromTo(newSel, { autoAlpha: 0 }, { autoAlpha: 1, duration, ease: "power2.inOut", overwrite: "auto", immediateRender: false }, startTime);

  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + duration);
  tl.set(newSel, { zIndex: 20 }, startTime + duration);
}

/**
 * Katalog bersama (`skills/_bersama/katalog-transisi/SKILL.md`):
 * spillWipe, splitCurtain, ringIris, slashWipe.
 */
export function spillWipe(tl, oldSel, newSel, spillSel, startTime, duration = 10 / 30) {
  const half = duration * 0.5;
  ensureVisible(tl, oldSel, 20, startTime);
  tl.set(spillSel, { autoAlpha: 1, visibility: "visible", zIndex: 40 }, startTime);

  tl.fromTo(
    spillSel,
    { clipPath: "polygon(0% 100%, 50% 100%, 100% 100%, 100% 100%, 0% 100%)" },
    { clipPath: "polygon(0% 0%, 50% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: half, ease: "power3.in", overwrite: "auto", immediateRender: false },
    startTime
  );
  // Swap tepat di titik tutup penuh (tidak ada frame kosong di antara beat)
  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + half);
  ensureVisible(tl, newSel, 20, startTime + half);

  tl.fromTo(
    spillSel,
    { clipPath: "polygon(0% 0%, 50% 0%, 100% 0%, 100% 100%, 0% 100%)" },
    { clipPath: "polygon(0% 0%, 50% 0%, 100% 0%, 100% 0%, 0% 0%)", duration: half, ease: "power3.out", overwrite: "auto", immediateRender: false },
    startTime + half
  );
  tl.set(spillSel, { autoAlpha: 0, visibility: "hidden" }, startTime + duration);
}

export function splitCurtain(tl, oldLeftSel, oldRightSel, newSel, startTime, duration = 9 / 30) {
  ensureVisible(tl, newSel, 20, startTime);
  tl.set([oldLeftSel, oldRightSel], { autoAlpha: 1, visibility: "visible", zIndex: 30, x: 0 }, startTime);

  tl.fromTo(oldLeftSel, { clipPath: "inset(0% 50% 0% 0%)", x: 0 }, { clipPath: "inset(0% 50% 0% 0%)", x: -560, duration, ease: "power3.inOut", overwrite: "auto", immediateRender: false }, startTime);
  tl.fromTo(oldRightSel, { clipPath: "inset(0% 0% 0% 50%)", x: 0 }, { clipPath: "inset(0% 0% 0% 50%)", x: 560, duration, ease: "power3.inOut", overwrite: "auto", immediateRender: false }, startTime);

  tl.set([oldLeftSel, oldRightSel], { autoAlpha: 0, visibility: "hidden", x: 0, zIndex: 15 }, startTime + duration);
}

/**
 * ring_iris (5–10 frame @ 30fps):
 * - Isi beat baru sudah autoAlpha: 1 sejak startTime (reveal membuka konten nyata, bukan kosong).
 * - Cincin dikunci ke jari-jari clip-path via width/height (bukan scale) agar border tetap konstan.
 */
export function ringIris(tl, oldSel, newSel, ringSel, startTime, duration = 8 / 30, origin = "50% 50%") {
  const { width, height } = getStageSize(newSel);
  const startPct = 0;
  const endPct = 150;
  const startDiam = irisDiameterPx(startPct, width, height);
  const endDiam = irisDiameterPx(endPct, width, height);
  const [cx = "50%", cy = "50%"] = origin.trim().split(/\s+/);

  ensureVisible(tl, oldSel, 20, startTime);
  ensureVisible(tl, newSel, 30, startTime);
  if (ringSel) {
    tl.set(ringSel, {
      autoAlpha: 1,
      visibility: "visible",
      zIndex: 40,
      left: cx,
      top: cy,
      marginLeft: 0,
      marginTop: 0,
      xPercent: -50,
      yPercent: -50,
      scale: 1,
    }, startTime);
    tl.fromTo(
      ringSel,
      { width: startDiam, height: startDiam, autoAlpha: 1 },
      { width: endDiam, height: endDiam, autoAlpha: 0.9, duration, ease: "power2.out", overwrite: "auto", immediateRender: false },
      startTime
    );
  }

  tl.fromTo(
    newSel,
    { clipPath: `circle(${startPct}% at ${origin})` },
    { clipPath: `circle(${endPct}% at ${origin})`, duration, ease: "power2.out", overwrite: "auto", immediateRender: false },
    startTime
  );

  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + duration);
  if (ringSel) tl.set(ringSel, { autoAlpha: 0, visibility: "hidden" }, startTime + duration);
  tl.set(newSel, { zIndex: 20, clipPath: `circle(${endPct}% at ${origin})` }, startTime + duration);
}

/**
 * slash_wipe (6–10 frame @ 30fps):
 * - Isi beat baru sudah autoAlpha: 1 sejak startTime (reveal membuka konten nyata, bukan kosong).
 * - Bilah (bladeSel, ukuran penuh stage `inset: 0`) dikunci ke tepi terdepan polygon clip
 *   yang sama dengan ease & durasi identik sehingga tidak pernah keluar frame lebih awal.
 */
export function slashWipe(tl, oldSel, newSel, bladeSel, startTime, duration = 8 / 30, options = {}) {
  const skew = options.skew ?? 28; // kemiringan diagonal dalam % lebar stage
  const halfBlade = options.bladeHalfWidth ?? 1.6; // setengah lebar bilah dalam % lebar stage
  const ease = options.ease ?? "power3.inOut";

  const topStart = 0;
  const topEnd = 100 + skew;
  const botStart = -skew;
  const botEnd = 100;

  ensureVisible(tl, oldSel, 20, startTime);
  ensureVisible(tl, newSel, 30, startTime);

  const revealStart = `polygon(-100% 0%, ${topStart}% 0%, ${botStart}% 100%, -100% 100%)`;
  const revealEnd = `polygon(-100% 0%, ${topEnd}% 0%, ${botEnd}% 100%, -100% 100%)`;

  if (bladeSel) {
    const bladeStart = `polygon(${topStart - halfBlade}% 0%, ${topStart + halfBlade}% 0%, ${botStart + halfBlade}% 100%, ${botStart - halfBlade}% 100%)`;
    const bladeEnd = `polygon(${topEnd - halfBlade}% 0%, ${topEnd + halfBlade}% 0%, ${botEnd + halfBlade}% 100%, ${botEnd - halfBlade}% 100%)`;

    tl.set(bladeSel, {
      autoAlpha: 1,
      visibility: "visible",
      zIndex: 40,
      inset: 0,
      x: 0,
      y: 0,
      xPercent: 0,
      yPercent: 0,
      rotation: 0,
    }, startTime);
    tl.fromTo(
      bladeSel,
      { clipPath: bladeStart },
      { clipPath: bladeEnd, duration, ease, overwrite: "auto", immediateRender: false },
      startTime
    );
  }

  tl.fromTo(
    newSel,
    { clipPath: revealStart },
    { clipPath: revealEnd, duration, ease, overwrite: "auto", immediateRender: false },
    startTime
  );

  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + duration);
  if (bladeSel) tl.set(bladeSel, { autoAlpha: 0, visibility: "hidden" }, startTime + duration);
  tl.set(newSel, { zIndex: 20, clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }, startTime + duration);
}

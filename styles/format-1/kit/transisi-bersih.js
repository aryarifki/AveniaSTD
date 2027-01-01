/**
 * Kit transisi bersih — Format 1 (karakter)
 * HyperFrames + GSAP deterministik (timeline paused, di-seek via hf-seek).
 *
 * Kontrak:
 * - Semua beat selain beat aktif awal dimulai dengan autoAlpha: 0, visibility: "hidden".
 * - Satu transisi selesai sebelum beat berikutnya masuk; tidak ada sisa elemen beat lama.
 * - clipPath wajib gsap.fromTo() dengan bentuk awal dan akhir sepadan.
 */

export function initBeats(tl, beatSelectors, activeIndex = 0) {
  beatSelectors.forEach((sel, i) => {
    const isActive = i === activeIndex;
    tl.set(sel, {
      autoAlpha: isActive ? 1 : 0,
      visibility: isActive ? "visible" : "hidden",
      pointerEvents: "none",
      zIndex: isActive ? 20 : 15,
      clipPath: "circle(150% at 50% 50%)",
      x: 0,
      y: 0,
      scale: 1,
    }, 0);
  });
}

/**
 * Iris panggung navy bersih (14–17 frame @ 30fps).
 * Beat lama ditutup/disembunyikan penuh sebelum beat baru menetap.
 */
export function irisNavy(tl, oldSel, newSel, startTime, duration = 16 / 30, origin = "50% 50%") {
  const half = duration * 0.45;
  const openDur = duration - half;

  tl.set(oldSel, { zIndex: 30, autoAlpha: 1, visibility: "visible" }, startTime);
  tl.set(newSel, { zIndex: 20, autoAlpha: 0, visibility: "hidden" }, startTime);

  // Tahap 1: beat lama menyusut ke pusat (tanpa overlap visual dengan beat baru)
  tl.fromTo(
    oldSel,
    { clipPath: `circle(150% at ${origin})` },
    { clipPath: `circle(0% at ${origin})`, duration: half, ease: "power3.in", overwrite: "auto", immediateRender: false },
    startTime
  );
  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + half);

  // Tahap 2: beat baru membuka penuh dari pusat
  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 30 }, startTime + half);
  tl.fromTo(
    newSel,
    { clipPath: `circle(0% at ${origin})` },
    { clipPath: `circle(150% at ${origin})`, duration: openDur, ease: "power3.out", overwrite: "auto", immediateRender: false },
    startTime + half
  );
  tl.set(newSel, { zIndex: 20, clipPath: "circle(150% at 50% 50%)" }, startTime + duration);
}

/**
 * Properti/beat swap bersih (12 frame @ 30fps): beat lama keluar penuh dulu,
 * lalu beat baru masuk tanpa tumpang tindih di layar.
 */
export function swapBersih(tl, oldSel, newSel, startTime, duration = 12 / 30) {
  const exitDur = duration * 0.5;
  const enterDur = duration - exitDur;

  tl.set(oldSel, { zIndex: 20 }, startTime);
  tl.to(oldSel, { x: -480, autoAlpha: 0, duration: exitDur, ease: "power3.in", overwrite: "auto", immediateRender: false }, startTime);
  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", x: 0, zIndex: 15 }, startTime + exitDur);

  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 30 }, startTime + exitDur);
  tl.fromTo(
    newSel,
    { x: 480, autoAlpha: 0 },
    { x: 0, autoAlpha: 1, duration: enterDur, ease: "power4.out", overwrite: "auto", immediateRender: false },
    startTime + exitDur
  );
  tl.set(newSel, { zIndex: 20 }, startTime + duration);
}

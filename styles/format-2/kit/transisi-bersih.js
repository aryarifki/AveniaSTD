/**
 * Kit transisi bersih — Format 2 (poster-kinetik)
 * HyperFrames + GSAP deterministik (timeline paused, di-seek via hf-seek).
 *
 * Aturan wajib:
 * - z-index: bg_far 10 | beat belakang 20 | beat masker/keluar 30 | penutup transisi 40 | hud_fixed 50
 * - Setiap beat tidak aktif diinisialisasi { autoAlpha: 0, visibility: "hidden", pointerEvents: "none" }.
 * - Tepat di akhir jendela transisi, beat lama & lapisan penutup wajib di-set autoAlpha: 0, visibility: "hidden".
 * - Semua animasi clipPath wajib memakai gsap.fromTo() dengan bentuk awal & akhir sepadan.
 */

export function initBeats(tl, beatSelectors, activeIndex = 0) {
  beatSelectors.forEach((sel, i) => {
    const isActive = i === activeIndex;
    tl.set(sel, {
      autoAlpha: isActive ? 1 : 0,
      visibility: isActive ? "visible" : "hidden",
      pointerEvents: "none",
      zIndex: isActive ? 20 : 15,
      clipPath: "inset(0% 0% 0% 0%)",
      x: 0,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
    }, 0);
  });
}

export function splitCurtain(tl, oldLeftSel, oldRightSel, newSel, startTime, duration = 9 / 30) {
  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, startTime);
  tl.set([oldLeftSel, oldRightSel], { autoAlpha: 1, visibility: "visible", zIndex: 30, x: 0 }, startTime);

  tl.fromTo(oldLeftSel, { clipPath: "inset(0% 50% 0% 0%)", x: 0 }, { clipPath: "inset(0% 50% 0% 0%)", x: -560, duration, ease: "power3.inOut", overwrite: "auto", immediateRender: false }, startTime);
  tl.fromTo(oldRightSel, { clipPath: "inset(0% 0% 0% 50%)", x: 0 }, { clipPath: "inset(0% 0% 0% 50%)", x: 560, duration, ease: "power3.inOut", overwrite: "auto", immediateRender: false }, startTime);

  tl.set([oldLeftSel, oldRightSel], { autoAlpha: 0, visibility: "hidden", x: 0, zIndex: 15 }, startTime + duration);
}

export function ringIris(tl, oldSel, newSel, ringSel, startTime, duration = 7 / 30, origin = "50% 50%") {
  tl.set(oldSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, startTime);
  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 30 }, startTime);
  if (ringSel) {
    tl.set(ringSel, { autoAlpha: 1, visibility: "visible", zIndex: 40 }, startTime);
    tl.fromTo(ringSel, { scale: 0.16, autoAlpha: 1 }, { scale: 2.6, autoAlpha: 0, duration, ease: "power2.out", overwrite: "auto", immediateRender: false }, startTime);
  }

  tl.fromTo(
    newSel,
    { clipPath: `circle(8% at ${origin})` },
    { clipPath: `circle(150% at ${origin})`, duration, ease: "power2.out", overwrite: "auto", immediateRender: false },
    startTime
  );

  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + duration);
  if (ringSel) tl.set(ringSel, { autoAlpha: 0, visibility: "hidden" }, startTime + duration);
  tl.set(newSel, { zIndex: 20, clipPath: "circle(150% at 50% 50%)" }, startTime + duration);
}

export function slashWipe(tl, oldSel, newSel, bladeSel, startTime, duration = 7 / 30) {
  tl.set(oldSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, startTime);
  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 30 }, startTime);
  if (bladeSel) {
    tl.set(bladeSel, { autoAlpha: 1, visibility: "visible", zIndex: 40 }, startTime);
    tl.fromTo(bladeSel, { xPercent: -120 }, { xPercent: 120, duration, ease: "power3.inOut", overwrite: "auto", immediateRender: false }, startTime);
  }

  tl.fromTo(
    newSel,
    { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
    { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", duration, ease: "power3.inOut", overwrite: "auto", immediateRender: false },
    startTime
  );

  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + duration);
  if (bladeSel) tl.set(bladeSel, { autoAlpha: 0, visibility: "hidden" }, startTime + duration);
  tl.set(newSel, { zIndex: 20 }, startTime + duration);
}

export function spillWipe(tl, oldSel, newSel, spillSel, startTime, duration = 10 / 30) {
  const half = duration * 0.5;
  tl.set(oldSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, startTime);
  tl.set(spillSel, { autoAlpha: 1, visibility: "visible", zIndex: 40 }, startTime);

  tl.fromTo(
    spillSel,
    { clipPath: "polygon(0% 100%, 50% 100%, 100% 100%, 100% 100%, 0% 100%)" },
    { clipPath: "polygon(0% 0%, 50% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: half, ease: "power3.in", overwrite: "auto", immediateRender: false },
    startTime
  );
  // Swap bersih saat tertutup penuh
  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, startTime + half);
  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, startTime + half);

  tl.fromTo(
    spillSel,
    { clipPath: "polygon(0% 0%, 50% 0%, 100% 0%, 100% 100%, 0% 100%)" },
    { clipPath: "polygon(0% 0%, 50% 0%, 100% 0%, 100% 0%, 0% 0%)", duration: half, ease: "power3.out", overwrite: "auto", immediateRender: false },
    startTime + half
  );
  tl.set(spillSel, { autoAlpha: 0, visibility: "hidden" }, startTime + duration);
}

export function flashBlur(tl, oldSel, newSel, flashSel, startTime, duration = 7 / 30) {
  const half = duration * 0.5;
  tl.set(flashSel, { autoAlpha: 0, visibility: "visible", zIndex: 40 }, startTime);
  tl.to(flashSel, { autoAlpha: 1, duration: half, ease: "power2.in", overwrite: "auto", immediateRender: false }, startTime);
  tl.to(oldSel, { scale: 1.35, filter: "blur(10px)", duration: half, ease: "power3.in", overwrite: "auto", immediateRender: false }, startTime);

  // Swap bersih tepat di puncak kilat
  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", scale: 1, filter: "blur(0px)", zIndex: 15 }, startTime + half);
  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, startTime + half);

  tl.fromTo(newSel, { scale: 0.9 }, { scale: 1, duration: half, ease: "power3.out", overwrite: "auto", immediateRender: false }, startTime + half);
  tl.to(flashSel, { autoAlpha: 0, duration: half, ease: "power2.out", overwrite: "auto", immediateRender: false }, startTime + half);
  tl.set(flashSel, { autoAlpha: 0, visibility: "hidden" }, startTime + duration);
}

export function contrastCut(tl, oldSel, newSel, cutTime) {
  tl.set(oldSel, { autoAlpha: 0, visibility: "hidden", zIndex: 15 }, cutTime);
  tl.set(newSel, { autoAlpha: 1, visibility: "visible", zIndex: 20 }, cutTime);
}

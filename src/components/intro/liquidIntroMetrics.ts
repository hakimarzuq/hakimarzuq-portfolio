import { PROFILE } from "@/data/profile";

export interface MeasuredMetrics {
  vw: number;
  vh: number;
  legalFontPx: number;
  brandFontPx: number;
  navFontPx: number;
  navCenterX: number;
  navCenterY: number;
  wordDxToCenter: number[];
  letterStartX: number[];
  letterStartY: number[];
  letterTargetX: number[];
  letterTargetY: number[];
}

// =============================================================================
// Timing Constants (ms) — Snappy, One-Breath Motion Graphics (v6.2)
// =============================================================================
export const LEGAL_WORDS = PROFILE.legalName.split(" "); // ["Adli", "Hakimarzuq", "Sabekti"]
export const LETTERS = Array.from(PROFILE.handle); // ["h","a","k","i","m","a","r","z","u","q"]

export const T_APPEAR_END = 1220; // Act I: Bold legal name emerges calmly
export const T_MORPH_START = 1520; // Brief 300ms breath to read full legal name
export const T_MORPH_DUR = 880; // Act II: Organic suction morph (0.88s)
export const T_MORPH_END = T_MORPH_START + T_MORPH_DUR; // 2400ms
export const T_FLIGHT_START = 2940; // Act III: Snappy 0.54s crisp hold on bold "hakimarzuq"
export const STAGGER_MS = 6; // Subtle 6ms ripple that levels out before landing
export const LETTER_FLIGHT_MS = 1040; // Fluid curved arc flight per letter
export const T_FLIGHT_END =
  T_FLIGHT_START + (LETTERS.length - 1) * STAGGER_MS + LETTER_FLIGHT_MS; // 4034ms
export const FLIGHT_TOTAL_DUR = T_FLIGHT_END - T_FLIGHT_START; // 1094ms
export const T_WAVE_START =
  T_FLIGHT_START + Math.round(FLIGHT_TOTAL_DUR * 0.82); // Early 82% Hero reveal overlap
export const T_CROSSFADE_MS = 150; // Fast 150ms crossfade as final letter stops
export const T_WAVE_DUR = 1550; // Act V: Smooth porcelain wave sweeps off-screen
export const T_TOTAL_END = T_WAVE_START + T_WAVE_DUR; // 5387ms

export function createDefaultIntroMetrics(): MeasuredMetrics {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  return {
    vw,
    vh,
    legalFontPx: 54,
    brandFontPx: 72,
    navFontPx: 17,
    navCenterX: 72,
    navCenterY: 32,
    wordDxToCenter: LEGAL_WORDS.map(() => 0),
    letterStartX: LETTERS.map(() => vw * 0.5),
    letterStartY: LETTERS.map(() => vh * 0.5),
    letterTargetX: LETTERS.map(() => 72),
    letterTargetY: LETTERS.map(() => 32),
  };
}

interface MeasureIntroElements {
  wordEls: (HTMLSpanElement | null)[];
  letterEls: (HTMLSpanElement | null)[];
  brandRowEl: HTMLDivElement | null;
  navEl: HTMLAnchorElement | null;
}

/**
 * Measures exact untransformed centers for every legal word, display letter,
 * and target letter inside `#navbar-logo` using DOM Range rects.
 */
export function measureIntroMetrics({
  wordEls,
  letterEls,
  brandRowEl,
  navEl,
}: MeasureIntroElements): MeasuredMetrics {
  const vw = Math.max(1, window.innerWidth);
  const vh = Math.max(1, window.innerHeight);

  // Temporarily reset transforms to read exact untransformed layout boxes
  const prevWordTransforms = wordEls.map((el) => el?.style.transform ?? "");
  const prevLetterTransforms = letterEls.map((el) => el?.style.transform ?? "");
  const prevBrandTransform = brandRowEl?.style.transform ?? "";

  wordEls.forEach((el) => {
    if (el) el.style.transform = "none";
  });
  letterEls.forEach((el) => {
    if (el) el.style.transform = "none";
  });
  if (brandRowEl) {
    brandRowEl.style.transform = "none";
  }

  const legalEl = wordEls[1] ?? wordEls[0];
  const legalFontPx = legalEl
    ? parseFloat(window.getComputedStyle(legalEl).fontSize) || 54
    : 54;

  const brandSampleEl = letterEls[0];
  const brandFontPx = brandSampleEl
    ? parseFloat(window.getComputedStyle(brandSampleEl).fontSize) || 72
    : 72;

  const wordDxToCenter = LEGAL_WORDS.map((_, idx) => {
    const el = wordEls[idx];
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return vw * 0.5 - (r.left + r.width * 0.5);
  });

  const letterStartX: number[] = [];
  const letterStartY: number[] = [];
  LETTERS.forEach((_, idx) => {
    const el = letterEls[idx];
    if (el) {
      const r = el.getBoundingClientRect();
      letterStartX.push(r.left + r.width * 0.5);
      letterStartY.push(r.top + r.height * 0.5);
    } else {
      letterStartX.push(vw * 0.5);
      letterStartY.push(vh * 0.5);
    }
  });

  let navFontPx = 17;
  let navCenterX = vw < 640 ? 68 : 88;
  let navCenterY = 32;
  let navLeft = navCenterX - 44;
  let navWidth = 88;

  if (navEl) {
    const nr = navEl.getBoundingClientRect();
    if (nr.width > 0 && nr.height > 0) {
      navFontPx = parseFloat(window.getComputedStyle(navEl).fontSize) || 17;
      navCenterX = nr.left + nr.width * 0.5;
      navCenterY = nr.top + nr.height * 0.5;
      navLeft = nr.left;
      navWidth = nr.width;
    }
  }

  const displayMinX = Math.min(...letterStartX);
  const displayMaxX = Math.max(...letterStartX);
  const displaySpan = Math.max(1, displayMaxX - displayMinX);

  const letterTargetX: number[] = [];
  const letterTargetY: number[] = [];

  const textNode =
    navEl &&
    navEl.firstChild &&
    navEl.firstChild.nodeType === Node.TEXT_NODE &&
    (navEl.firstChild.textContent?.length ?? 0) >= LETTERS.length
      ? navEl.firstChild
      : null;

  LETTERS.forEach((_, idx) => {
    if (textNode) {
      try {
        const range = document.createRange();
        range.setStart(textNode, idx);
        range.setEnd(textNode, idx + 1);
        const rr = range.getBoundingClientRect();
        if (rr.width > 0 && rr.height > 0) {
          letterTargetX.push(rr.left + rr.width * 0.5);
          letterTargetY.push(rr.top + rr.height * 0.5);
          return;
        }
      } catch {
        // Fall through to proportional fallback
      }
    }
    const frac = (letterStartX[idx] - displayMinX) / displaySpan;
    letterTargetX.push(navLeft + frac * navWidth);
    letterTargetY.push(navCenterY);
  });

  // Restore previous transforms before next paint
  wordEls.forEach((el, idx) => {
    if (el) el.style.transform = prevWordTransforms[idx] ?? "";
  });
  letterEls.forEach((el, idx) => {
    if (el) el.style.transform = prevLetterTransforms[idx] ?? "";
  });
  if (brandRowEl) {
    brandRowEl.style.transform = prevBrandTransform;
  }

  return {
    vw,
    vh,
    legalFontPx,
    brandFontPx,
    navFontPx,
    navCenterX,
    navCenterY,
    wordDxToCenter,
    letterStartX,
    letterStartY,
    letterTargetX,
    letterTargetY,
  };
}

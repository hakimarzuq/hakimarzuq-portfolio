import { PROFILE } from "@/data/profile";
import { clamp01 } from "@/lib/motion";

export const LEGAL_TEXT = PROFILE.legalName; // "Adli Hakimarzuq Sabekti"
export const BRAND_TEXT = PROFILE.handle; // "hakimarzuq"

export interface LegalCharToken {
  char: string;
  isSpace: boolean;
  /** Index among visible (non-space) letters: 0..20, or -1 for spaces */
  visIndex: number;
}

export const BRAND_LETTERS: readonly string[] = Array.from(BRAND_TEXT);
export const ORBIT_DOT_COUNT = BRAND_LETTERS.length; // 10 chunky dots -> 1-to-1 with "hakimarzuq"

/**
 * Tokenize "Adli Hakimarzuq Sabekti" into per-character descriptors.
 */
export const LEGAL_TOKENS: readonly LegalCharToken[] = (() => {
  const tokens: LegalCharToken[] = [];
  let visIndex = 0;
  for (let i = 0; i < LEGAL_TEXT.length; i++) {
    const char = LEGAL_TEXT[i];
    const isSpace = char === " ";
    if (isSpace) {
      tokens.push({ char, isSpace: true, visIndex: -1 });
    } else {
      tokens.push({ char, isSpace: false, visIndex });
      visIndex++;
    }
  }
  return tokens;
})();

export const VISIBLE_LEGAL_COUNT = LEGAL_TOKENS.filter((t) => !t.isSpace).length;

/**
 * 10 evenly distributed launch anchors spanning the full width of "Adli Hakimarzuq Sabekti"
 * (from 'A' on the far left to 'i' on the far right) so all 10 chunky dots emerge cleanly
 * across the entire phrase with zero extra or disappearing dots mid-orbit.
 */
export const DOT_LAUNCH_ANCHORS: readonly number[] = Array.from(
  { length: ORBIT_DOT_COUNT },
  (_, k) =>
    Math.round((k * (VISIBLE_LEGAL_COUNT - 1)) / Math.max(1, ORBIT_DOT_COUNT - 1))
);

export interface Point2D {
  x: number;
  y: number;
}

export interface KineticIntroLayout {
  vw: number;
  vh: number;
  cx: number;
  cy: number;
  orbitRadius: number;
  dotSize: number;
  legalPoints: Point2D[];
  brandPoints: Point2D[];
  brandCenterX: number;
  brandCenterY: number;
  brandWidth: number;
  navCenterX: number;
  navCenterY: number;
  navScale: number;
}

// =============================================================================
// Timing Constants (ms) — Golden 5.0-Second Smooth Swiss Tempo (Zero-Lag)
// =============================================================================

// Act I: Gentle emergence of "Adli Hakimarzuq Sabekti" (0–560ms) + 600ms calm reading hold
// (Hero 3D WebGL compiles & uploads all 6 cached covers silently during the 0.58s–1.16s stillness!)
export const T_APPEAR_STAGGER = 14;
export const T_APPEAR_LETTER_DUR = 280;
export const T_POP_START = 1160;

// Act II: Smooth crisp pop -> graceful spiral float -> composed 10-dot orbital spin
export const T_POP_STAGGER = 20;
export const T_POP_LETTER_DUR = 150;
export const T_DOT_LAUNCH_DELAY = 55;
export const T_DOT_LAUNCH_DUR = 520;

// Act III: Flowing tangential domino peel -> solid-black swap & silky trampoline wave
export const T_SWOOP_START = 2760;
export const T_SWOOP_STAGGER = 42;
export const T_SWOOP_DUR = 340;
export const T_LETTER_BOUNCE_DUR = 560;

// Act IV: Poised brand beat -> velvety curved glide docking at exact 5.0s (Option A)
export const T_FLIGHT_START = 4200;
export const T_FLIGHT_DUR = 820;
export const T_FLIGHT_END = T_FLIGHT_START + T_FLIGHT_DUR; // 5020ms

// Act V: Early 50% Hero 3D reveal overlap -> Hero already open right as logo docks at 5.0s
export const T_WAVE_START = T_FLIGHT_START + Math.round(T_FLIGHT_DUR * 0.5); // 4610ms
export const T_CROSSFADE_MS = 140;
export const T_WAVE_DUR = 660;
export const T_TOTAL_END = T_WAVE_START + T_WAVE_DUR; // 5270ms

// =============================================================================
// Kinetic Easing, Orbital Dynamics & Trampoline Spring Math
// =============================================================================

/** Smooth overshoot pop curve for chunky dot birth */
export function easeOutBack(t: number, overshoot = 1.55): number {
  const x = clamp01(t);
  const u = x - 1;
  return 1 + (overshoot + 1) * u * u * u + overshoot * u * u;
}

/**
 * Velvety damped elastic spring for the "Search" letter trampoline wave:
 * 0.0 -> ~1.26 (buoyant lift) -> ~0.92 (soft dip) -> ~1.02 -> 1.00
 */
export function dampedSpring(t: number, frequency = 11.2, damping = 4.5): number {
  const x = clamp01(t);
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const decay = Math.exp(-damping * x);
  const raw = 1 - decay * Math.cos(frequency * x);
  const tailBlend = x > 0.85 ? (x - 0.85) / 0.15 : 0;
  return raw * (1 - tailBlend) + tailBlend;
}

/**
 * Composed, silky clockwise orbital angle (~1.95 rad/s):
 * Smooth gentle spiral settle -> unhurried sculptural cruise -> graceful flow into peel-off.
 */
export function getOrbitAngle(elapsedMs: number): number {
  const tSec = Math.max(0, (elapsedMs - T_POP_START) * 0.001);
  return (
    1.95 * tSec +
    0.26 * (1 - Math.exp(-2.6 * tSec)) -
    0.08 * Math.sin(Math.min(tSec, 2.5) * (Math.PI / 1.25))
  );
}

/**
 * Evenly spaced base angles (36 deg apart) for the 10 chunky orbiting dots,
 * ordered counter-clockwise on a clockwise-spinning wheel so dots 0..9 peel
 * sequentially in a smooth sweeping cascade into "h a k i m a r z u q".
 */
export function getPrimaryBaseAngle(dotIndex: number): number {
  const step = (Math.PI * 2) / ORBIT_DOT_COUNT;
  return Math.PI * 0.82 - dotIndex * step;
}

/**
 * Measures exact glyph centers for every visible letter of "Adli Hakimarzuq Sabekti",
 * every letter of centered "hakimarzuq", and the exact target anchor of `#navbar-logo`.
 * Resets transforms temporarily so resize re-measurement is always 100% accurate.
 */
export function measureKineticIntroLayout(
  navEl: HTMLAnchorElement | null,
  legalSpans: (HTMLSpanElement | null)[],
  brandGroupEl: HTMLDivElement | null,
  brandSpans: (HTMLSpanElement | null)[]
): KineticIntroLayout {
  const vw = typeof window !== "undefined" ? Math.max(1, window.innerWidth) : 1440;
  const vh = typeof window !== "undefined" ? Math.max(1, window.innerHeight) : 900;
  const cx = vw * 0.5;
  const cy = vh * 0.5;

  const prevGroupTransform = brandGroupEl?.style.transform ?? "";
  if (brandGroupEl) brandGroupEl.style.transform = "none";

  const prevLegalTransforms = legalSpans.map((el) => {
    const prev = el?.style.transform ?? "";
    if (el) el.style.transform = "none";
    return prev;
  });
  const prevBrandTransforms = brandSpans.map((el) => {
    const prev = el?.style.transform ?? "";
    if (el) el.style.transform = "none";
    return prev;
  });

  const legalPoints: Point2D[] = legalSpans.map((el, idx) => {
    if (!el) return { x: cx + (idx - 10) * 20, y: cy };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
  });

  const brandPoints: Point2D[] = brandSpans.map((el, idx) => {
    if (!el) return { x: cx + (idx - 4.5) * 34, y: cy };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
  });

  const brandRect = brandGroupEl?.getBoundingClientRect();
  const brandCenterX =
    brandRect && brandRect.width > 0 ? brandRect.left + brandRect.width * 0.5 : cx;
  const brandCenterY =
    brandRect && brandRect.height > 0 ? brandRect.top + brandRect.height * 0.5 : cy;
  const brandWidth = brandRect && brandRect.width > 0 ? brandRect.width : 420;
  const brandFontPx = brandGroupEl
    ? parseFloat(window.getComputedStyle(brandGroupEl).fontSize) || 82
    : 82;

  if (brandGroupEl) brandGroupEl.style.transform = prevGroupTransform;
  legalSpans.forEach((el, i) => {
    if (el) el.style.transform = prevLegalTransforms[i];
  });
  brandSpans.forEach((el, i) => {
    if (el) el.style.transform = prevBrandTransforms[i];
  });

  let navCenterX = vw < 640 ? 60 : 78;
  let navCenterY = 32;
  let navScale = 12 / Math.max(1, brandFontPx);

  if (navEl && typeof window !== "undefined") {
    const nr = navEl.getBoundingClientRect();
    if (nr.width > 0 && nr.height > 0) {
      navCenterX = nr.left + nr.width * 0.5;
      navCenterY = nr.top + nr.height * 0.5;
      navScale = nr.width / Math.max(1, brandWidth);
    }
  }

  // Sculptural chunky proportions matching the "Search" reference (~2.5x dot spacing)
  const dotSize = Math.min(34, Math.max(15, brandFontPx * 0.36));
  const orbitRadius = Math.min(134, Math.max(66, Math.min(vw, vh) * 0.145));

  return {
    vw,
    vh,
    cx,
    cy,
    orbitRadius,
    dotSize,
    legalPoints,
    brandPoints,
    brandCenterX,
    brandCenterY,
    brandWidth,
    navCenterX,
    navCenterY,
    navScale,
  };
}

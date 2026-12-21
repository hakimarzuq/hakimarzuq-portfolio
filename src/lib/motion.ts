/** Shared Framer Motion editorial ease-out curve */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function clamp01(value: number): number {
  return value <= 0 ? 0 : value >= 1 ? 1 : value;
}

export function easeOutCubic(t: number): number {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

export function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(edge1 - edge0, 0.0001));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Exact CSS-spec cubic-bezier(x1, y1, x2, y2) solver using Newton-Raphson
 * with bisection fallback for deterministic 60fps JS / WebGL curves.
 */
export function createCubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): (x: number) => number {
  const ax = 1 - 3 * x2 + 3 * x1;
  const bx = 3 * x2 - 6 * x1;
  const cx = 3 * x1;

  const ay = 1 - 3 * y2 + 3 * y1;
  const by = 3 * y2 - 6 * y1;
  const cy = 3 * y1;

  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;
  const sampleSlopeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;

    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sampleX(t) - x;
      if (Math.abs(err) < 1e-6) return sampleY(t);
      const slope = sampleSlopeX(t);
      if (Math.abs(slope) < 1e-6) break;
      t -= err / slope;
    }

    let lo = 0;
    let hi = 1;
    t = x;
    for (let i = 0; i < 12; i++) {
      const sx = sampleX(t);
      if (Math.abs(sx - x) < 1e-6) break;
      if (sx < x) lo = t;
      else hi = t;
      t = (lo + hi) * 0.5;
    }
    return sampleY(t);
  };
}

/** Exact cubic-bezier(0.76, 0, 0.24, 1) used by LiquidIntro arc & Hero shared-element morph */
export const easeLiquidArc = createCubicBezier(0.76, 0, 0.24, 1);

/** Exact cubic-bezier(0.22, 1, 0.36, 1) for gentle emergence */
export const easeGentleOut = createCubicBezier(0.22, 1, 0.36, 1);

export type CaseStudyTransitionState =
  | "idle"
  | "expanding"
  | "open"
  | "collapsing";

export interface ProjectSelectionOrigin {
  source: "hero" | "catalogue";
  /** Clean artwork-only snapshot (no corner metadata text) for 0ms pixel-locked Hero handoff */
  snapshotUrl?: string;
}

export const CASE_STUDY_TOP_BAR_H = 64;
export const EXPAND_DURATION_MS = 700;
export const NEIGHBOR_FADE_MS = 250;
export const META_FADE_MS = 200;
export const REVERSE_TEXT_OUT_MS = 200;
export const REVERSE_COLLAPSE_MS = 680;
export const REVERSE_TOTAL_MS = REVERSE_TEXT_OUT_MS + REVERSE_COLLAPSE_MS;

export interface HeroBannerBox {
  width: number;
  height: number;
  top: number;
}

/**
 * Exact Full-Bleed 100vw Hero Stage Box matching pure CSS to the subpixel:
 *   width:  100vw
 *   height: min(clamp(380px, 76vh, 820px), 100vw * 9 / 16)
 * On standard 16:9 viewports, 100vw / 76vh = 2.34:1 (exact 21:9 match for wide covers!).
 */
export function getHeroBannerBox(vw: number, vh: number): HeroBannerBox {
  const clampedH = Math.min(820, Math.max(380, vh * 0.76));
  const height = Math.min(clampedH, vw * (9 / 16));
  return { width: vw, height, top: CASE_STUDY_TOP_BAR_H };
}

/**
 * Shared sRGB wing color used identically by both the WebGL fragment shader (post-sRGB)
 * and DOM Hero Banner background so 3D -> DOM handoff has 0/255 brightness/color shift.
 */
export function getHeroWingHex(project: {
  thumbnail?: string;
  visualMotif: string;
}): string {
  if (project.thumbnail) return "#070709";
  switch (project.visualMotif) {
    case "coop":
      return "#070708";
    case "combat":
      return "#fafaf8";
    case "horror":
      return "#050506";
    case "diorama":
      return "#f2f2ef";
    case "web3d":
      return "#08080a";
    case "fullstack":
    default:
      return "#f4f4f1";
  }
}

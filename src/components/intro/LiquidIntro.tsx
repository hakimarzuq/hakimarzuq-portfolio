"use client";

import {
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  clamp01,
  easeGentleOut,
  easeLiquidArc,
  smootherstep,
} from "@/lib/motion";
import { acquireBodyScrollLock } from "@/lib/scrollLock";
import {
  createDefaultIntroMetrics,
  FLIGHT_TOTAL_DUR,
  LEGAL_WORDS,
  LETTER_FLIGHT_MS,
  LETTERS,
  measureIntroMetrics,
  STAGGER_MS,
  T_APPEAR_END,
  T_CROSSFADE_MS,
  T_FLIGHT_END,
  T_FLIGHT_START,
  T_MORPH_DUR,
  T_MORPH_END,
  T_MORPH_START,
  T_TOTAL_END,
  T_WAVE_DUR,
  T_WAVE_START,
  type MeasuredMetrics,
} from "./liquidIntroMetrics";

export type IntroStage = "playing" | "docked" | "revealing" | "done";

interface LiquidIntroProps {
  wordmarkRef: RefObject<HTMLAnchorElement | null>;
  onStageChange: (stage: IntroStage) => void;
}

/**
 * Pure Solid-Black SVG Gooey Liquid Intro (v6.2):
 * 1. Zero-Pop Continuous Interpolation with gentle 12 / -4.2 matrix threshold.
 * 2. Organic Suction Morph (0.88s): "Adli" & "Sabekti" pull deep behind center.
 * 3. Per-Letter Cohesive Arc Flight: 10 letters depart along a shared curved spine
 *    with synchronized baseline leveling, clearing gooey filter by t = 0.62.
 * 4. One-Breath Overlap: corner wave & Hero 3D begin at 82% of flight + 150ms crossfade.
 */
export function LiquidIntro({
  wordmarkRef,
  onStageChange,
}: LiquidIntroProps) {
  const [done, setDone] = useState(false);
  const [revealing, setRevealing] = useState(false);

  const rawId = useId();
  const filterId = `liquid-goo-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const stageRef = useRef<IntroStage>("playing");
  const releaseScrollLockRef = useRef<(() => void) | null>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement | null>(null);
  const matrixRef = useRef<SVGFEColorMatrixElement | null>(null);
  const inkLayerRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const waveCrestRef = useRef<HTMLDivElement | null>(null);
  const brandRowRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let rafId = 0;

    const releaseScrollLock = () => {
      releaseScrollLockRef.current?.();
      releaseScrollLockRef.current = null;
    };

    const emitStage = (next: IntroStage) => {
      if (stageRef.current === next) return;
      stageRef.current = next;
      if (next === "revealing" || next === "docked" || next === "done") {
        setRevealing(true);
      }
      onStageChange(next);
    };

    const finishAll = () => {
      releaseScrollLock();
      emitStage("done");
      setDone(true);
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      rafId = requestAnimationFrame(finishAll);
      return () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
      };
    }

    releaseScrollLockRef.current = acquireBodyScrollLock();

    // Attach/detach SVG filter ONLY while p === 0 (exact identity -> Zero Pop)
    let lastGooKey = "";
    let filterAttached = false;
    const setFilterAttached = (active: boolean) => {
      if (active === filterAttached || !inkLayerRef.current) return;
      filterAttached = active;
      inkLayerRef.current.style.filter = active ? `url(#${filterId})` : "none";
    };

    const setGoo = (p: number, stdDev: number, allowFilter: boolean) => {
      const clampedP = clamp01(p);
      const clampedBlur = Math.max(0, stdDev);
      const alphaScale = 1 + clampedP * 11;
      const alphaOffset = clampedP * -4.2;

      const blurStr = clampedBlur < 0.001 ? "0" : clampedBlur.toFixed(2);
      const scaleStr = clampedP < 0.001 ? "1" : alphaScale.toFixed(2);
      const offsetStr = clampedP < 0.001 ? "0" : alphaOffset.toFixed(2);
      const nextKey = `${blurStr}|${scaleStr}|${offsetStr}`;

      if (nextKey !== lastGooKey) {
        lastGooKey = nextKey;
        if (blurRef.current) {
          blurRef.current.setAttribute("stdDeviation", blurStr);
        }
        if (matrixRef.current) {
          matrixRef.current.setAttribute(
            "values",
            `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${scaleStr} ${offsetStr}`
          );
        }
      }

      setFilterAttached(allowFilter);
    };

    let metrics: MeasuredMetrics = createDefaultIntroMetrics();

    const measureAll = () => {
      metrics = measureIntroMetrics({
        wordEls: wordRefs.current,
        letterEls: letterRefs.current,
        brandRowEl: brandRowRef.current,
        navEl: wordmarkRef.current,
      });
    };

    const handleResize = () => {
      measureAll();
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const fontGate =
      typeof document !== "undefined" && document.fonts?.ready
        ? Promise.race([
            document.fonts.ready,
            new Promise<void>((resolve) => setTimeout(resolve, 500)),
          ])
        : Promise.resolve();

    fontGate.then(() => {
      if (cancelled) return;
      measureAll();
      setGoo(0, 0, false);

      let startTime = 0;

      const tick = (now: number) => {
        if (cancelled) return;
        if (startTime === 0) startTime = now;
        const elapsed = now - startTime;

        const {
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
        } = metrics;

        const navScale = navFontPx / Math.max(1, brandFontPx);
        const legalToBrandScale = brandFontPx / Math.max(1, legalFontPx);
        const brandToLegalScale = legalFontPx / Math.max(1, brandFontPx);

        // 1. CONTINUOUS ZERO-POP GOOEY FILTER PARAMETERS (p & stdDeviation)
        let gooP = 0;
        let gooStdDev = 0;

        if (elapsed >= T_MORPH_START && elapsed <= T_MORPH_END) {
          const u = clamp01((elapsed - T_MORPH_START) / T_MORPH_DUR);
          const bell = Math.pow(Math.sin(Math.PI * u), 1.15);
          const peakMorphBlur = Math.min(5.8, Math.max(4.4, vw * 0.0042));
          gooP = 0.85 * bell;
          gooStdDev = peakMorphBlur * bell;
        } else if (elapsed >= T_FLIGHT_START && elapsed <= T_FLIGHT_END) {
          const flightT = clamp01((elapsed - T_FLIGHT_START) / FLIGHT_TOTAL_DUR);
          const peakFlightBlur = Math.min(5.6, Math.max(4.4, vw * 0.0045));

          if (flightT < 0.15) {
            const ramp = smootherstep(0, 0.15, flightT);
            gooP = 0.88 * ramp;
            gooStdDev = peakFlightBlur * ramp;
          } else if (flightT < 0.4) {
            const holdFrac = (flightT - 0.15) / 0.25;
            gooP = 0.88 - 0.08 * holdFrac;
            gooStdDev = peakFlightBlur * (1 - 0.18 * holdFrac);
          } else if (flightT < 0.62) {
            const clearT = smootherstep(0.4, 0.62, flightT);
            gooP = 0.8 * (1 - clearT);
            gooStdDev = peakFlightBlur * 0.82 * (1 - clearT);
          }
        }

        const inMorphWindow =
          elapsed >= T_MORPH_START - 50 && elapsed <= T_MORPH_END + 40;
        const inFlightGooWindow =
          elapsed >= T_FLIGHT_START - 50 &&
          elapsed <= T_FLIGHT_START + FLIGHT_TOTAL_DUR * 0.65;

        setGoo(gooP, gooStdDev, inMorphWindow || inFlightGooWindow);

        // 2. ACT I & II: "Adli Hakimarzuq Sabekti" SUCTION MORPH -> CENTER
        const morphU = clamp01((elapsed - T_MORPH_START) / T_MORPH_DUR);
        const suction = easeLiquidArc(morphU);
        const morphWaveEnv = Math.sin(Math.PI * morphU);

        LEGAL_WORDS.forEach((_, idx) => {
          const el = wordRefs.current[idx];
          if (!el) return;

          if (elapsed > T_MORPH_END + 20) {
            el.style.opacity = "0";
            return;
          }

          const wordAppearStart = idx * 120;
          const wordAppearDur = T_APPEAR_END - (LEGAL_WORDS.length - 1) * 120;
          const wordAppearT = clamp01(
            (elapsed - wordAppearStart) / wordAppearDur
          );
          const appear = easeGentleOut(wordAppearT);
          const riseY = (1 - appear) * 14;

          if (elapsed < T_MORPH_START) {
            el.style.opacity = appear.toFixed(4);
            el.style.transform = `translate3d(0px, ${riseY.toFixed(2)}px, 0) scale(1)`;
            return;
          }

          const isSide = idx !== 1;
          const dx = (wordDxToCenter[idx] ?? 0) * (isSide ? 1.06 : 1) * suction;
          const waveY =
            idx === 0 ? -3.0 * morphWaveEnv : idx === 2 ? 3.0 * morphWaveEnv : 0;
          const scale = isSide
            ? 1 - 0.52 * suction
            : 1 + (legalToBrandScale - 1) * suction;

          const fadeOut = isSide
            ? 1 - smootherstep(0.7, 0.96, morphU)
            : 1 - smootherstep(0.54, 0.8, morphU);

          el.style.opacity = (appear * fadeOut).toFixed(4);
          el.style.transform = `translate3d(${dx.toFixed(2)}px, ${waveY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        });

        // 3. ACT II-END, III & IV: 10-LETTER "hakimarzuq" COHESIVE LIQUID ARC
        const brandRowEl = brandRowRef.current;
        if (brandRowEl) {
          if (elapsed < T_MORPH_START) {
            brandRowEl.style.opacity = "0";
            brandRowEl.style.transform = "scale(1)";
          } else if (elapsed < T_FLIGHT_START) {
            const brandIn = smootherstep(0.26, 0.56, morphU);
            const scaleIn =
              brandToLegalScale + (1 - brandToLegalScale) * suction;
            brandRowEl.style.opacity = brandIn.toFixed(4);
            brandRowEl.style.transform = `scale(${scaleIn.toFixed(4)})`;
          } else {
            brandRowEl.style.opacity = "1";
            brandRowEl.style.transform = "scale(1)";
          }
        }

        const sharedFlightRaw = clamp01(
          (elapsed - T_FLIGHT_START) / FLIGHT_TOTAL_DUR
        );
        const sharedFlightEase = easeLiquidArc(sharedFlightRaw);
        const sharedInv = 1 - sharedFlightEase;

        const spineX = vw * 0.5 + (navCenterX - vw * 0.5) * 0.38;
        const spineY = vh * 0.5 + (navCenterY - vh * 0.5) * 0.9;

        LETTERS.forEach((_, idx) => {
          const el = letterRefs.current[idx];
          if (!el) return;

          if (elapsed < T_FLIGHT_START) {
            el.style.transform = "translate3d(0px, 0px, 0) scale(1)";
            return;
          }

          const letterStart = T_FLIGHT_START + idx * STAGGER_MS;
          const rawT = clamp01((elapsed - letterStart) / LETTER_FLIGHT_MS);
          const easedT = easeLiquidArc(rawT);

          const startX = letterStartX[idx] ?? vw * 0.5;
          const startY = letterStartY[idx] ?? vh * 0.5;
          const p2x = (letterTargetX[idx] ?? navCenterX) - startX;
          const p2y = (letterTargetY[idx] ?? navCenterY) - startY;

          const ownP1x = startX + p2x * 0.38;
          const ownP1y = startY + p2y * 0.9;
          const p1x = ownP1x * 0.32 + spineX * 0.68 - startX;
          const p1y = ownP1y * 0.32 + spineY * 0.68 - startY;

          const inv = 1 - easedT;
          const tx = 2 * inv * easedT * p1x + easedT * easedT * p2x;
          const indivTy = 2 * inv * easedT * p1y + easedT * easedT * p2y;

          const syncedTy =
            2 * sharedInv * sharedFlightEase * (p2y * 0.9) +
            sharedFlightEase * sharedFlightEase * p2y;
          const levelBlend = smootherstep(0.42, 0.7, sharedFlightRaw);
          const ty = indivTy * (1 - levelBlend) + syncedTy * levelBlend;

          const scale = 1 + (navScale - 1) * easedT;

          const stretchEnv =
            Math.sin(easedT * Math.PI) *
            (1 - smootherstep(0.38, 0.62, sharedFlightRaw));
          if (stretchEnv > 0.01) {
            const vx = 2 * inv * p1x + 2 * easedT * (p2x - p1x);
            const vy = 2 * inv * p1y + 2 * easedT * (p2y - p1y);
            const angleRad = Math.atan2(vy, vx);
            const stretch = 1 + 0.16 * stretchEnv;
            const squash = 1 / Math.sqrt(stretch);
            el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${angleRad.toFixed(4)}rad) scale(${(scale * stretch).toFixed(4)}, ${(scale * squash).toFixed(4)}) rotate(${(-angleRad).toFixed(4)}rad)`;
          } else {
            el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          }
        });

        // 4. EARLY 82% HERO REVEAL OVERLAP + 150ms EXACT LOGO CROSSFADE
        if (elapsed >= T_WAVE_START && elapsed < T_FLIGHT_END) {
          emitStage("revealing");
        } else if (elapsed >= T_FLIGHT_END && elapsed < T_TOTAL_END) {
          emitStage("docked");
        }

        if (inkLayerRef.current) {
          if (elapsed < T_FLIGHT_END) {
            inkLayerRef.current.style.opacity = "1";
          } else {
            const handoffFade =
              1 - clamp01((elapsed - T_FLIGHT_END) / T_CROSSFADE_MS);
            inkLayerRef.current.style.opacity = handoffFade.toFixed(4);
          }
        }

        // Act V: 100% GPU-composited corner wave (pure transform + opacity)
        if (elapsed >= T_WAVE_START) {
          const waveT = clamp01((elapsed - T_WAVE_START) / T_WAVE_DUR);
          const waveEased = smootherstep(0, 1, waveT);
          const diag = Math.hypot(vw, vh);

          if (backdropRef.current) {
            const veilOpacity = 1 - smootherstep(0.05, 0.85, waveT);
            backdropRef.current.style.opacity = veilOpacity.toFixed(4);
          }

          if (waveCrestRef.current) {
            const waveEnv =
              Math.sin(waveT * Math.PI) * (1 - smootherstep(0.75, 1, waveT));
            const baseSize = 240;
            const targetScale = (diag * 2.4) / baseSize;
            const currentScale = 0.25 + waveEased * targetScale;

            waveCrestRef.current.style.opacity = (waveEnv * 0.55).toFixed(4);
            waveCrestRef.current.style.transform = `translate3d(${(navCenterX - baseSize * 0.5).toFixed(1)}px, ${(navCenterY - baseSize * 0.5).toFixed(1)}px, 0) scale(${currentScale.toFixed(4)})`;
          }
        }

        if (elapsed >= T_TOTAL_END) {
          finishAll();
          return;
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      releaseScrollLock();
    };
  }, [wordmarkRef, onStageChange, filterId]);

  const handleSkip = () => {
    releaseScrollLockRef.current?.();
    releaseScrollLockRef.current = null;
    stageRef.current = "done";
    setRevealing(true);
    onStageChange("done");
    setDone(true);
  };

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-40 overflow-hidden select-none ${
        revealing ? "pointer-events-none" : "pointer-events-auto"
      }`}
      aria-label="Portfolio liquid ink intro"
    >
      {/* Hidden SVG filter definition — continuously interpolated (Zero Pop) */}
      <svg
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <defs>
          <filter
            id={filterId}
            x="0%"
            y="0%"
            width="100%"
            height="70%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              ref={blurRef}
              in="SourceGraphic"
              stdDeviation="0"
              edgeMode="none"
              result="blurred"
            />
            <feColorMatrix
              ref={matrixRef}
              in="blurred"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      {/* Warm porcelain studio veil — pure GPU opacity dissolve in Act V */}
      <div
        ref={backdropRef}
        className="studio-lightroom-bg absolute inset-0 will-change-opacity"
        aria-hidden="true"
      />

      {/* Pure GPU-composited expanding corner wave ring */}
      <div
        ref={waveCrestRef}
        style={{
          width: "240px",
          height: "240px",
          background:
            "radial-gradient(circle, transparent 52%, rgba(10, 10, 11, 0.055) 74%, transparent 100%)",
        }}
        className="pointer-events-none absolute top-0 left-0 origin-center rounded-full opacity-0 will-change-transform"
        aria-hidden="true"
      />

      {/* Pure solid-black (#0A0A0B) ink layer */}
      <div
        ref={inkLayerRef}
        className="pointer-events-none absolute inset-0 will-change-opacity"
      >
        {/* Act I & II: Bold "Adli Hakimarzuq Sabekti" */}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="flex items-center whitespace-nowrap font-display text-[clamp(1.35rem,4.2vw,3.75rem)] leading-none font-bold tracking-[-0.03em] text-ink antialiased">
            {LEGAL_WORDS.map((word, idx) => (
              <span
                key={word}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                style={{
                  marginRight: idx < LEGAL_WORDS.length - 1 ? "0.28em" : "0px",
                }}
                className="inline-block origin-center opacity-0 will-change-transform"
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Act II-end, III & IV: Bold 10-letter "hakimarzuq" (matches #navbar-logo 100%) */}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div
            ref={brandRowRef}
            className="flex origin-center items-center whitespace-nowrap font-display text-[clamp(2.25rem,5.4vw,4.75rem)] leading-none font-bold tracking-[-0.035em] text-ink opacity-0 antialiased will-change-transform"
          >
            {LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                className="inline-block origin-center will-change-transform"
              >
                {char}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle studio SKIP control */}
      {!revealing && (
        <button
          type="button"
          onClick={handleSkip}
          className="pointer-events-auto absolute right-8 bottom-7 z-10 font-mono text-[10px] tracking-[0.14em] text-ink-muted transition-colors duration-300 hover:text-ink"
        >
          SKIP
        </button>
      )}
    </div>
  );
}

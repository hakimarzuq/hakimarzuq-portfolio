"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import {
  clamp01,
  easeGentleOut,
  easeLiquidArc,
  easeOutCubic,
  smootherstep,
} from "@/lib/motion";
import { acquireBodyScrollLock } from "@/lib/scrollLock";
import {
  BRAND_LETTERS,
  dampedSpring,
  DOT_LAUNCH_ANCHORS,
  easeOutBack,
  getOrbitAngle,
  getPrimaryBaseAngle,
  LEGAL_TOKENS,
  measureKineticIntroLayout,
  ORBIT_DOT_COUNT,
  T_APPEAR_LETTER_DUR,
  T_APPEAR_STAGGER,
  T_CROSSFADE_MS,
  T_DOT_LAUNCH_DELAY,
  T_DOT_LAUNCH_DUR,
  T_FLIGHT_DUR,
  T_FLIGHT_END,
  T_FLIGHT_START,
  T_LETTER_BOUNCE_DUR,
  T_POP_LETTER_DUR,
  T_POP_STAGGER,
  T_POP_START,
  T_SWOOP_DUR,
  T_SWOOP_STAGGER,
  T_SWOOP_START,
  T_TOTAL_END,
  T_WAVE_DUR,
  T_WAVE_START,
  VISIBLE_LEGAL_COUNT,
  type KineticIntroLayout,
} from "./liquidIntroMetrics";

export type IntroStage = "playing" | "docked" | "revealing" | "done";

interface LiquidIntroProps {
  wordmarkRef: RefObject<HTMLAnchorElement | null>;
  onStageChange: (stage: IntroStage) => void;
}

const ORBIT_INDICES = Array.from({ length: ORBIT_DOT_COUNT }, (_, idx) => idx);

/**
 * Bold Swiss Kinetic Dot-Orbit Intro (v9.1 — "Search" Reference Polish):
 * - Pure GPU-composited `translate3d` + `scale` + `rotate` + `opacity` (zero WebGL / SVG overhead).
 * - 10 chunky sculptural solid-black dots (~2.5x spacing, zero disappearing dots, zero gray fades).
 * - Spiral overshoot launch -> living dynamic orbit -> rapid tangential domino peel ->
 *   signature elastic trampoline wave (vertical bounce + subtle tilt) into bold "hakimarzuq" ->
 *   sub-pixel exact glide into `#navbar-logo` overlapping the pre-warmed 60 FPS Hero 3D Carousel.
 */
export function LiquidIntro({ wordmarkRef, onStageChange }: LiquidIntroProps) {
  const [done, setDone] = useState(false);
  const [revealing, setRevealing] = useState(false);

  const stageRef = useRef<IntroStage>("playing");
  const releaseScrollLockRef = useRef<(() => void) | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const brandGroupRef = useRef<HTMLDivElement | null>(null);

  const legalSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const brandSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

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

    let layout: KineticIntroLayout = measureKineticIntroLayout(
      wordmarkRef.current,
      legalSpanRefs.current,
      brandGroupRef.current,
      brandSpanRefs.current
    );

    const syncDotDimensions = (sizePx: number) => {
      const sizeStr = `${sizePx.toFixed(2)}px`;
      for (let k = 0; k < ORBIT_DOT_COUNT; k++) {
        const dotEl = dotRefs.current[k];
        if (!dotEl) continue;
        dotEl.style.width = sizeStr;
        dotEl.style.height = sizeStr;
      }
    };

    const remeasure = () => {
      layout = measureKineticIntroLayout(
        wordmarkRef.current,
        legalSpanRefs.current,
        brandGroupRef.current,
        brandSpanRefs.current
      );
      syncDotDimensions(layout.dotSize);
    };

    window.addEventListener("resize", remeasure, { passive: true });

    const fontGate =
      typeof document !== "undefined" && document.fonts?.ready
        ? Promise.race([
            document.fonts.ready,
            new Promise<void>((resolve) => setTimeout(resolve, 450)),
          ])
        : Promise.resolve();

    fontGate.then(() => {
      if (cancelled) return;
      remeasure();

      let prevNow = 0;
      let elapsed = 0;

      const tick = (now: number) => {
        if (cancelled) return;
        if (prevNow === 0) {
          prevNow = now;
        } else {
          // Delta-clamped clock (max 34ms/step) guarantees silky continuous motion
          // with zero sudden jumps even if the OS or screen recorder hiccups for 1 frame
          const dt = Math.min(34, Math.max(0, now - prevNow));
          elapsed += dt;
          prevNow = now;
        }

        const {
          cx,
          cy,
          orbitRadius,
          dotSize,
          legalPoints,
          brandPoints,
          brandCenterX,
          brandCenterY,
          navCenterX,
          navCenterY,
          navScale,
        } = layout;

        const dotHalf = dotSize * 0.5;
        const ringAngle = getOrbitAngle(elapsed);
        const orbitBreath =
          1 + 0.024 * Math.sin(Math.max(0, elapsed - T_POP_START) * 0.0026);

        // =====================================================================
        // ACT I & IIa: "Adli Hakimarzuq Sabekti" (emerge -> crisp solid pop)
        // =====================================================================
        for (let i = 0; i < VISIBLE_LEGAL_COUNT; i++) {
          const span = legalSpanRefs.current[i];
          if (!span) continue;

          const popStart = T_POP_START + i * T_POP_STAGGER;

          if (elapsed < popStart) {
            const appearT = clamp01(
              (elapsed - i * T_APPEAR_STAGGER) / T_APPEAR_LETTER_DUR
            );
            const e = easeGentleOut(appearT);
            const y = (1 - e) * 16;
            const scale = 0.94 + 0.06 * e;
            span.style.opacity = e.toFixed(4);
            span.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          } else {
            // 100% solid black pop-collapse (ZERO gray fade!)
            const popT = clamp01((elapsed - popStart) / T_POP_LETTER_DUR);
            if (popT >= 0.96) {
              span.style.opacity = "0";
              span.style.transform = "translate3d(0, 0, 0) scale(0)";
            } else if (popT < 0.3) {
              const pulse = easeOutCubic(popT / 0.3);
              const scale = 1 + 0.15 * pulse;
              span.style.opacity = "1";
              span.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
            } else {
              const shrink = clamp01((popT - 0.3) / 0.66);
              const eased = shrink * shrink;
              const scale = Math.max(0.02, 1.15 * (1 - eased));
              span.style.opacity = "1";
              span.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
            }
          }
        }

        // =====================================================================
        // ACT II & III: 10 Chunky Solid-Black Dots (Zero Fading / Zero Extras)
        // =====================================================================
        for (let k = 0; k < ORBIT_DOT_COUNT; k++) {
          const dotEl = dotRefs.current[k];
          if (!dotEl) continue;

          const anchorVisIdx = DOT_LAUNCH_ANCHORS[k];
          const popStart = T_POP_START + anchorVisIdx * T_POP_STAGGER;
          const dotBirth = popStart + T_DOT_LAUNCH_DELAY;

          if (elapsed < dotBirth) {
            const initX = (legalPoints[anchorVisIdx]?.x ?? cx) - dotHalf;
            const initY = (legalPoints[anchorVisIdx]?.y ?? cy) - dotHalf;
            dotEl.style.transform = `translate3d(${initX.toFixed(2)}px, ${initY.toFixed(2)}px, 0) scale(0)`;
            continue;
          }

          const startPt = legalPoints[anchorVisIdx] ?? { x: cx, y: cy };
          const baseAngle = getPrimaryBaseAngle(k);
          const theta = baseAngle + ringAngle;
          const swoopStart = T_SWOOP_START + k * T_SWOOP_STAGGER;

          let x = startPt.x;
          let y = startPt.y;
          let scale = 1;
          let visible = true;

          if (elapsed < swoopStart) {
            const launchT = clamp01((elapsed - dotBirth) / T_DOT_LAUNCH_DUR);
            const birthT = clamp01((elapsed - dotBirth) / 125);
            scale = 0.22 + 0.78 * easeOutBack(birthT, 1.5);

            // Sweeping spiral overshoot during launch -> settles smoothly into living orbit
            const overshootBoost =
              launchT < 1
                ? Math.sin(launchT * Math.PI) *
                  (1 - launchT * 0.35) *
                  (orbitRadius * 0.22)
                : 0;
            const targetR = orbitRadius * orbitBreath + overshootBoost;
            const ringX = cx + Math.cos(theta) * targetR;
            const ringY = cy + Math.sin(theta) * targetR;

            if (launchT < 1) {
              const launchEased = easeOutCubic(launchT);
              const inv = 1 - launchEased;
              const cpX =
                (startPt.x + ringX) * 0.5 +
                Math.cos(theta) * (orbitRadius * 0.34);
              const cpY =
                (startPt.y + ringY) * 0.5 +
                Math.sin(theta) * (orbitRadius * 0.34);
              x =
                inv * inv * startPt.x +
                2 * inv * launchEased * cpX +
                launchEased * launchEased * ringX;
              y =
                inv * inv * startPt.y +
                2 * inv * launchEased * cpY +
                launchEased * launchEased * ringY;
            } else {
              x = ringX;
              y = ringY;
            }
          } else {
            // Flowing tangential domino slingshot into centered "hakimarzuq"
            const swoopT = clamp01((elapsed - swoopStart) / T_SWOOP_DUR);
            if (swoopT >= 1) {
              visible = false;
            } else {
              const detachAngle = baseAngle + getOrbitAngle(swoopStart);
              const detachBreath =
                1 +
                0.024 *
                  Math.sin(Math.max(0, swoopStart - T_POP_START) * 0.0026);
              const detachR = orbitRadius * detachBreath;

              const p0x = cx + Math.cos(detachAngle) * detachR;
              const p0y = cy + Math.sin(detachAngle) * detachR;
              // Clockwise unit tangent at detachAngle for C1 seamless departure
              const tx = -Math.sin(detachAngle);
              const ty = Math.cos(detachAngle);

              const targetPt = brandPoints[k] ?? { x: cx, y: cy };
              const rawCpX = p0x + tx * (detachR * 0.62);
              const rawCpY = p0y + ty * (detachR * 0.62);
              const midX = (p0x + targetPt.x) * 0.5;
              const midY = (p0y + targetPt.y) * 0.5;
              const p1x = rawCpX * 0.7 + midX * 0.3;
              const p1y = rawCpY * 0.7 + midY * 0.3;

              const u = easeLiquidArc(swoopT);
              const inv = 1 - u;
              x = inv * inv * p0x + 2 * inv * u * p1x + u * u * targetPt.x;
              y = inv * inv * p0y + 2 * inv * u * p1y + u * u * targetPt.y;

              // Crisp solid-black snap-shrink during final 16% (ZERO ghostly gray fade)
              scale =
                swoopT < 0.84
                  ? 1
                  : Math.max(0, 1 - (swoopT - 0.84) / 0.16);
            }
          }

          if (!visible || scale <= 0.01) {
            dotEl.style.transform = `translate3d(${(x - dotHalf).toFixed(2)}px, ${(y - dotHalf).toFixed(2)}px, 0) scale(0)`;
          } else {
            dotEl.style.transform = `translate3d(${(x - dotHalf).toFixed(2)}px, ${(y - dotHalf).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          }
        }

        // =====================================================================
        // ACT III: "hakimarzuq" — 100% Solid Black + Juicy "Search" Trampoline Wave
        // =====================================================================
        for (let k = 0; k < BRAND_LETTERS.length; k++) {
          const span = brandSpanRefs.current[k];
          if (!span) continue;

          const swoopStart = T_SWOOP_START + k * T_SWOOP_STAGGER;
          const letterBirth = swoopStart + T_SWOOP_DUR * 0.84;

          if (elapsed < letterBirth) {
            span.style.transform =
              "translate3d(0, 26px, 0) scale(0) rotate(-6deg)";
          } else {
            const bounceT = clamp01(
              (elapsed - letterBirth) / T_LETTER_BOUNCE_DUR
            );

            if (bounceT >= 1) {
              span.style.transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
            } else {
              const spring = dampedSpring(bounceT, 10.8, 4.6);
              const scale = 0.28 + 0.72 * spring;
              const yOffset = (1 - spring) * 24;
              const rotDeg = (1 - spring) * -5.5;
              span.style.transform = `translate3d(0, ${yOffset.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rotDeg.toFixed(2)}deg)`;
            }
          }
        }

        // =====================================================================
        // ACT IV (Option A): Crisp Curved Glide of "hakimarzuq" -> #navbar-logo
        // =====================================================================
        if (brandGroupRef.current) {
          if (elapsed < T_FLIGHT_START) {
            brandGroupRef.current.style.transform =
              "translate3d(0, 0, 0) scale(1)";
            brandGroupRef.current.style.opacity = "1";
          } else {
            const u = clamp01((elapsed - T_FLIGHT_START) / T_FLIGHT_DUR);
            const travel = easeLiquidArc(u);
            const inv = 1 - travel;

            const p1x = brandCenterX + (navCenterX - brandCenterX) * 0.36;
            const p1y = brandCenterY + (navCenterY - brandCenterY) * 0.88;
            const curX =
              inv * inv * brandCenterX +
              2 * inv * travel * p1x +
              travel * travel * navCenterX;
            const curY =
              inv * inv * brandCenterY +
              2 * inv * travel * p1y +
              travel * travel * navCenterY;

            const dx = curX - brandCenterX;
            const dy = curY - brandCenterY;
            const curScale = 1 + (navScale - 1) * travel;

            brandGroupRef.current.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${curScale.toFixed(5)})`;

            if (elapsed >= T_FLIGHT_END) {
              const fadeOut =
                1 - clamp01((elapsed - T_FLIGHT_END) / T_CROSSFADE_MS);
              brandGroupRef.current.style.opacity = fadeOut.toFixed(4);
            } else {
              brandGroupRef.current.style.opacity = "1";
            }
          }
        }

        // =====================================================================
        // ACT V: EARLY 53% HERO REVEAL OVERLAP (ZERO BLANK WHITE SCREEN GAP)
        // =====================================================================
        if (elapsed >= T_WAVE_START && elapsed < T_FLIGHT_END) {
          emitStage("revealing");
        } else if (elapsed >= T_FLIGHT_END && elapsed < T_TOTAL_END) {
          emitStage("docked");
        }

        if (elapsed >= T_WAVE_START) {
          const waveT = clamp01((elapsed - T_WAVE_START) / T_WAVE_DUR);

          if (backdropRef.current) {
            const veilOpacity = 1 - smootherstep(0.02, 0.85, waveT);
            backdropRef.current.style.opacity = veilOpacity.toFixed(4);
          }
        }

        if (elapsed >= T_TOTAL_END) {
          finishAll();
          return;
        }

        rafId = requestAnimationFrame(tick);
      };

      // Wait 2 clean animation frames after fonts resolve so initial hydration/paint
      // finishes completely before elapsed=0 begins -> zero frame-1 stutter!
      rafId = requestAnimationFrame(() => {
        if (cancelled) return;
        rafId = requestAnimationFrame(tick);
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", remeasure);
      releaseScrollLock();
    };
  }, [wordmarkRef, onStageChange]);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-40 overflow-hidden select-none ${
        revealing ? "pointer-events-none" : "pointer-events-auto"
      }`}
      aria-label="Portfolio kinetic intro"
    >
      {/* Warm porcelain / obsidian studio veil — single-layer pure GPU opacity dissolve */}
      <div
        ref={backdropRef}
        className="studio-lightroom-bg absolute inset-0 will-change-opacity"
        aria-hidden="true"
      />

      {/* Act I & IIa: Bold "Adli Hakimarzuq Sabekti" */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center px-4"
        aria-hidden="true"
      >
        <div
          style={{ fontSize: "clamp(1.3rem, 4.2vw, 3.85rem)" }}
          className="font-display leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-ink antialiased"
        >
          {LEGAL_TOKENS.map((token, idx) =>
            token.isSpace ? (
              <span key={`sp-${idx}`} className="inline-block whitespace-pre">
                {" "}
              </span>
            ) : (
              <span
                key={`lg-${token.visIndex}`}
                ref={(el) => {
                  legalSpanRefs.current[token.visIndex] = el;
                }}
                style={{ opacity: 0, backfaceVisibility: "hidden" }}
                className="inline-block origin-center will-change-transform"
              >
                {token.char}
              </span>
            )
          )}
        </div>
      </div>

      {/* Act II & III: 10 Chunky Solid-Black Sculptural Orbiting Dots (pre-promoted on GPU via scale(0)) */}
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        {ORBIT_INDICES.map((k) => (
          <div
            key={`dot-${k}`}
            ref={(el) => {
              dotRefs.current[k] = el;
            }}
            style={{
              transform: "translate3d(0, 0, 0) scale(0)",
              width: "30px",
              height: "30px",
              backfaceVisibility: "hidden",
            }}
            className="pointer-events-none fixed top-0 left-0 origin-center rounded-full bg-ink will-change-transform"
          />
        ))}
      </div>

      {/* Act III & IV: Bold Centered "hakimarzuq" -> Glides cleanly to #navbar-logo */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          ref={brandGroupRef}
          style={{
            fontSize: "clamp(2.85rem, 6.4vw, 5.5rem)",
            backfaceVisibility: "hidden",
          }}
          className="font-display origin-center leading-none font-bold tracking-[-0.038em] whitespace-nowrap text-ink antialiased will-change-transform"
        >
          {BRAND_LETTERS.map((char, k) => (
            <span
              key={`br-${k}`}
              ref={(el) => {
                brandSpanRefs.current[k] = el;
              }}
              style={{
                transform: "translate3d(0, 26px, 0) scale(0)",
                backfaceVisibility: "hidden",
              }}
              className="inline-block origin-center will-change-transform"
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

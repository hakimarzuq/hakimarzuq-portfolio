"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { formatIndex } from "@/lib/site";
import type { Project, ProjectVisualMotif } from "@/types/project";
import type {
  CaseStudyTransitionState,
  ProjectSelectionOrigin,
} from "@/types/projectTransition";
import { HeroOrbitCanvas } from "./HeroOrbitCanvas";

interface HeroSectionProps {
  projects: Project[];
  heroRevealing: boolean;
  transitionState?: CaseStudyTransitionState;
  activeProjectSlug?: string | null;
  onSelectProject: (project: Project, origin?: ProjectSelectionOrigin) => void;
  onArtSnapshotUpdate?: (slug: string, snapshotUrl: string | undefined) => void;
  onExpandComplete?: () => void;
  onCollapseComplete?: () => void;
}

/**
 * Curated museum gallery ambient bounce-light (Light) & obsidian cinema backlight (Dark)
 * rendered via pure static radial-gradients with GPU opacity-only crossfade (zero mask-image
 * offscreen buffers, zero blur cost, 0% hydration mismatch).
 */
const AMBIENT_AURA_ENTRIES: readonly {
  motif: ProjectVisualMotif;
  light: string;
  dark: string;
}[] = [
  {
    motif: "coop",
    light: "rgba(232, 168, 128, 0.16)",
    dark: "rgba(244, 178, 134, 0.19)",
  },
  {
    motif: "combat",
    light: "rgba(132, 148, 186, 0.15)",
    dark: "rgba(156, 178, 224, 0.20)",
  },
  {
    motif: "horror",
    light: "rgba(176, 118, 86, 0.14)",
    dark: "rgba(198, 114, 68, 0.21)",
  },
  {
    motif: "diorama",
    light: "rgba(156, 162, 174, 0.14)",
    dark: "rgba(182, 190, 206, 0.17)",
  },
  {
    motif: "web3d",
    light: "rgba(148, 152, 162, 0.13)",
    dark: "rgba(218, 222, 232, 0.16)",
  },
  {
    motif: "fullstack",
    light: "rgba(68, 132, 228, 0.15)",
    dark: "rgba(48, 124, 238, 0.22)",
  },
];

/**
 * Full-bleed horizontal GLSL curved 3D exhibition showcase:
 * - Single-layer reveal behind LiquidIntro veil (Canvas stays opacity: 1 so Chromium
 *   completes swapchain compositing silently during the 0.58s–1.16s reading hold).
 * - Film grain & reactive ambient aura sit BEHIND WebGL (zero WebGL framebuffer readback).
 * - Bounded sticky vertical scroll-scrub (220vh) rotates seamlessly across all projects.
 */
export function HeroSection({
  projects,
  heroRevealing,
  transitionState = "idle",
  activeProjectSlug = null,
  onSelectProject,
  onArtSnapshotUpdate,
  onExpandComplete,
  onCollapseComplete,
}: HeroSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [jumpTarget, setJumpTarget] = useState<{
    index: number;
    token: number;
  } | null>(null);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [prewarmCanvas, setPrewarmCanvas] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsHeroInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Stage A (t = 0ms): Prefetch all 6 WebP thumbnails purely in the background network
  // thread (0ms main-thread work) so they are already cached before WebGL mounts.
  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];
    for (const project of projects) {
      if (!project.thumbnail) continue;
      const img = new window.Image();
      img.decoding = "async";
      img.src = project.thumbnail;
      preloaded.push(img);
    }
    return () => {
      preloaded.length = 0;
    };
  }, [projects]);

  // Stage B (t = 580ms): Mount & compile the 3D Hero Canvas strictly inside the
  // motionless reading hold (0.56s–1.16s) while "Adli Hakimarzuq Sabekti" rests still.
  useEffect(() => {
    if (prewarmCanvas) return;
    const timer = window.setTimeout(() => {
      setPrewarmCanvas(true);
    }, 580);
    return () => window.clearTimeout(timer);
  }, [prewarmCanvas]);

  useEffect(() => {
    const handleScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      scrollProgressRef.current = progress;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const activeProject = projects[activeIndex] ?? projects[0];
  const activeMotif = activeProject?.visualMotif ?? "web3d";
  const showAmbientAtmosphere = heroRevealing && transitionState === "idle";

  return (
    <section
      ref={trackRef}
      aria-label="Selected projects horizontal 3D showcase"
      className="relative h-[220vh] w-full"
    >
      <div className="studio-lightroom-bg sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden transition-colors duration-500">
        {/* Reactive Ambient Color-Bleed Aura — pure GPU opacity-only crossfade, zero mask-image buffer */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ease-out ${
            showAmbientAtmosphere ? "opacity-100" : "opacity-0"
          }`}
        >
          {AMBIENT_AURA_ENTRIES.map(({ motif, light, dark }) => {
            const isCurrent = motif === activeMotif;
            return (
              <div
                key={motif}
                className={`absolute inset-0 transition-opacity duration-[1100ms] ease-out ${
                  isCurrent ? "opacity-100" : "opacity-0"
                }`}
              >
                <div
                  style={{
                    background: `radial-gradient(ellipse 68% 48% at 50% 49%, ${light} 0%, transparent 72%)`,
                  }}
                  className="absolute inset-0 block dark:hidden"
                />
                <div
                  style={{
                    background: `radial-gradient(ellipse 68% 48% at 50% 49%, ${dark} 0%, transparent 72%)`,
                  }}
                  className="absolute inset-0 hidden dark:block"
                />
              </div>
            );
          })}
        </div>

        {/* Micro architectural film-grain — sits BEHIND WebGL (zero framebuffer readback!) */}
        <div
          aria-hidden="true"
          className="studio-film-grain pointer-events-none absolute inset-0 z-0"
        />

        {/* Whisper-soft studio floor horizon sheen grounding the curved reflection */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[34%] bg-gradient-to-t from-canvas via-canvas/45 to-transparent transition-opacity duration-500 ${
            showAmbientAtmosphere ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Full-viewport 3D Horizontal Curved GLSL Ribbon:
            Kept at opacity: 1 behind LiquidIntro's opaque veil so Chromium pre-composites
            the real WebGL swapchain during the 0.58s reading hold -> 0ms reveal stutter! */}
        <div
          className={`absolute inset-0 z-[2] ${
            heroRevealing ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {(prewarmCanvas || heroRevealing) && (
            <HeroOrbitCanvas
              projects={projects}
              introDone={heroRevealing}
              inView={isHeroInView}
              transitionState={transitionState}
              activeProjectSlug={activeProjectSlug}
              jumpTarget={jumpTarget}
              scrollProgressRef={scrollProgressRef}
              onSelectProject={onSelectProject}
              onActiveIndexChange={setActiveIndex}
              onArtSnapshotUpdate={onArtSnapshotUpdate}
              onExpandComplete={onExpandComplete}
              onCollapseComplete={onCollapseComplete}
            />
          )}
        </div>

        <div className="h-16" aria-hidden="true" />

        {/* Minimalist Interactive Exhibition HUD (fades cleanly in 200ms during 3D card expansion) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={
            showAmbientAtmosphere ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
          }
          transition={{
            duration: transitionState === "idle" ? 0.5 : 0.2,
            delay: showAmbientAtmosphere ? 0.2 : 0,
            ease: EASE_OUT_EXPO,
          }}
          className="pointer-events-none relative z-10 grid grid-cols-3 items-end gap-4 px-6 pb-6 sm:px-10 sm:pb-7"
        >
          {/* Left: Clean architectural breathing room (titles already live on each 3D card) */}
          <div aria-hidden="true" />

          {/* Center: 6 Clickable Architectural Progress Ticks */}
          <div
            className="pointer-events-auto flex items-center justify-center gap-2 pb-1"
            role="tablist"
            aria-label="Jump to showcase project"
          >
            {projects.map((project, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View ${project.title}`}
                  title={project.title}
                  onClick={() =>
                    setJumpTarget((prev) => ({
                      index: idx,
                      token: (prev?.token ?? 0) + 1,
                    }))
                  }
                  className="group flex h-5 cursor-pointer items-center px-0.5"
                >
                  <span
                    className={`block h-[1.5px] rounded-full transition-all duration-500 ease-out ${
                      isCurrent
                        ? "w-7 bg-ink"
                        : "w-2.5 bg-ink/25 group-hover:w-4 group-hover:bg-ink/60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Minimal Index Counter & Subtle Scroll Cue */}
          <div className="pointer-events-auto flex items-center justify-end gap-4 text-[11px] text-ink-muted">
            <span className="font-mono text-[11px] font-normal text-ink">
              {activeProject?.index ?? "01"} / {formatIndex(projects.length)}
            </span>
            <span
              aria-hidden="true"
              className="relative hidden h-4 w-px overflow-hidden bg-hairline-strong sm:block"
            >
              <span className="animate-hero-scroll-cue absolute inset-0 block bg-ink" />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { formatIndex } from "@/lib/site";
import type { Project } from "@/types/project";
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
 * Full-bleed horizontal GLSL curved 3D showcase:
 * - Emerges gracefully behind the corner-origin wave launched from Navbar.
 * - Bounded sticky vertical scroll-scrub (220vh) rotates seamlessly across all projects,
 *   then releases naturally into the Exhibition Catalogue below.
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
  const [isHeroInView, setIsHeroInView] = useState(true);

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

  // Preload the OrbitRibbonScene JS chunk silently during the calm Act III hold (2.5s)
  // WITHOUT mounting WebGL or painting textures until heroRevealing === true (zero Act I/II lag!)
  useEffect(() => {
    if (heroRevealing) return;
    const timer = window.setTimeout(() => {
      import("./OrbitRibbonScene").catch(() => {});
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [heroRevealing]);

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

  return (
    <section
      ref={trackRef}
      aria-label="Selected projects horizontal 3D showcase"
      className="relative h-[220vh] w-full"
    >
      <div className="studio-lightroom-bg sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden">
        {/* Full-viewport 3D Horizontal Curved GLSL Ribbon (mounts after Act I emergence & pauses off-screen!) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={heroRevealing ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.45, delay: 0, ease: EASE_OUT_EXPO }}
          className="absolute inset-0"
        >
          {heroRevealing && (
            <HeroOrbitCanvas
              projects={projects}
              introDone={heroRevealing}
              inView={isHeroInView}
              transitionState={transitionState}
              activeProjectSlug={activeProjectSlug}
              scrollProgressRef={scrollProgressRef}
              onSelectProject={onSelectProject}
              onActiveIndexChange={setActiveIndex}
              onArtSnapshotUpdate={onArtSnapshotUpdate}
              onExpandComplete={onExpandComplete}
              onCollapseComplete={onCollapseComplete}
            />
          )}
        </motion.div>

        <div className="h-16" aria-hidden="true" />

        {/* Whisper-quiet corner typography (fades cleanly in 200ms during 3D card expansion) */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={
            heroRevealing && transitionState === "idle"
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 6 }
          }
          transition={{
            duration: transitionState === "idle" ? 0.45 : 0.2,
            delay: heroRevealing && transitionState === "idle" ? 0.12 : 0,
            ease: EASE_OUT_EXPO,
          }}
          className="pointer-events-none relative z-10 flex items-end justify-between px-6 pb-6 sm:px-10 sm:pb-7"
        >
          <div className="pointer-events-auto flex items-baseline">
            <button
              type="button"
              onClick={() => {
                if (!activeProject || transitionState !== "idle") return;
                onSelectProject(activeProject, { source: "hero" });
              }}
              className="text-left text-[12px] font-medium tracking-[-0.01em] text-ink transition-opacity duration-300 hover:opacity-55"
            >
              {activeProject?.title}
            </button>
          </div>

          <div className="pointer-events-auto flex items-center gap-6 text-[11px] text-ink-muted">
            <span className="hidden tracking-[0.02em] sm:inline">
              Drag or Scroll
            </span>
            <span className="font-mono text-[11px] font-normal text-ink">
              {activeProject?.index ?? "01"} / {formatIndex(projects.length)}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

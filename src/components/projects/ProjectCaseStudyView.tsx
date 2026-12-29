"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Transition } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { acquireBodyScrollLock } from "@/lib/scrollLock";
import type { Project } from "@/types/project";
import {
  getHeroWingHex,
  REVERSE_TEXT_OUT_MS,
  type CaseStudyTransitionState,
  type ProjectSelectionOrigin,
} from "@/types/projectTransition";
import { CaseStudyHeader } from "./case-study/CaseStudyHeader";
import { CaseStudySections } from "./case-study/CaseStudySections";
import { NextProjectBand } from "./case-study/NextProjectBand";
import { StillsGalleryLightbox } from "./case-study/StillsGalleryLightbox";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCaseStudyViewProps {
  project: Project;
  projects: Project[];
  mode: "overlay" | "standalone";
  transitionState?: CaseStudyTransitionState;
  origin?: ProjectSelectionOrigin;
  artSnapshotUrl?: string;
  onSelectProject?: (project: Project) => void;
  onRequestClose?: () => void;
}

export function ProjectCaseStudyView({
  project,
  projects,
  mode,
  transitionState = "open",
  origin,
  artSnapshotUrl,
  onSelectProject,
  onRequestClose,
}: ProjectCaseStudyViewProps) {
  const isOverlay = mode === "overlay";
  const isHeroShared = isOverlay && origin?.source === "hero";

  // Tracks the exact 200ms moment during reverse when detail text finishes fading out
  // and DOM Hero hands control back to the live flat 3D WebGL panel underneath
  const [heroHandedBackTo3D, setHeroHandedBackTo3D] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isLightboxOpenRef = useRef(false);

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIndex >= 0
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  // Ref-counted body scroll lock (safe even if opened during LiquidIntro Act V)
  useEffect(() => {
    if (!isOverlay) return;
    return acquireBodyScrollLock();
  }, [isOverlay]);

  // Manage exact 200ms text-fade -> 3D Hero handback during reverse collapse
  useEffect(() => {
    if (!isOverlay) return;

    if (transitionState === "collapsing") {
      const el = scrollContainerRef.current;
      if (el && el.scrollTop > 0 && el.scrollTop <= 120) {
        el.scrollTo({ top: 0, behavior: "smooth" });
      }

      const timer = window.setTimeout(() => {
        setHeroHandedBackTo3D(true);
      }, REVERSE_TEXT_OUT_MS);
      return () => window.clearTimeout(timer);
    }

    const rafId = requestAnimationFrame(() => {
      setHeroHandedBackTo3D(false);
    });
    return () => cancelAnimationFrame(rafId);
  }, [isOverlay, transitionState]);

  // Scroll smoothly to top when switching projects via Next/Prev
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [project.slug]);

  // Overlay keyboard shortcuts (yields cleanly whenever StillsGalleryLightbox is open)
  useEffect(() => {
    if (!isOverlay) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isLightboxOpenRef.current) return;

      if (event.key === "Escape") {
        onRequestClose?.();
      } else if (
        transitionState === "open" &&
        event.key === "ArrowLeft" &&
        prevProject &&
        onSelectProject
      ) {
        onSelectProject(prevProject);
      } else if (
        transitionState === "open" &&
        event.key === "ArrowRight" &&
        nextProject &&
        onSelectProject
      ) {
        onSelectProject(nextProject);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isOverlay,
    transitionState,
    onRequestClose,
    prevProject,
    nextProject,
    onSelectProject,
  ]);

  const isExpanding = isOverlay && transitionState === "expanding";
  const isOpen = !isOverlay || transitionState === "open";
  const isCollapsing = isOverlay && transitionState === "collapsing";

  const showDomHeroBanner = !isHeroShared
    ? !isCollapsing || !heroHandedBackTo3D
    : isOpen || (isCollapsing && !heroHandedBackTo3D);

  const showSolidCanvasBg = !isHeroShared
    ? true
    : isOpen || (isCollapsing && !heroHandedBackTo3D);

  const coverUrl = artSnapshotUrl ?? origin?.snapshotUrl;

  const getStaggerTransition = (extraDelay: number): Transition => ({
    duration: isCollapsing ? REVERSE_TEXT_OUT_MS / 1000 : 0.56,
    delay: isCollapsing
      ? 0
      : isHeroShared && isExpanding
        ? 0.45 + extraDelay
        : isOverlay
          ? 0.08 + extraDelay
          : 0,
    ease: EASE_OUT_EXPO,
  });

  const renderHeroCover = () => {
    if (coverUrl && !project.thumbnail) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={coverUrl}
          alt={`${project.title} full showcase`}
          className="h-full w-full object-cover"
        />
      );
    }
    return (
      <ProjectVisual
        project={project}
        priority
        nativeFullRes
        sizes="(max-width: 1320px) 100vw, 1320px"
        className="h-full w-full"
      />
    );
  };

  const stillsSlot =
    project.screenshots && project.screenshots.length > 0 ? (
      <StillsGalleryLightbox
        key={project.slug}
        screenshots={project.screenshots}
        heading={project.stillsHeading}
        isLightboxOpenRef={isLightboxOpenRef}
      />
    ) : null;

  const pageBody = (
    <>
      {/* Exact 64px (h-16) spacer matching the single persistent Navbar across all pages */}
      <div className="h-16 shrink-0" aria-hidden="true" />

      {/* Full-Bleed 100vw Hero Banner — exact 0px WebGL handoff (smooth 150ms fade-in on open, instant release on reverse) */}
      <div
        style={{
          height: "min(clamp(380px, 76vh, 820px), calc(100vw * 9 / 16))",
          backgroundColor: getHeroWingHex(project),
        }}
        className={`relative z-10 flex w-full items-center justify-center overflow-hidden ${
          isCollapsing ? "transition-none" : "transition-opacity duration-150 ease-out"
        } ${showDomHeroBanner ? "opacity-100" : "opacity-0"}`}
      >
        {project.thumbnail ? (
          <div className="relative h-full w-full overflow-hidden">
            {renderHeroCover()}
          </div>
        ) : (
          <div
            style={{
              width:
                "min(100%, calc(min(clamp(380px, 76vh, 820px), calc(100vw * 9 / 16)) * 16 / 9))",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
            className="relative z-10 h-full overflow-hidden"
          >
            {renderHeroCover()}
          </div>
        )}
      </div>

      {/* Main Case Study Editorial Flow */}
      <article
        key={project.slug}
        className="mx-auto max-w-[1320px] px-6 py-16 sm:px-10 sm:py-24"
      >
        <CaseStudyHeader
          project={project}
          isOverlay={isOverlay}
          isCollapsing={isCollapsing}
          getStaggerTransition={getStaggerTransition}
        />

        {/* Stagger Group 4: Interactive Media Stage, Contributions & Deep Dive (0.64s) */}
        <motion.div
          initial={isOverlay ? { opacity: 0, y: 24 } : false}
          animate={{
            opacity: isCollapsing ? 0 : 1,
            y: isCollapsing ? 16 : 0,
          }}
          transition={getStaggerTransition(0.19)}
        >
          <CaseStudySections project={project} stillsSlot={stillsSlot} />
        </motion.div>
      </article>

      {nextProject && (
        <NextProjectBand
          nextProject={nextProject}
          isOverlay={isOverlay}
          isCollapsing={isCollapsing}
          transition={getStaggerTransition(0.24)}
          onSelectProject={onSelectProject}
        />
      )}
    </>
  );

  // Standalone route (/projects/[slug]) uses the exact same persistent 64px Navbar
  if (!isOverlay) {
    return (
      <div className="min-h-screen bg-canvas text-ink">
        <Navbar
          caseStudyBar={{
            category: project.category,
            index: project.index,
            total: projects.length,
            solidBackdrop: true,
          }}
        />
        {pageBody}
      </div>
    );
  }

  // Hero 3D shared-element overlay:
  // - Opening: smooth 180ms bg-canvas backdrop fade-in eliminates abrupt luminance snap.
  // - Closing: instant transition-none release at t = 200ms prevents white flashing light.
  if (isHeroShared) {
    return (
      <div
        ref={scrollContainerRef}
        role="region"
        aria-label={`${project.title} case study`}
        className={`fixed inset-0 z-[55] text-ink ${
          showSolidCanvasBg
            ? "overflow-y-auto pointer-events-auto"
            : "overflow-hidden pointer-events-none"
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-0 bg-canvas ${
            isCollapsing
              ? "transition-none"
              : "transition-opacity duration-200 ease-out"
          } ${showSolidCanvasBg ? "opacity-100" : "opacity-0"}`}
        />
        <div className="relative z-10">{pageBody}</div>
      </div>
    );
  }

  // Smooth full-page editorial transition when opened from Selected Works below the fold
  return (
    <motion.div
      ref={scrollContainerRef}
      role="region"
      aria-label={`${project.title} case study`}
      initial={{ opacity: 0, y: 18 }}
      animate={{
        opacity: isCollapsing ? 0 : 1,
        y: isCollapsing ? 16 : 0,
      }}
      transition={{ duration: isCollapsing ? 0.28 : 0.42, ease: EASE_OUT_EXPO }}
      className="fixed inset-0 z-[55] overflow-y-auto bg-canvas text-ink"
    >
      {pageBody}
    </motion.div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AboutSection } from "@/components/AboutSection";
import { ContactFooter } from "@/components/ContactFooter";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { LiquidIntro, type IntroStage } from "@/components/intro/LiquidIntro";
import { ProjectCaseStudyView } from "@/components/projects/ProjectCaseStudyView";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import type { Project } from "@/types/project";
import {
  EXPAND_DURATION_MS,
  REVERSE_TOTAL_MS,
  type CaseStudyTransitionState,
  type ProjectSelectionOrigin,
} from "@/types/projectTransition";

interface ActiveSelection {
  project: Project;
  origin?: ProjectSelectionOrigin;
}

export function PortfolioShell() {
  const [introStage, setIntroStage] = useState<IntroStage>("playing");
  const [activeSelection, setActiveSelection] =
    useState<ActiveSelection | null>(null);
  const [transitionState, setTransitionState] =
    useState<CaseStudyTransitionState>("idle");
  const [artSnapshotMap, setArtSnapshotMap] = useState<
    Record<string, string | undefined>
  >({});

  const wordmarkRef = useRef<HTMLAnchorElement | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const activeSelectionRef = useRef<ActiveSelection | null>(null);
  const transitionStateRef = useRef<CaseStudyTransitionState>("idle");

  useEffect(() => {
    activeSelectionRef.current = activeSelection;
  }, [activeSelection]);

  useEffect(() => {
    transitionStateRef.current = transitionState;
  }, [transitionState]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const clearTransitionTimer = () => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  };

  const handleStageChange = useCallback((stage: IntroStage) => {
    setIntroStage(stage);
  }, []);

  const handleArtSnapshotUpdate = useCallback(
    (slug: string, snapshotUrl: string | undefined) => {
      if (!snapshotUrl) return;
      setArtSnapshotMap((prev) =>
        prev[slug] === snapshotUrl ? prev : { ...prev, [slug]: snapshotUrl }
      );
    },
    []
  );

  const handleExpandComplete = useCallback(() => {
    clearTransitionTimer();
    if (transitionStateRef.current === "expanding") {
      setTransitionState("open");
    }
  }, []);

  const finishCloseCleanly = useCallback(() => {
    clearTransitionTimer();
    setTransitionState("idle");
    setActiveSelection(null);

    if (
      typeof window !== "undefined" &&
      window.location.pathname.startsWith("/projects/")
    ) {
      window.history.replaceState(null, "", "/");
    }
  }, []);

  const handleOpenProject = useCallback(
    (project: Project, origin?: ProjectSelectionOrigin) => {
      clearTransitionTimer();

      const resolvedOrigin: ProjectSelectionOrigin = origin ?? {
        source: "catalogue",
      };

      if (resolvedOrigin.snapshotUrl) {
        setArtSnapshotMap((prev) => ({
          ...prev,
          [project.slug]: resolvedOrigin.snapshotUrl,
        }));
      }

      setActiveSelection({ project, origin: resolvedOrigin });

      if (typeof window !== "undefined") {
        const targetPath = `/projects/${project.slug}`;
        if (window.location.pathname !== targetPath) {
          window.history.pushState(
            { projectSlug: project.slug },
            "",
            targetPath
          );
        }
      }

      if (resolvedOrigin.source === "hero") {
        // Primary handoff is frame-locked by OrbitRibbonScene's onExpandComplete;
        // safety timeout (+250ms buffer) only triggers if WebGL canvas is unavailable.
        setTransitionState("expanding");
        transitionTimerRef.current = window.setTimeout(() => {
          setTransitionState("open");
          transitionTimerRef.current = null;
        }, EXPAND_DURATION_MS + 250);
      } else {
        setTransitionState("open");
      }
    },
    []
  );

  const handleSwitchProject = useCallback((project: Project) => {
    setActiveSelection((prev) =>
      prev ? { ...prev, project } : { project, origin: { source: "catalogue" } }
    );
    if (typeof window !== "undefined") {
      const targetPath = `/projects/${project.slug}`;
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(
          { projectSlug: project.slug },
          "",
          targetPath
        );
      }
    }
  }, []);

  const handleRequestClose = useCallback(() => {
    const current = activeSelectionRef.current;
    if (!current || transitionStateRef.current === "collapsing") return;

    clearTransitionTimer();
    setTransitionState("collapsing");

    const isHero = current.origin?.source === "hero";
    // For hero, OrbitRibbonScene drives exact finish via onCollapseComplete; safety buffer +250ms
    const fallbackMs = isHero ? REVERSE_TOTAL_MS + 250 : 300;
    transitionTimerRef.current = window.setTimeout(
      finishCloseCleanly,
      fallbackMs
    );
  }, [finishCloseCleanly]);

  // Sync browser Back / Forward button seamlessly with shared-element reverse collapse
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith("/projects/")) {
        const slug = path.replace("/projects/", "").split("/")[0];
        const found = getProjectBySlug(slug);
        if (found) {
          setActiveSelection((prev) =>
            prev
              ? { ...prev, project: found }
              : { project: found, origin: { source: "catalogue" } }
          );
          setTransitionState("open");
          return;
        }
      }

      if (activeSelectionRef.current) {
        handleRequestClose();
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [handleRequestClose]);

  const heroRevealing =
    introStage === "revealing" ||
    introStage === "docked" ||
    introStage === "done";
  const linksVisible = heroRevealing;
  const wordmarkVisible = introStage === "docked" || introStage === "done";

  const caseStudyBar =
    activeSelection &&
    (transitionState === "expanding" || transitionState === "open")
      ? {
          category: activeSelection.project.category,
          index: activeSelection.project.index,
          total: PROJECTS.length,
          showEsc: true,
          solidBackdrop: transitionState === "open",
          onBackHome: handleRequestClose,
        }
      : null;

  return (
    <>
      <LiquidIntro
        wordmarkRef={wordmarkRef}
        onStageChange={handleStageChange}
      />

      <Navbar
        wordmarkRef={wordmarkRef}
        wordmarkVisible={wordmarkVisible}
        linksVisible={linksVisible}
        caseStudyBar={caseStudyBar}
      />

      <main className="flex-1">
        <HeroSection
          projects={PROJECTS}
          heroRevealing={heroRevealing}
          transitionState={transitionState}
          activeProjectSlug={activeSelection?.project.slug ?? null}
          onSelectProject={handleOpenProject}
          onArtSnapshotUpdate={handleArtSnapshotUpdate}
          onExpandComplete={handleExpandComplete}
          onCollapseComplete={finishCloseCleanly}
        />
        <ProjectsSection
          projects={PROJECTS}
          onSelectProject={handleOpenProject}
        />
        <AboutSection />
      </main>

      <ContactFooter />

      {activeSelection && (
        <ProjectCaseStudyView
          project={activeSelection.project}
          projects={PROJECTS}
          mode="overlay"
          transitionState={transitionState}
          origin={activeSelection.origin}
          artSnapshotUrl={artSnapshotMap[activeSelection.project.slug]}
          onSelectProject={handleSwitchProject}
          onRequestClose={handleRequestClose}
        />
      )}
    </>
  );
}

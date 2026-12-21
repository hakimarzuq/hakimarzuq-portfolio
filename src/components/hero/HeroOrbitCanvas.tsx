"use client";

import { Component, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { Project } from "@/types/project";
import type { ProjectSelectionOrigin } from "@/types/projectTransition";
import type { OrbitRibbonSceneProps } from "./OrbitRibbonScene";

function StaticHorizontalStripFallback({
  projects,
  onSelectProject,
}: {
  projects: Project[];
  onSelectProject: (project: Project, origin?: ProjectSelectionOrigin) => void;
}) {
  return (
    <div className="flex h-full w-full items-center overflow-x-auto px-6 sm:px-10">
      <div className="flex w-max">
        {projects.map((project, idx) => {
          const isDark = idx % 2 === 0;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => onSelectProject(project, { source: "catalogue" })}
              className={`group flex h-[48vh] w-[76vw] max-w-[680px] shrink-0 flex-col justify-between border-r border-hairline p-7 text-left transition-opacity hover:opacity-90 sm:w-[54vw] ${
                isDark ? "bg-[#09090b] text-white" : "bg-white text-ink"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.08em] opacity-55">
                <span>{project.index}</span>
                <span>{project.category.toUpperCase()}</span>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {project.title}
                </p>
                <p className="mt-1.5 text-sm opacity-65">{project.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const OrbitRibbonScene = dynamic(() => import("./OrbitRibbonScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-[46vh] w-full border-y border-hairline/70 bg-black/[0.02]" />
    </div>
  ),
});

class OrbitErrorBoundary extends Component<
  {
    children: ReactNode;
    fallback: ReactNode;
  },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function HeroOrbitCanvas(props: OrbitRibbonSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const fallback = (
    <StaticHorizontalStripFallback
      projects={props.projects}
      onSelectProject={props.onSelectProject}
    />
  );

  if (prefersReducedMotion) {
    return fallback;
  }

  return (
    <OrbitErrorBoundary fallback={fallback}>
      <OrbitRibbonScene {...props} />
    </OrbitErrorBoundary>
  );
}

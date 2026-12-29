"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FILTER_TABS } from "@/data/projects";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { formatIndex } from "@/lib/site";
import type { FilterTab, Project } from "@/types/project";
import type { ProjectSelectionOrigin } from "@/types/projectTransition";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project, origin?: ProjectSelectionOrigin) => void;
}

/**
 * Asymmetric Exhibition Catalogue:
 * - Sticky left curated plate smoothly crossfades to whichever project title is hovered.
 * - Right column displays whisper-light Manrope project titles that emphasize on hover
 *   while dimming siblings.
 */
export function ProjectsSection({
  projects,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const openFromCatalogue = (project: Project) => {
    onSelectProject(project, { source: "catalogue" });
  };

  const filteredProjects = useMemo(() => {
    if (activeTab === "All") return projects;
    return projects.filter((p) => p.category === activeTab);
  }, [activeTab, projects]);

  const previewProject = useMemo(() => {
    if (hoveredSlug) {
      const found = filteredProjects.find((p) => p.slug === hoveredSlug);
      if (found) return found;
    }
    return filteredProjects[0] ?? projects[0];
  }, [hoveredSlug, filteredProjects, projects]);

  return (
    <section
      id="projects"
      aria-label="Exhibition catalogue"
      className="relative border-t border-hairline bg-canvas py-28 [content-visibility:auto] [contain-intrinsic-size:1px_960px] sm:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Quiet top bar — minimal filter on right, catalogue count on left */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-7 sm:flex-row sm:items-baseline">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
              Selected Works
            </span>
            <span className="font-mono text-[11px] font-normal text-ink-muted">
              ({formatIndex(filteredProjects.length)})
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-6 sm:gap-8"
            role="tablist"
            aria-label="Filter exhibition works"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab);
                    setHoveredSlug(null);
                  }}
                  className={`pb-0.5 text-[12px] tracking-[0.01em] transition-colors duration-300 ${
                    isActive
                      ? "border-b border-ink font-medium text-ink"
                      : "border-b border-transparent font-normal text-ink-muted hover:text-ink"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Split Spread */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Live Curated Gallery Plate */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24 space-y-4">
              {previewProject && (
                <button
                  type="button"
                  onClick={() => openFromCatalogue(previewProject)}
                  className="group relative block aspect-video w-full overflow-hidden border border-hairline bg-[#0a0a0c] text-left"
                  aria-label={`Open ${previewProject.title}`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={previewProject.slug}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                      className="h-full w-full"
                    >
                      <ProjectVisual
                        project={previewProject}
                        nativeFullRes
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="h-full w-full"
                      />
                    </motion.div>
                  </AnimatePresence>
                </button>
              )}

              {previewProject && (
                <div className="flex items-start justify-between gap-4 border-t border-hairline pt-3.5">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] font-normal tracking-[0.08em] text-ink-muted">
                      PLATE {previewProject.index} ·{" "}
                      {previewProject.timeline.toUpperCase()}
                    </p>
                    <p className="text-[13px] font-normal leading-relaxed text-ink-secondary">
                      {previewProject.role}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openFromCatalogue(previewProject)}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium tracking-[0.08em] text-ink transition-opacity hover:opacity-55"
                  >
                    <span>VIEW</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Oversized Editorial Hover Titles */}
          <div
            className="lg:col-span-7"
            onMouseLeave={() => setHoveredSlug(null)}
          >
            <div className="divide-y divide-hairline border-b border-hairline">
              {filteredProjects.map((project) => {
                const isHovered = hoveredSlug === project.slug;
                const isDimmed = hoveredSlug !== null && !isHovered;

                return (
                  <button
                    key={project.slug}
                    type="button"
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    onFocus={() => setHoveredSlug(project.slug)}
                    onClick={() => openFromCatalogue(project)}
                    className={`group flex w-full flex-col gap-3 py-8 text-left transition-opacity duration-300 sm:flex-row sm:items-baseline sm:justify-between sm:py-9 ${
                      isDimmed ? "opacity-30" : "opacity-100"
                    }`}
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span className="font-mono text-[11px] font-normal text-ink-muted">
                        {project.index}
                      </span>

                      <div className="transition-transform duration-500 ease-out group-hover:translate-x-2.5">
                        <span
                          className={`block font-display text-[clamp(1.55rem,2.7vw,2.45rem)] leading-[1.1] tracking-[-0.03em] text-ink transition-all duration-300 ${
                            isHovered ? "font-semibold" : "font-normal"
                          }`}
                        >
                          {project.title}
                        </span>
                        <span className="mt-1.5 block text-[13px] font-normal text-ink-muted">
                          {project.subtitle}
                          {project.isSupportingProof
                            ? " — Supporting Proof"
                            : ""}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pl-9 sm:shrink-0 sm:pl-0">
                      <span className="font-mono text-[11px] font-normal tracking-[0.08em] text-ink-muted">
                        {project.category.toUpperCase()}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

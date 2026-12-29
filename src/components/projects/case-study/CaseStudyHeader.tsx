"use client";

import { motion, type Transition } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import type { Project } from "@/types/project";

interface CaseStudyHeaderProps {
  project: Project;
  isOverlay: boolean;
  isCollapsing: boolean;
  getStaggerTransition: (extraDelay: number) => Transition;
}

export function CaseStudyHeader({
  project,
  isOverlay,
  isCollapsing,
  getStaggerTransition,
}: CaseStudyHeaderProps) {
  const hasLiveDemo = Boolean(project.links?.liveDemo);
  const hasPlayableBuild = Boolean(project.links?.playableBuild);
  const hasGithub = Boolean(project.links?.github);
  const hasAnyLink = hasLiveDemo || hasPlayableBuild || hasGithub;

  return (
    <div className="grid grid-cols-1 gap-12 border-b border-hairline pb-16 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        {/* Stagger Group 1: Index + Status + Title (0.45s) */}
        <motion.div
          initial={isOverlay ? { opacity: 0, y: 24 } : false}
          animate={{
            opacity: isCollapsing ? 0 : 1,
            y: isCollapsing ? 16 : 0,
          }}
          transition={getStaggerTransition(0)}
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
            <span className="text-ink">{project.index}</span>
            <span aria-hidden="true">/</span>
            <span>{project.statusBadge.toUpperCase()}</span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.1rem,4.5vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.035em] text-ink">
            {project.title}
          </h1>
        </motion.div>

        {/* Stagger Group 2: Subtitle & Narrative Description (0.52s) */}
        <motion.div
          initial={isOverlay ? { opacity: 0, y: 24 } : false}
          animate={{
            opacity: isCollapsing ? 0 : 1,
            y: isCollapsing ? 16 : 0,
          }}
          transition={getStaggerTransition(0.07)}
        >
          <p className="mt-3 text-[15px] font-normal text-ink-muted">
            {project.subtitle}
          </p>

          <p className="mt-8 max-w-2xl text-[16px] font-normal leading-[1.78] text-ink-secondary">
            {project.summary}
          </p>
        </motion.div>
      </div>

      {/* Stagger Group 3: Right Metadata Dossier & Conditional Links (0.58s) */}
      <motion.div
        initial={isOverlay ? { opacity: 0, y: 24 } : false}
        animate={{
          opacity: isCollapsing ? 0 : 1,
          y: isCollapsing ? 16 : 0,
        }}
        transition={getStaggerTransition(0.13)}
        className="flex flex-col justify-between space-y-7 border-t border-hairline pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12"
      >
        <div className="space-y-6">
          <div>
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              ROLE
            </p>
            <p className="mt-1.5 text-[14px] font-medium text-ink">
              {project.role}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              TIMELINE
            </p>
            <p className="mt-1.5 text-[14px] font-medium text-ink">
              {project.timeline}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              STACK
            </p>
            <p className="mt-1.5 font-mono text-[12px] font-normal leading-relaxed text-ink-secondary">
              {project.techStack.join("  ·  ")}
            </p>
          </div>
        </div>

        {/* Strictly Conditional External Links (PRD Guardrail: no GitHub for Niskala) */}
        <div className="flex flex-wrap items-center gap-3.5 pt-2">
          {hasLiveDemo && project.links?.liveDemo && (
            <a
              href={project.links.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 bg-ink px-6 text-[12px] font-medium tracking-[0.01em] text-canvas transition-opacity duration-300 hover:opacity-80"
            >
              <span>Live Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {hasPlayableBuild && project.links?.playableBuild && (
            <a
              href={project.links.playableBuild}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 border border-ink px-6 text-[12px] font-medium tracking-[0.01em] text-ink transition-colors duration-300 hover:bg-ink hover:text-canvas"
            >
              <span>Playable Build</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {hasGithub && project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 border border-hairline-strong px-5 text-[12px] font-medium tracking-[0.01em] text-ink transition-colors duration-300 hover:border-ink"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {!hasAnyLink && (
            <span className="font-mono text-[11px] font-light tracking-[0.06em] text-ink-muted">
              Vertical Slice / Visual Case Study
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

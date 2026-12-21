"use client";

import Link from "next/link";
import { motion, type Transition } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types/project";

interface NextProjectBandProps {
  nextProject: Project;
  isOverlay: boolean;
  isCollapsing: boolean;
  transition: Transition;
  onSelectProject?: (project: Project) => void;
}

export function NextProjectBand({
  nextProject,
  isOverlay,
  isCollapsing,
  transition,
  onSelectProject,
}: NextProjectBandProps) {
  const bandClassName =
    "group flex w-full flex-col justify-between gap-6 text-left sm:flex-row sm:items-end";

  const content = (
    <>
      <div>
        <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
          NEXT PROJECT · {nextProject.index}
        </p>
        <p className="mt-3 font-display text-[clamp(1.75rem,3.6vw,3.1rem)] font-medium tracking-[-0.03em] text-ink transition-transform duration-500 ease-out group-hover:translate-x-2">
          {nextProject.title}
        </p>
      </div>
      <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-ink-muted transition-colors duration-300 group-hover:text-ink">
        <span>OPEN</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </>
  );

  return (
    <motion.section
      initial={isOverlay ? { opacity: 0, y: 20 } : false}
      animate={{
        opacity: isCollapsing ? 0 : 1,
        y: isCollapsing ? 16 : 0,
      }}
      transition={transition}
      className="border-t border-hairline bg-canvas"
      aria-label="Next project"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-16 sm:px-10 sm:py-24">
        {isOverlay && onSelectProject ? (
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className={bandClassName}
          >
            {content}
          </button>
        ) : (
          <Link href={`/projects/${nextProject.slug}`} className={bandClassName}>
            {content}
          </Link>
        )}
      </div>
    </motion.section>
  );
}

"use client";

import Image from "next/image";
import type { Project } from "@/types/project";

interface ProjectVisualProps {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
  nativeFullRes?: boolean;
}

export function ProjectVisual({
  project,
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 1000px",
  priority = false,
  nativeFullRes = false,
}: ProjectVisualProps) {
  if (project.thumbnail) {
    const useDirectImg = nativeFullRes || project.thumbnail.startsWith("/api/");
    return (
      <div className={`relative overflow-hidden bg-[#0a0a0c] ${className}`}>
        {useDirectImg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            fill
            priority={priority}
            quality={95}
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-900 via-[#111114] to-zinc-950 ${className}`}
    >
      {/* Subtle architectural grid */}
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-75" />

      {/* Unique monochrome geometric schematic per project motif */}
      <svg
        viewBox="0 0 480 270"
        className="relative h-full w-full text-zinc-300/60"
        fill="none"
        aria-hidden="true"
      >
        {project.visualMotif === "coop" && (
          <g>
            <polygon
              points="155,175 215,140 275,175 215,210"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="rgba(255,255,255,0.04)"
            />
            <polygon
              points="215,130 275,95 335,130 275,165"
              stroke="#f4f4f5"
              strokeWidth="1.3"
              fill="rgba(255,255,255,0.07)"
            />
            <circle cx="195" cy="122" r="18" stroke="#f4f4f5" strokeWidth="1.2" />
            <rect
              x="280"
              y="72"
              width="30"
              height="30"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.2"
              transform="rotate(14 295 87)"
            />
            <path
              d="M213 122 C 242 122, 248 92, 278 92"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
          </g>
        )}

        {project.visualMotif === "combat" && (
          <g>
            <circle cx="240" cy="135" r="82" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 6" />
            <path
              d="M145 190 Q 235 62 342 88"
              stroke="#f4f4f5"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M162 202 Q 245 92 332 110"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.55"
            />
            <polygon
              points="240,88 274,135 240,182 206,135"
              stroke="#f4f4f5"
              strokeWidth="1.2"
              fill="rgba(255,255,255,0.05)"
            />
          </g>
        )}

        {project.visualMotif === "horror" && (
          <g>
            <circle cx="240" cy="135" r="76" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
            <circle cx="240" cy="135" r="46" stroke="#f4f4f5" strokeWidth="1.2" opacity="0.85" />
            <path d="M180 205 L240 62 L300 205 Z" stroke="currentColor" strokeWidth="1" opacity="0.55" />
            <line x1="120" y1="135" x2="360" y2="135" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
            <circle cx="240" cy="135" r="6" fill="#f4f4f5" />
          </g>
        )}

        {project.visualMotif === "diorama" && (
          <g>
            <polygon
              points="240,48 318,92 318,178 240,222 162,178 162,92"
              stroke="#f4f4f5"
              strokeWidth="1.2"
              fill="rgba(255,255,255,0.03)"
            />
            <line x1="240" y1="48" x2="240" y2="222" stroke="currentColor" strokeWidth="0.8" />
            <line x1="162" y1="92" x2="318" y2="178" stroke="currentColor" strokeWidth="0.8" />
            <line x1="318" y1="92" x2="162" y2="178" stroke="currentColor" strokeWidth="0.8" />
            <polygon
              points="240,86 284,111 284,159 240,184 196,159 196,111"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeDasharray="3 4"
            />
          </g>
        )}

        {project.visualMotif === "web3d" && (
          <g>
            <ellipse
              cx="240"
              cy="135"
              rx="116"
              ry="42"
              stroke="#f4f4f5"
              strokeWidth="1.2"
              transform="rotate(-14 240 135)"
            />
            <ellipse
              cx="240"
              cy="135"
              rx="116"
              ry="42"
              stroke="currentColor"
              strokeWidth="0.9"
              transform="rotate(24 240 135)"
            />
            <circle cx="240" cy="135" r="34" stroke="#f4f4f5" strokeWidth="1.2" fill="rgba(255,255,255,0.06)" />
          </g>
        )}

        {project.visualMotif === "fullstack" && (
          <g>
            <rect x="130" y="68" width="90" height="54" rx="6" stroke="#f4f4f5" strokeWidth="1.1" />
            <rect x="260" y="68" width="90" height="54" rx="6" stroke="currentColor" strokeWidth="1" />
            <rect x="195" y="152" width="90" height="54" rx="6" stroke="#f4f4f5" strokeWidth="1.1" />
            <line x1="220" y1="95" x2="260" y2="95" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="175" y1="122" x2="225" y2="152" stroke="currentColor" strokeWidth="1" />
            <line x1="305" y1="122" x2="255" y2="152" stroke="currentColor" strokeWidth="1" />
          </g>
        )}
      </svg>

      {/* Editorial corner index */}
      <span className="pointer-events-none absolute top-3.5 left-4 font-mono text-[10px] tracking-[0.18em] text-ink-muted">
        {`[${project.index} // ${project.category.toUpperCase()}]`}
      </span>
      <span className="pointer-events-none absolute right-4 bottom-3.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted">
        PREVIEW SLOT • .WEBP READY
      </span>
    </div>
  );
}

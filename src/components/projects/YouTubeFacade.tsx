"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "@/types/project";
import { ProjectVisual } from "./ProjectVisual";

interface YouTubeFacadeProps {
  project: Project;
}

/**
 * Click-to-play YouTube Unlisted facade.
 * Zero iframe JS loaded until the user activates playback.
 */
export function YouTubeFacade({ project }: YouTubeFacadeProps) {
  const [playing, setPlaying] = useState(false);
  const [failedSlug, setFailedSlug] = useState<string | null>(null);
  const useFallbackCover = failedSlug === project.slug;

  if (project.youtubeId && playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
          title={`${project.title} gameplay walkthrough`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  const facadePosterUrl =
    project.youtubeId && !useFallbackCover
      ? `/api/yt-thumb/${project.youtubeId}`
      : project.thumbnail;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0c]">
      {facadePosterUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={facadePosterUrl}
          alt={`${project.title} video walkthrough cover`}
          loading="lazy"
          decoding="async"
          onError={() => {
            if (!useFallbackCover && project.thumbnail) {
              setFailedSlug(project.slug);
            }
          }}
          className="h-full w-full object-cover"
        />
      ) : (
        <ProjectVisual project={project} className="h-full w-full" />
      )}

      {project.youtubeId ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${project.title} video walkthrough`}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/35 transition-colors hover:bg-black/20"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0a0a0b] transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-white/85">
            PLAY WALKTHROUGH (YOUTUBE)
          </span>
        </button>
      ) : (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-black/65 px-5 py-2.5 backdrop-blur-sm">
          <span className="font-mono text-[10px] tracking-[0.14em] text-white/75">
            YOUTUBE UNLISTED EMBED READY
          </span>
          <span className="font-mono text-[10px] text-white/45">0 MB /PUBLIC</span>
        </div>
      )}
    </div>
  );
}

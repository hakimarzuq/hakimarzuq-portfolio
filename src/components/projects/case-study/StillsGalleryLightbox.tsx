"use client";

import { useEffect, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { formatIndex } from "@/lib/site";
import type { ProjectStill } from "@/types/project";

interface StillsGalleryLightboxProps {
  screenshots: ProjectStill[];
  heading?: string;
  isLightboxOpenRef?: RefObject<boolean>;
}

/**
 * 3-column stills gallery with minimalist fullscreen lightbox.
 * Mount with `key={project.slug}` so switching projects automatically resets state.
 */
export function StillsGalleryLightbox({
  screenshots,
  heading = "Engine & Environment Stills",
  isLightboxOpenRef,
}: StillsGalleryLightboxProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (isLightboxOpenRef) {
      isLightboxOpenRef.current = lightboxIndex !== null;
    }
    return () => {
      if (isLightboxOpenRef) {
        isLightboxOpenRef.current = false;
      }
    };
  }, [lightboxIndex, isLightboxOpenRef]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setLightboxIndex(null);
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) =>
            prev === null
              ? null
              : (prev - 1 + screenshots.length) % screenshots.length
        );
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, screenshots.length]);

  const activeStill =
    lightboxIndex !== null ? screenshots[lightboxIndex] : undefined;

  return (
    <>
      <section
        className="mt-16 border-t border-hairline pt-16 sm:mt-20 sm:pt-20"
        aria-label="Production and level stills"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              DEVELOPMENT DOCUMENTATION
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-ink">
              {heading}
            </h2>
          </div>
          <p className="font-mono text-[11px] font-normal tracking-[0.1em] text-ink-muted">
            CLICK ANY FRAME TO INSPECT
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {screenshots.map((still, idx) => {
            const isContain = still.fit === "contain";
            return (
              <figure key={still.src} className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  style={
                    isContain
                      ? { backgroundColor: still.bgColor ?? "#eef1f5" }
                      : undefined
                  }
                  className={`relative block w-full cursor-zoom-in overflow-hidden border border-hairline text-left ${
                    isContain
                      ? "aspect-[4/5] sm:aspect-[3/4]"
                      : "aspect-[16/10] bg-[#0a0a0c]"
                  }`}
                  aria-label={`Inspect ${still.caption}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={still.src}
                    alt={still.caption}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                      isContain ? "object-contain p-3 sm:p-4" : "object-cover"
                    }`}
                  />
                </button>
                <figcaption className="mt-3 space-y-1">
                  {still.tag && (
                    <p className="font-mono text-[11px] font-normal tracking-[0.1em] text-ink-muted">
                      {formatIndex(idx + 1)} · {still.tag}
                    </p>
                  )}
                  <p className="text-[13px] font-normal leading-relaxed text-ink-secondary">
                    {still.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && activeStill && (
          <motion.div
            key="stills-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#0a0a0b]/94 p-6 text-white backdrop-blur-md sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Inspect screenshot"
          >
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-white/65">
              <span>
                {formatIndex(lightboxIndex + 1)} / {formatIndex(screenshots.length)}
                {activeStill.tag ? ` · ${activeStill.tag}` : ""}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex cursor-pointer items-center gap-2 text-white/75 transition-colors hover:text-white"
                aria-label="Close lightbox"
              >
                <span>ESC</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto my-4 flex max-h-[76vh] max-w-[1280px] flex-1 items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeStill.src}
                alt={activeStill.caption}
                className="max-h-[76vh] w-auto max-w-full border border-white/10 object-contain"
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-6"
            >
              <p className="text-[13px] font-light text-white/80">
                {activeStill.caption}
              </p>
              <div className="flex shrink-0 items-center gap-4 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + screenshots.length) %
                        screenshots.length
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">PREV</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % screenshots.length)
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                >
                  <span className="hidden sm:inline">NEXT</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

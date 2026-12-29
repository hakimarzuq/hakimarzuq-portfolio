import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

/**
 * Monumental Print Colophon Footer:
 * Zero generic CTA clichés — a quiet 3-column print colophon anchored by an
 * edge-to-edge lowercase architectural wordmark cropped gently at the bottom edge.
 */
export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-hairline bg-canvas pt-24 [content-visibility:auto] [contain-intrinsic-size:1px_520px] sm:pt-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Quiet 3-Column Print Colophon */}
        <div className="grid grid-cols-1 gap-12 pb-20 sm:grid-cols-3 sm:pb-28">
          {/* Column 1 — Correspondence */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              CORRESPONDENCE
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex items-baseline gap-2 border-b border-ink/50 pb-1 font-display text-xl font-medium tracking-[-0.02em] text-ink transition-opacity duration-300 hover:opacity-55 sm:text-2xl"
            >
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="max-w-xs pt-1 text-[13px] font-normal leading-relaxed text-ink-secondary">
              Available for Game Development, Technical Art, and Creative 3D Web
              collaborations.
            </p>
          </div>

          {/* Column 2 — Index & Documents */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              ARCHIVE &amp; LINKS
            </p>
            <ul className="space-y-2.5 text-[14px] font-normal text-ink">
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-opacity duration-300 hover:opacity-55"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-opacity duration-300 hover:opacity-55"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed select-none items-baseline text-ink/60"
                >
                  <span>AHS Studio</span>
                  <sup className="ml-1 font-mono text-[8px] tracking-[0.12em] text-ink/45">
                    SOON
                  </sup>
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3 — Colophon Metadata */}
          <div className="space-y-3 sm:text-right">
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              COLOPHON
            </p>
            <p className="text-[14px] font-normal text-ink">
              {PROFILE.legalName}
            </p>
            <p className="font-mono text-[11px] font-normal text-ink-muted">
              {PROFILE.domain} · Semarang, ID
            </p>
            <p className="font-mono text-[11px] font-normal text-ink-muted">
              © 2026 {PROFILE.handle}
            </p>
          </div>
        </div>
      </div>

      {/* Monumental edge-to-edge architectural lowercase signature */}
      <div
        aria-hidden="true"
        className="w-full select-none border-t border-hairline px-3 pt-4 sm:px-6"
      >
        <p className="text-center font-display text-[clamp(3.6rem,15.5vw,15.5rem)] font-normal leading-[0.8] tracking-[-0.055em] text-ink/[0.92]">
          {PROFILE.handle}
        </p>
      </div>
    </footer>
  );
}

"use client";

import { formatIndex } from "@/lib/site";
import type { Project } from "@/types/project";
import { WireframeGallery } from "../WireframeGallery";
import { YouTubeFacade } from "../YouTubeFacade";
import { CodeArchitectureSection } from "./CodeArchitectureSection";

interface CaseStudySectionsProps {
  project: Project;
  stillsSlot?: React.ReactNode;
}

export function CaseStudySections({
  project,
  stillsSlot,
}: CaseStudySectionsProps) {
  const hasGalleryAssets =
    Boolean(project.galleryAssets) && (project.galleryAssets?.length ?? 0) > 0;
  const hasMediaStage = hasGalleryAssets || Boolean(project.youtubeId);

  return (
    <>
      {hasMediaStage && (
        <section className="py-16 sm:py-20" aria-label="Project media stage">
          <p className="mb-6 font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
            {hasGalleryAssets
              ? "INTERACTIVE 3D ASSET & TOPOLOGY INSPECTOR"
              : "WALKTHROUGH & PREVIEW"}
          </p>
          {hasGalleryAssets && project.galleryAssets ? (
            <WireframeGallery assets={project.galleryAssets} />
          ) : (
            <YouTubeFacade project={project} />
          )}
        </section>
      )}

      <section
        className={`${hasMediaStage ? "border-t border-hairline " : ""}pt-16 sm:pt-20`}
        aria-label="Engineering and design contributions"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
              ENGINEERING &amp; DESIGN
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-ink">
              Key Contributions
            </h2>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-hairline border-y border-hairline">
              {project.technicalHighlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-6 py-6 text-[15px] font-normal leading-[1.75] text-ink-secondary"
                >
                  <span className="mt-0.5 font-mono text-[11px] font-normal text-ink-muted">
                    {formatIndex(idx + 1)}
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Optional Production Pipeline — concise 2-column "How It Was Made" */}
      {project.pipeline && project.pipeline.length > 0 && (
        <section
          className="mt-16 border-t border-hairline pt-16 sm:mt-20 sm:pt-20"
          aria-label="Production pipeline and making-of breakdown"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
                PRODUCTION PIPELINE
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-ink">
                How It Was Made
              </h2>
              <p className="mt-3 max-w-xs text-[14px] font-normal leading-[1.7] text-ink-secondary">
                {project.pipelineIntro ??
                  "End-to-end production workflow from asset creation to engine integration."}
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
              {project.pipeline.map((step) => (
                <li key={step.index} className="border-t border-hairline pt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[12px] font-medium text-ink-secondary">
                      {step.tool}
                    </span>
                    <span className="font-mono text-[11px] font-normal text-ink-muted">
                      {step.index}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-[17px] font-medium tracking-[-0.015em] text-ink">
                    {step.title}
                  </h3>

                  <p className="mt-1.5 text-[14px] font-normal leading-[1.7] text-ink-secondary">
                    {step.detail}
                  </p>

                  {step.image && (
                    <div className="mt-4 aspect-[16/10] w-full overflow-hidden border border-hairline bg-[#0a0a0c]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={step.image}
                        alt={`${step.title} — ${step.tool}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Optional Core Gameplay Systems Matrix (2x2 Architectural Grid) */}
      {project.systems && project.systems.length > 0 && (
        <section
          className="mt-16 border-t border-hairline pt-16 sm:mt-20 sm:pt-20"
          aria-label="Core gameplay systems"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
                GAMEPLAY ARCHITECTURE
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-ink">
                Core Systems
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
              {project.systems.map((sys, idx) => (
                <div key={sys.label} className="border-t border-hairline pt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[17px] font-medium tracking-[-0.015em] text-ink">
                      {sys.label}
                    </h3>
                    <span className="font-mono text-[11px] font-normal text-ink-muted">
                      {formatIndex(idx + 1)}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] font-normal leading-[1.7] text-ink-secondary">
                    {sys.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Interactive Code Architecture Excerpts */}
      {project.codeSnippets && project.codeSnippets.length > 0 && (
        <CodeArchitectureSection
          snippets={project.codeSnippets}
          intro={project.codeIntro}
          repoUrl={project.links?.github}
        />
      )}

      {/* Optional Chapter Progression Ledger */}
      {project.chapters && project.chapters.length > 0 && (
        <section
          className="mt-16 border-t border-hairline pt-16 sm:mt-20 sm:pt-20"
          aria-label="Chapter progression"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
                PLAYABLE STRUCTURE
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-ink">
                Chapter Progression
              </h2>
            </div>

            <div className="lg:col-span-8">
              <ol className="divide-y divide-hairline border-y border-hairline">
                {project.chapters.map((chapter) => (
                  <li
                    key={chapter.index}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="font-mono text-[11px] font-normal tracking-[0.1em] text-ink-muted sm:col-span-2 sm:pt-1">
                      CH. {chapter.index}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-[17px] font-medium tracking-[-0.015em] text-ink">
                        {chapter.title}
                      </h3>
                      <p className="mt-2 text-[14px] font-normal leading-[1.75] text-ink-secondary">
                        {chapter.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {stillsSlot}

      {/* Optional Team & Competition Credits Colophon */}
      {project.credits && (
        <section
          className="mt-16 border-t border-hairline pt-12 sm:mt-20"
          aria-label="Project credits"
        >
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
                TEAM
              </p>
              <p className="mt-2 font-display text-[15px] font-medium text-ink">
                {project.credits.teamName}
              </p>
              {project.credits.context && (
                <p className="mt-1 text-[13px] font-normal text-ink-secondary">
                  {project.credits.context}
                </p>
              )}
            </div>

            <div>
              <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
                MEMBERS
              </p>
              <ul className="mt-2 space-y-1.5 text-[14px] font-normal text-ink-secondary">
                {project.credits.members.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </div>

            {project.credits.advisor && (
              <div>
                <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
                  ADVISOR
                </p>
                <p className="mt-2 text-[14px] font-normal text-ink-secondary">
                  {project.credits.advisor}
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}

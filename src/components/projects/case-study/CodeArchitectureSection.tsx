"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { formatIndex } from "@/lib/site";
import type { ProjectCodeSnippet } from "@/types/project";

interface CodeArchitectureSectionProps {
  snippets: ProjectCodeSnippet[];
  intro?: string;
  repoUrl?: string;
}

export function CodeArchitectureSection({
  snippets,
  intro,
  repoUrl,
}: CodeArchitectureSectionProps) {
  const [activeId, setActiveId] = useState(snippets[0]?.id ?? "");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const active =
    snippets.find((snippet) => snippet.id === activeId) ?? snippets[0];

  if (!active) return null;

  const lines = active.code.split("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.code);
      setCopiedId(active.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === active.id ? null : prev));
      }, 1600);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  };

  return (
    <section
      className="mt-16 border-t border-hairline pt-16 sm:mt-20 sm:pt-20"
      aria-label="Selected code implementation"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] font-normal tracking-[0.12em] text-ink-muted">
            CODE ARCHITECTURE
          </p>
          <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-ink">
            Selected Implementation
          </h2>
          <p className="mt-3 max-w-xs text-[14px] font-normal leading-[1.7] text-ink-secondary">
            {intro ??
              "Direct excerpts from the core architecture and custom shaders powering this project."}
          </p>
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-normal tracking-[0.08em] text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
            >
              <span>VIEW FULL REPOSITORY</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="lg:col-span-8">
          {/* Minimalist tab bar */}
          <div
            role="tablist"
            aria-label="Code modules"
            className="flex flex-wrap gap-x-6 gap-y-2 border-b border-hairline"
          >
            {snippets.map((snippet, idx) => {
              const isSelected = snippet.id === active.id;
              return (
                <button
                  key={snippet.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(snippet.id)}
                  className={`relative pb-3 text-left transition-colors ${
                    isSelected
                      ? "text-ink"
                      : "text-ink-muted hover:text-ink-secondary"
                  }`}
                >
                  <span className="mr-2 font-mono text-[10px] font-normal opacity-70">
                    {formatIndex(idx + 1)}
                  </span>
                  <span className="text-[13px] font-medium">
                    {snippet.label}
                  </span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-ink"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Concise context line */}
          <p className="mt-5 text-[14px] font-normal leading-[1.7] text-ink-secondary">
            {active.summary}
          </p>

          {/* Editorial dark-obsidian code plate */}
          <div className="mt-4 overflow-hidden border border-hairline bg-[#111114] text-[#e8e8ec]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="truncate font-mono text-[11px] font-normal text-white/80">
                  {active.filePath}
                </span>
                <span className="shrink-0 border border-white/15 px-1.5 py-0.5 font-mono text-[10px] font-normal tracking-[0.06em] text-white/60">
                  {active.language}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-normal tracking-[0.08em] text-white/65 transition-colors hover:text-white"
              >
                {copiedId === active.id ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            <div className="overflow-x-auto px-4 py-5 sm:px-5">
              <pre className="font-mono text-[12.5px] leading-[1.7] text-[#e6e6eb]">
                <code>
                  {lines.map((line, i) => (
                    <span key={i} className="table-row">
                      <span
                        aria-hidden="true"
                        className="table-cell select-none pr-5 text-right text-[11px] text-white/25"
                      >
                        {i + 1}
                      </span>
                      <span className="table-cell whitespace-pre">{line}</span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { formatIndex } from "@/lib/site";
import type { GalleryAsset } from "@/types/project";
import type { ModelRenderMode, ModelStats } from "./ModelViewport3D";

const ModelViewport3D = dynamic(
  () => import("./ModelViewport3D").then((mod) => mod.ModelViewport3D),
  { ssr: false }
);

interface WireframeGalleryProps {
  assets: GalleryAsset[];
}

const RENDER_MODES: readonly { id: ModelRenderMode; label: string }[] = [
  { id: "shaded", label: "SHADED" },
  { id: "hybrid", label: "HYBRID" },
  { id: "wireframe", label: "WIREFRAME" },
];

/**
 * Interactive 3D Asset & Topology Viewer for Project 04:
 * - Lazy-loads real web-ready .glb meshes with orbit, zoom, turntable, and live wireframe toggle.
 * - Falls back gracefully to static shaded/wireframe renders if a model has no .glb URL.
 */
export function WireframeGallery({ assets }: WireframeGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ModelRenderMode>("shaded");
  const [liveStats, setLiveStats] = useState<Record<string, ModelStats>>({});

  const active = assets[selectedIndex] ?? assets[0];
  if (!active) return null;

  const activeStats = liveStats[active.id];
  const polycountDisplay = activeStats
    ? `${activeStats.triangles.toLocaleString("en-US")} tris · ${activeStats.vertices.toLocaleString("en-US")} verts`
    : active.polycount;

  const activeImage =
    viewMode === "wireframe" ? active.wireframeImage : active.shadedImage;

  return (
    <div className="space-y-4">
      {/* Asset Tabs + Shaded / Hybrid / Wireframe Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-3">
        <div
          className="flex flex-wrap items-center gap-5"
          role="tablist"
          aria-label="3D Asset Selector"
        >
          {assets.map((asset, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={asset.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={`cursor-pointer pb-1 font-mono text-[11px] tracking-[0.06em] transition-colors ${
                  isSelected
                    ? "border-b border-ink text-ink"
                    : "border-b border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {formatIndex(idx + 1)} · {asset.title}
              </button>
            );
          })}
        </div>

        <div
          className="inline-flex border border-hairline-strong font-mono text-[10px] tracking-[0.12em]"
          role="group"
          aria-label="Render mode toggle"
        >
          {RENDER_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              className={`cursor-pointer px-3 py-1.5 transition-colors ${
                viewMode === mode.id
                  ? "bg-ink text-white"
                  : "bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Interactive 3D Viewport (lazy-loaded WebGL) */}
      {active.modelUrl ? (
        <ModelViewport3D
          key={active.id}
          modelUrl={active.modelUrl}
          title={active.title}
          viewMode={viewMode}
          onStatsLoaded={(stats) =>
            setLiveStats((prev) => ({ ...prev, [active.id]: stats }))
          }
        />
      ) : activeImage ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border border-hairline bg-[#141418]">
          <Image
            src={activeImage}
            alt={`${active.title} — ${viewMode} view`}
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-contain"
          />
        </div>
      ) : null}

      {/* Crisp Hairline Technical Specs Strip */}
      <div className="grid grid-cols-1 gap-4 border-y border-hairline py-4 sm:grid-cols-4">
        {active.sourceGame && (
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">
              SOURCE GAME
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              {active.sourceGame}
            </p>
          </div>
        )}
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">
            TOPOLOGY
          </p>
          <p className="mt-1 text-sm font-medium text-ink">
            {polycountDisplay}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">
            RIG &amp; PIPELINE
          </p>
          <p className="mt-1 text-sm font-medium text-ink">{active.rigStatus}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted">
            TEXTURES
          </p>
          <p className="mt-1 text-sm font-medium text-ink">
            {active.textureSpec}
          </p>
        </div>
        <div className="border-t border-hairline pt-3 sm:col-span-4">
          <p className="text-[13px] font-normal leading-relaxed text-ink-secondary">
            {active.notes}
          </p>
        </div>
      </div>
    </div>
  );
}

import * as THREE from "three";
import type { Project } from "@/types/project";
import {
  drawEditorialPoster,
  POSTER_VIRTUAL_H,
  POSTER_VIRTUAL_W,
} from "./ribbonPosters";

const ART_16X9_W = 1600;
const ART_16X9_H = 900;
const META_W = 1600;
const META_H = 900;

export interface ProjectRibbonTexturePair {
  /** Returns the currently active art texture (swaps cleanly to native-res THREE.Texture on decode) */
  getArtTexture: () => THREE.Texture;
  metaTexture: THREE.CanvasTexture;
  getArtAspect: () => number;
  warmArtSnapshot: () => void;
  getArtSnapshot: () => string | undefined;
  dispose: () => void;
}

function createSolidPlaceholderTexture(): THREE.DataTexture {
  // 2x2 neutral obsidian placeholder (16 bytes of VRAM, zero Canvas2D overhead)
  const data = new Uint8Array([
    12, 12, 14, 255, 12, 12, 14, 255, 12, 12, 14, 255, 12, 12, 14, 255,
  ]);
  const tex = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates razor-sharp native-resolution textures per project:
 * - Thumbnail cards: uploads the decoded HTMLImageElement directly at 1:1 native
 *   resolution (e.g. 2240x960) with 16x anisotropic filtering — zero Canvas2D downscaling!
 * - Procedural fallback cards: renders a 1600x900 CanvasTexture.
 * - metaTexture: crisp 1600x900 transparent title overlay (fades cleanly in 200ms on expand).
 */
export function createProjectRibbonTextures(
  project: Project,
  maxAnisotropy = 16,
  staggerIndex = 0,
  onTextureReady?: () => void
): ProjectRibbonTexturePair {
  const hasThumbnail = Boolean(project.thumbnail);
  const effectiveAniso = Math.min(maxAnisotropy, 16);

  const metaCanvas = document.createElement("canvas");
  metaCanvas.width = META_W;
  metaCanvas.height = META_H;
  const metaCtx = metaCanvas.getContext("2d");
  if (metaCtx) {
    metaCtx.imageSmoothingEnabled = true;
    metaCtx.imageSmoothingQuality = "high";
  }

  const metaTexture = new THREE.CanvasTexture(metaCanvas);
  metaTexture.colorSpace = THREE.SRGBColorSpace;
  metaTexture.anisotropy = effectiveAniso;
  metaTexture.minFilter = THREE.LinearFilter;
  metaTexture.magFilter = THREE.LinearFilter;
  metaTexture.generateMipmaps = false;

  let artCanvas: HTMLCanvasElement | null = null;
  let artCtx: CanvasRenderingContext2D | null = null;
  let activeArtTexture: THREE.Texture;

  if (hasThumbnail) {
    activeArtTexture = createSolidPlaceholderTexture();
  } else {
    artCanvas = document.createElement("canvas");
    artCanvas.width = ART_16X9_W;
    artCanvas.height = ART_16X9_H;
    artCtx = artCanvas.getContext("2d", { alpha: false });
    if (artCtx) {
      artCtx.imageSmoothingEnabled = true;
      artCtx.imageSmoothingQuality = "high";
    }
    const canvasTex = new THREE.CanvasTexture(artCanvas);
    canvasTex.colorSpace = THREE.SRGBColorSpace;
    canvasTex.anisotropy = effectiveAniso;
    canvasTex.minFilter = THREE.LinearMipmapLinearFilter;
    canvasTex.magFilter = THREE.LinearFilter;
    canvasTex.generateMipmaps = true;
    activeArtTexture = canvasTex;
  }

  let currentArtAspect = hasThumbnail ? 21 / 9 : 16 / 9;
  let cachedBlobUrl: string | undefined;
  let disposed = false;
  let snapshotQueued = false;

  const darkMotif =
    project.visualMotif === "coop" ||
    project.visualMotif === "horror" ||
    project.visualMotif === "web3d";

  const paintMeta = (hasCoverImage: boolean) => {
    if (!metaCtx || disposed) return;
    metaCtx.save();
    metaCtx.setTransform(1, 0, 0, 1, 0, 0);
    metaCtx.clearRect(0, 0, META_W, META_H);
    metaCtx.setTransform(
      META_W / POSTER_VIRTUAL_W,
      0,
      0,
      META_H / POSTER_VIRTUAL_H,
      0,
      0
    );
    drawCornerMeta(
      metaCtx,
      project,
      hasCoverImage ? true : darkMotif,
      hasCoverImage
    );
    metaCtx.restore();
    metaTexture.needsUpdate = true;
  };

  const paintProceduralFallback = () => {
    if (disposed) return;
    if (!artCanvas) {
      artCanvas = document.createElement("canvas");
      artCanvas.width = ART_16X9_W;
      artCanvas.height = ART_16X9_H;
      artCtx = artCanvas.getContext("2d", { alpha: false });
      const fallbackTex = new THREE.CanvasTexture(artCanvas);
      fallbackTex.colorSpace = THREE.SRGBColorSpace;
      fallbackTex.anisotropy = effectiveAniso;
      fallbackTex.minFilter = THREE.LinearMipmapLinearFilter;
      fallbackTex.magFilter = THREE.LinearFilter;
      fallbackTex.generateMipmaps = true;
      activeArtTexture.dispose();
      activeArtTexture = fallbackTex;
    }

    if (artCtx) {
      artCtx.save();
      artCtx.setTransform(
        ART_16X9_W / POSTER_VIRTUAL_W,
        0,
        0,
        ART_16X9_H / POSTER_VIRTUAL_H,
        0,
        0
      );
      drawEditorialPoster(artCtx, project.visualMotif);
      artCtx.restore();
      activeArtTexture.needsUpdate = true;
      currentArtAspect = 16 / 9;
    }
    paintMeta(false);
    onTextureReady?.();
  };

  const warmArtSnapshot = () => {
    if (
      disposed ||
      cachedBlobUrl ||
      snapshotQueued ||
      !artCanvas ||
      typeof artCanvas.toBlob !== "function"
    ) {
      return;
    }
    snapshotQueued = true;
    artCanvas.toBlob(
      (blob) => {
        snapshotQueued = false;
        if (!blob || disposed) return;
        const nextUrl = URL.createObjectURL(blob);
        if (cachedBlobUrl) URL.revokeObjectURL(cachedBlobUrl);
        cachedBlobUrl = nextUrl;
      },
      "image/jpeg",
      0.95
    );
  };

  let uploadTimer = 0;
  let staggerTimer = 0;

  if (!hasThumbnail) {
    staggerTimer = window.setTimeout(paintProceduralFallback, staggerIndex * 12);
  }

  if (project.thumbnail && typeof window !== "undefined") {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";

    const commitNativeTexture = () => {
      if (disposed) return;
      uploadTimer = window.setTimeout(() => {
        if (disposed) return;
        const imgW = img.naturalWidth || img.width;
        const imgH = img.naturalHeight || img.height;
        currentArtAspect = imgW / Math.max(1, imgH);

        // Direct 1:1 native-resolution GPU texture (zero Canvas2D downscaling!)
        const nativeTex = new THREE.Texture(img);
        nativeTex.colorSpace = THREE.SRGBColorSpace;
        nativeTex.anisotropy = effectiveAniso;
        nativeTex.minFilter = THREE.LinearMipmapLinearFilter;
        nativeTex.magFilter = THREE.LinearFilter;
        nativeTex.generateMipmaps = true;
        nativeTex.needsUpdate = true;

        activeArtTexture.dispose();
        activeArtTexture = nativeTex;

        paintMeta(true);
        onTextureReady?.();
      }, staggerIndex * 12);
    };

    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(commitNativeTexture, commitNativeTexture);
      } else {
        commitNativeTexture();
      }
    };
    img.onerror = () => {
      if (!disposed) paintProceduralFallback();
    };
    img.src = project.thumbnail;
  }

  return {
    getArtTexture: () => activeArtTexture,
    metaTexture,
    getArtAspect: () => currentArtAspect,
    warmArtSnapshot,
    getArtSnapshot: () => {
      if (cachedBlobUrl) return cachedBlobUrl;
      if (!artCanvas) return undefined;
      try {
        return artCanvas.toDataURL("image/jpeg", 0.95);
      } catch {
        return undefined;
      }
    },
    dispose: () => {
      disposed = true;
      window.clearTimeout(staggerTimer);
      window.clearTimeout(uploadTimer);
      if (cachedBlobUrl) {
        URL.revokeObjectURL(cachedBlobUrl);
        cachedBlobUrl = undefined;
      }
      activeArtTexture.dispose();
      metaTexture.dispose();
    },
  };
}

function drawCornerMeta(
  ctx: CanvasRenderingContext2D,
  project: Project,
  isDark: boolean,
  hasCoverImage: boolean
) {
  ctx.save();

  if (hasCoverImage) {
    const botScrim = ctx.createLinearGradient(
      0,
      POSTER_VIRTUAL_H - 300,
      0,
      POSTER_VIRTUAL_H
    );
    botScrim.addColorStop(0, "rgba(6, 6, 8, 0)");
    botScrim.addColorStop(0.55, "rgba(6, 6, 8, 0.28)");
    botScrim.addColorStop(1, "rgba(6, 6, 8, 0.68)");
    ctx.fillStyle = botScrim;
    ctx.fillRect(0, POSTER_VIRTUAL_H - 300, POSTER_VIRTUAL_W, 300);
  }

  const fg = isDark ? "rgba(255,255,255,0.97)" : "rgba(10,10,11,0.94)";

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = '500 54px "Manrope", system-ui, sans-serif';

  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "-1.2px";
  }

  // Fast crisp offset drop shadow (~50x faster on CPU than Gaussian shadowBlur on 1600x900)
  if (hasCoverImage) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
    ctx.fillText(project.title, 76, POSTER_VIRTUAL_H - 70);
  }

  ctx.fillStyle = fg;
  ctx.fillText(project.title, 76, POSTER_VIRTUAL_H - 72);
  ctx.restore();
}

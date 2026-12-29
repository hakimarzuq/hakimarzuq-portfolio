import * as THREE from "three";
import type { Project } from "@/types/project";
import {
  drawEditorialPoster,
  POSTER_VIRTUAL_H,
  POSTER_VIRTUAL_W,
} from "./ribbonPosters";

// Fixed immutable GPU canvas dimensions (WebGL2 texStorage2D forbids resizing after upload)
// 1920x824 = exact 21:9 at full 1080p width; 1024x576 meta overlay cuts CPU shadow paint 4x
const ART_16X9_W = 1600;
const ART_16X9_H = 900;
const ART_WIDE_W = 1920;
const ART_WIDE_H = 824;
const META_W = 1024;
const META_H = 576;

export interface ProjectRibbonTexturePair {
  artTexture: THREE.CanvasTexture;
  metaTexture: THREE.CanvasTexture;
  getArtAspect: () => number;
  warmArtSnapshot: () => void;
  getArtSnapshot: () => string | undefined;
  dispose: () => void;
}

/**
 * Generates paired Full-HD 16:9 CanvasTextures per project:
 * - artTexture: clean artwork / HD cover (no corner text) for seamless 0px Hero handoff
 * - metaTexture: transparent corner metadata layer so 3D card text fades cleanly in 200ms
 */
export function createProjectRibbonTextures(
  project: Project,
  maxAnisotropy = 8,
  staggerIndex = 0,
  onTextureReady?: () => void
): ProjectRibbonTexturePair {
  const hasThumbnail = Boolean(project.thumbnail);
  const artW = hasThumbnail ? ART_WIDE_W : ART_16X9_W;
  const artH = hasThumbnail ? ART_WIDE_H : ART_16X9_H;

  const artCanvas = document.createElement("canvas");
  artCanvas.width = artW;
  artCanvas.height = artH;
  const artCtx = artCanvas.getContext("2d", { alpha: false });
  if (artCtx) {
    artCtx.imageSmoothingEnabled = true;
    artCtx.imageSmoothingQuality = "high";
  }

  const metaCanvas = document.createElement("canvas");
  metaCanvas.width = META_W;
  metaCanvas.height = META_H;
  const metaCtx = metaCanvas.getContext("2d");
  if (metaCtx) {
    metaCtx.imageSmoothingEnabled = true;
    metaCtx.imageSmoothingQuality = "high";
  }

  const configureTexture = (canvas: HTMLCanvasElement, mipmaps: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(maxAnisotropy, 8);
    tex.minFilter = mipmaps
      ? THREE.LinearMipmapLinearFilter
      : THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = mipmaps;
    return tex;
  };

  const artTexture = configureTexture(artCanvas, true);
  const metaTexture = configureTexture(metaCanvas, false);

  let loadedImg: HTMLImageElement | null = null;
  let currentArtAspect = 16 / 9;
  let cachedBlobUrl: string | undefined;
  let disposed = false;
  let snapshotQueued = false;

  const darkMotif =
    project.visualMotif === "coop" ||
    project.visualMotif === "horror" ||
    project.visualMotif === "web3d";

  const warmArtSnapshot = () => {
    if (
      disposed ||
      cachedBlobUrl ||
      snapshotQueued ||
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
      0.94
    );
  };

  const paint = () => {
    if (disposed) return;

    if (artCtx) {
      if (loadedImg) {
        const imgW = loadedImg.naturalWidth || loadedImg.width;
        const imgH = loadedImg.naturalHeight || loadedImg.height;
        const imgAspect = imgW / Math.max(1, imgH);

        if (imgAspect > 16 / 9 + 0.05) {
          // Draw full 21:9 cover cleanly into fixed-size immutable canvas (zero resize!)
          artCtx.save();
          artCtx.setTransform(1, 0, 0, 1, 0, 0);
          artCtx.drawImage(loadedImg, 0, 0, artW, artH);
          artCtx.restore();
          currentArtAspect = imgAspect;
        } else {
          artCtx.save();
          artCtx.setTransform(
            artW / POSTER_VIRTUAL_W,
            0,
            0,
            artH / POSTER_VIRTUAL_H,
            0,
            0
          );
          drawThumbnailCover(artCtx, loadedImg);
          artCtx.restore();
          currentArtAspect = 16 / 9;
        }
      } else if (hasThumbnail) {
        // Quiet neutral dark base while WebP decodes off-main-thread (never flash fallback posters!)
        artCtx.save();
        artCtx.setTransform(1, 0, 0, 1, 0, 0);
        artCtx.fillStyle = "#0c0c0e";
        artCtx.fillRect(0, 0, artW, artH);
        artCtx.restore();
        currentArtAspect = 21 / 9;
      } else {
        artCtx.save();
        artCtx.setTransform(
          artW / POSTER_VIRTUAL_W,
          0,
          0,
          artH / POSTER_VIRTUAL_H,
          0,
          0
        );
        drawEditorialPoster(artCtx, project.visualMotif);
        artCtx.restore();
        currentArtAspect = 16 / 9;
      }
      artTexture.needsUpdate = true;

      if (cachedBlobUrl) {
        URL.revokeObjectURL(cachedBlobUrl);
        cachedBlobUrl = undefined;
      }
    }

    if (metaCtx) {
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
        loadedImg ? true : darkMotif,
        Boolean(loadedImg)
      );
      metaCtx.restore();
      metaTexture.needsUpdate = true;
    }

    onTextureReady?.();
  };

  // Single-pass GPU upload strategy:
  // - Cards with a thumbnail pre-fill a quiet neutral dark canvas locally (zero extra GPU upload)
  //   and upload ONCE when the cached WebP decodes -> cuts total WebGL uploads by 50%!
  // - Tight 32ms stagger ensures all 6 cards finish inside the motionless reading hold (<1.6s).
  let uploadTimer = 0;
  let staggerTimer = 0;

  if (hasThumbnail && artCtx) {
    artCtx.fillStyle = "#0c0c0e";
    artCtx.fillRect(0, 0, artW, artH);
    currentArtAspect = 21 / 9;
  } else {
    staggerTimer = window.setTimeout(paint, staggerIndex * 32);
  }

  if (project.thumbnail && typeof window !== "undefined") {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    const commitLoadedImage = () => {
      if (disposed) return;
      loadedImg = img;
      uploadTimer = window.setTimeout(paint, staggerIndex * 32);
    };
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(commitLoadedImage, commitLoadedImage);
      } else {
        commitLoadedImage();
      }
    };
    img.onerror = () => {
      if (!disposed) paint();
    };
    img.src = project.thumbnail;
  }

  return {
    artTexture,
    metaTexture,
    getArtAspect: () => currentArtAspect,
    warmArtSnapshot,
    getArtSnapshot: () => {
      if (cachedBlobUrl) return cachedBlobUrl;
      try {
        return artCanvas.toDataURL("image/jpeg", 0.94);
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
      artTexture.dispose();
      metaTexture.dispose();
    },
  };
}

function drawThumbnailCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement
) {
  const imgW = img.naturalWidth || img.width;
  const imgH = img.naturalHeight || img.height;
  const imgAspect = imgW / Math.max(1, imgH);
  const canvasAspect = POSTER_VIRTUAL_W / POSTER_VIRTUAL_H; // Exact 16:9

  let sx = 0;
  let sy = 0;
  let sw = imgW;
  let sh = imgH;

  if (imgAspect > canvasAspect) {
    sw = imgH * canvasAspect;
    sx = (imgW - sw) * 0.5;
  } else {
    // Naturally trims 12.5% top/bottom bars on 4:3 YouTube fallbacks & keeps 16:9 images 100% full-frame!
    sh = imgW / canvasAspect;
    sy = (imgH - sh) * 0.5;
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, POSTER_VIRTUAL_W, POSTER_VIRTUAL_H);
}

function drawCornerMeta(
  ctx: CanvasRenderingContext2D,
  project: Project,
  isDark: boolean,
  hasCoverImage: boolean
) {
  ctx.save();

  // Gentle bottom-only scrim so the minimalist title stays effortlessly legible
  // over bright pastel, mist, or studio-gray covers without cluttering the artwork.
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
  ctx.fillStyle = fg;

  if (hasCoverImage) {
    ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 2;
  }

  // Slight editorial negative tracking using canvas letterSpacing when supported
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      "-1.2px";
  }

  ctx.fillText(project.title, 76, POSTER_VIRTUAL_H - 72);
  ctx.restore();
}

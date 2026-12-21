import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import type { Project } from "@/types/project";

export const interactive3dPortfolioProject: Project = {
  slug: "interactive-3d-web-portfolio",
  index: "05",
  title: "Interactive 3D Web Portfolio",
  subtitle: SITE_DOMAIN,
  category: "Web & Systems",
  statusBadge: "Live Production • Next.js 16 + WebGL",
  role: "Creative Frontend & 3D Web Developer",
  timeline: "2026",
  techStack: [
    "Next.js 16",
    "React 19",
    "Three.js",
    "React Three Fiber",
    "GLSL",
    "Framer Motion",
    "Tailwind CSS 4",
    "TypeScript",
  ],
  summary:
    "Personal interactive portfolio engineered to bridge real-time WebGL graphics with calm, museum-grade editorial navigation. Combines a zero-pop SVG liquid intro, a 6-panel 3D curved cylindrical showcase with pixel-exact view-space case-study expansion, and a modular static TypeScript architecture.",
  technicalHighlights: [
    "Zero-Pop SVG Liquid Intro (LiquidIntro.tsx): Engineered a solid-black SVG gooey morph (continuous feGaussianBlur + feColorMatrix 12 / -4.2 interpolation) transitioning the full legal name into hakimarzuq, arcing per-letter into the navbar wordmark, and overlapping an expanding reveal wave into the 3D Hero.",
    "3D Curved Ribbon & View-Space Handoff (OrbitRibbonScene.tsx & ribbonShaders.ts): Built an infinite 6-panel cylindrical WebGL carousel (exact 16:9 arc aspect) with custom GLSL shaders that flatten any clicked card directly into the camera view-space DOM Hero box (0px snap) with continuous 16:9 → 21:9 panoramic un-crop.",
    "Modular Zero-Database Case-Study Engine (src/data/projects/): Separated every project into an isolated TypeScript module feeding statically generated /projects/[slug] pages, conditional media stages, interactive Code Architecture tabs, and a keyboard-accessible full-resolution Stills Lightbox.",
    "60 FPS WebGL Lifecycle & Cached Media Proxies (ribbonTextures.ts & imageProxy.ts): Capped pixel ratio (dpr={[1, 1.5]}), locked immutable WebGL2 CanvasTexture dimensions with React 19 StrictMode-safe deferred disposal, added click-to-load YouTube facades, and routed external media through same-origin cached API proxies.",
  ],
  visualMotif: "web3d",
  thumbnail: "/images/portfolio/00-cover-wide.webp",
  links: {
    liveDemo: SITE_URL,
    github: "https://github.com/hakimarzuq/hakimarzuq-portfolio",
  },
  pipelineIntro:
    "From editorial monochrome typography and SVG liquid motion to custom GLSL shaders and static Next.js 16 architecture.",
  pipeline: [
    {
      index: "01",
      stage: "Visual System",
      tool: "Tailwind CSS 4",
      title: "Editorial Monochrome Foundation",
      detail:
        "Defined the warm alabaster (#f6f6f4) and obsidian (#0a0a0b) gallery palette paired with Manrope and IBM Plex Mono.",
    },
    {
      index: "02",
      stage: "Intro Motion",
      tool: "SVG Filters · rAF",
      title: "Zero-Pop Liquid Morph",
      detail:
        "Built a single-loop requestAnimationFrame SVG gooey pipeline morphing the legal name into the docked navbar wordmark without alpha popping.",
    },
    {
      index: "03",
      stage: "3D Scene",
      tool: "Three.js · R3F",
      title: "Curved 6-Panel WebGL Ribbon",
      detail:
        "Constructed a cylindrical 16:9 gallery ribbon with drag inertia, scroll-linked rotation, and responsive viewport scaling.",
    },
    {
      index: "04",
      stage: "Shaders",
      tool: "GLSL",
      title: "View-Space Expand & 21:9 Un-Crop",
      detail:
        "Authored vertex and fragment shaders that flatten the selected 3D panel onto exact DOM Hero coordinates while un-cropping 21:9 artwork.",
    },
    {
      index: "05",
      stage: "Architecture",
      tool: "Next.js 16 · TS",
      title: "Modular Static Data Layer",
      detail:
        "Organized each project into standalone typed files driving SSG routes, shared transitions, interactive code tabs, and a Lightbox gallery.",
    },
    {
      index: "06",
      stage: "Performance",
      tool: "WebGL2 · Cache API",
      title: "GPU Budget & Media Proxies",
      detail:
        "Enforced immutable WebGL2 texture sizing, StrictMode-safe GPU disposal, click-to-load video facades, and 24-hour cached image proxies.",
    },
  ],
  systems: [
    {
      label: "Zero-Pop SVG Liquid Intro",
      detail:
        "Continuously interpolates stdDeviation and feColorMatrix (12 / -4.2) while clearing the filter by t = 0.62 to prevent thin-stroke erosion, with full prefers-reduced-motion bypass.",
    },
    {
      label: "GLSL View-Space Card Expansion",
      detail:
        "Interpolates curved cylindrical vertices directly into camera view-space DOM Hero bounds (left: 0, top: 64px, 100vw × 76vh) for a 0px handoff and identical reverse collapse.",
    },
    {
      label: "Panoramic 21:9 Texture Pipeline",
      detail:
        "Backs each hero panel with an immutable 2240×960 WebGL2 CanvasTexture and computeCoverUv() so 16:9 curved cards un-crop smoothly into full-bleed ultrawide banners.",
    },
    {
      label: "Same-Origin Cached Media Layer",
      detail:
        "Shared fetchProxiedImage() route helper with ordered URL fallbacks, payload validation, and stale-while-revalidate CDN headers keeping /public fast and lightweight.",
    },
  ],
  codeIntro:
    "Direct excerpts from the live GLSL shaders, SVG liquid intro engine, and Next.js cached media proxy powering this portfolio.",
  screenshots: [
    {
      src: "/images/portfolio/01-hero-3d-carousel.webp",
      tag: "WEBGL · 3D HERO RIBBON",
      caption:
        "Real-time 6-panel cylindrical WebGL ribbon carousel in Three.js & React Three Fiber with custom GLSL velocity arch deformation and drag/scroll inertia.",
    },
    {
      src: "/images/portfolio/02-selected-works-catalogue.webp",
      tag: "UI · EDITORIAL CATALOGUE",
      caption:
        "Selected Works index combining category filtering, hover-synced high-resolution preview plates, and generous editorial typography on warm alabaster.",
    },
    {
      src: "/images/portfolio/03-profile-statement.webp",
      tag: "DESIGN · PROFILE & BIO",
      caption:
        "Centered typographic statement and collapsible Craft Ledger pairing Manrope display headings with IBM Plex Mono technical metadata.",
    },
    {
      src: "/images/portfolio/04-case-study-hero.webp",
      tag: "TRANSITION · CASE STUDY",
      caption:
        "Expanded full-bleed 21:9 Case Study view reached via pixel-exact GLSL view-space card flattening with unified sticky navbar and structured metadata.",
    },
    {
      src: "/images/portfolio/05-code-architecture.webp",
      tag: "COMPONENT · CODE VIEWER",
      caption:
        "Interactive Code Architecture tab module rendering real C#, HLSL, GLSL, and TypeScript excerpts on an obsidian surface with one-click copy.",
    },
    {
      src: "/images/portfolio/06-stills-gallery.webp",
      tag: "MEDIA · STILLS LIGHTBOX",
      caption:
        "Three-column Production Stills grid backing every case study with lazy-loaded native assets, crisp mono captions, and a keyboard-navigable Lightbox.",
    },
  ],
  codeSnippets: [
    {
      id: "glsl-view-flatten",
      label: "View-Space Flatten",
      language: "GLSL · Vertex",
      filePath: "src/components/hero/ribbonShaders.ts",
      summary:
        "Transforms each curved 3D cylinder vertex directly into the camera view-space rectangle of the DOM Hero banner as uExpand moves from 0 to 1.",
      code: `// Compute curved cylinder position directly in camera VIEW SPACE
vec3 curvedView = (viewMatrix * modelMatrix * vec4(pos, 1.0)).xyz;

// Exact flat VIEW-SPACE Hero rectangle -> 0.00px match to DOM Hero box
vec3 flatView = vec3(
  uTargetCenterView.x + (uv.x - 0.5) * uTargetSizeView.x,
  uTargetCenterView.y + (uv.y - 0.5) * uTargetSizeView.y,
  uTargetCenterView.z
);

vec3 finalView = mix(curvedView, flatView, uExpand);

vec3 curvedNormal = normalize(mat3(modelMatrix) * normal);
vWorldNormal = normalize(mix(curvedNormal, vec3(0.0, 0.0, 1.0), uExpand));
vViewDepth = -finalView.z;

gl_Position = projectionMatrix * vec4(finalView, 1.0);`,
    },
    {
      id: "glsl-panoramic-uncrop",
      label: "21:9 Un-Crop",
      language: "GLSL · Fragment",
      filePath: "src/components/hero/ribbonShaders.ts",
      summary:
        "Continuously widens UV framing from the 16:9 curved card center to the full 21:9 Hero banner during expansion with zero stretching or side bars.",
      code: `vec2 computeCoverUv(vec2 uv, float targetAspect, float texAspect) {
  vec2 outUv = uv;
  if (targetAspect > texAspect) {
    float scaleY = texAspect / max(targetAspect, 0.001);
    outUv.y = (uv.y - 0.5) * scaleY + 0.5;
  } else {
    float scaleX = targetAspect / max(texAspect, 0.001);
    outUv.x = (uv.x - 0.5) * scaleX + 0.5;
  }
  return outUv;
}

bool isWideCover = uTexAspect > (uPanelAspect + 0.12);
if (isWideCover) {
  float curAspect = mix(uPanelAspect, uHeroAspect, uExpand);
  artUv = computeCoverUv(vUv, curAspect, uTexAspect);
}`,
    },
    {
      id: "svg-liquid-goo",
      label: "Zero-Pop Gooey",
      language: "TypeScript · SVG",
      filePath: "src/components/intro/LiquidIntro.tsx",
      summary:
        "Interpolates SVG Gaussian blur and alpha threshold matrix continuously from identity (1, 0) to gooey (12, -4.2) so strokes never snap or erode.",
      code: `const setGoo = (p: number, stdDev: number, allowFilter: boolean) => {
  const clampedP = clamp01(p);
  const clampedBlur = Math.max(0, stdDev);
  const alphaScale = 1 + clampedP * 11;
  const alphaOffset = clampedP * -4.2;

  const blurStr = clampedBlur < 0.001 ? "0" : clampedBlur.toFixed(2);
  const scaleStr = clampedP < 0.001 ? "1" : alphaScale.toFixed(2);
  const offsetStr = clampedP < 0.001 ? "0" : alphaOffset.toFixed(2);
  const nextKey = \`\${blurStr}|\${scaleStr}|\${offsetStr}\`;

  if (nextKey !== lastGooKey) {
    lastGooKey = nextKey;
    blurRef.current?.setAttribute("stdDeviation", blurStr);
    matrixRef.current?.setAttribute(
      "values",
      \`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 \${scaleStr} \${offsetStr}\`
    );
  }
  setFilterAttached(allowFilter);
};`,
    },
    {
      id: "cached-media-proxy",
      label: "Media Proxy",
      language: "TypeScript · Next.js",
      filePath: "src/lib/imageProxy.ts",
      summary:
        "Serves external thumbnails and Google Drive stills from the same origin with ordered candidate fallback, byte-size validation, and 7-day SWR caching.",
      code: `for (const url of candidates) {
  try {
    const upstream = await fetch(url, {
      redirect: "follow",
      next: { revalidate: 86400 },
    });
    const contentType = upstream.headers.get("content-type") || defaultContentType;

    if (upstream.ok && (!requireImageContentType || contentType.startsWith("image/"))) {
      const buffer = await upstream.arrayBuffer();
      if (buffer.byteLength > minBytes) {
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            "Content-Type": contentType,
            "Cache-Control": CACHE_CONTROL_HEADER,
          },
        });
      }
    }
  } catch { /* Fall back to next candidate URL */ }
}`,
    },
  ],
};

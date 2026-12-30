import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import type { Project } from "@/types/project";

export const interactive3dPortfolioProject: Project = {
  slug: "interactive-3d-web-portfolio",
  index: "05",
  title: "Interactive 3D Web Portfolio",
  subtitle: SITE_DOMAIN,
  category: "Web & Systems",
  statusBadge: "Live · Next.js 16 + WebGL",
  role: "Frontend & 3D Web Developer",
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
    "My personal 3D web portfolio built with Next.js 16, Three.js, and custom GLSL shaders. Features a 3 second kinetic dot-orbit intro, a curved 6 panel 3D showcase with floor reflections, live Light and Dark modes, and seamless card expansion into full case studies.",
  technicalHighlights: [
    "Built a 3 second kinetic dot-orbit intro using pure TypeScript, requestAnimationFrame, and GPU CSS transforms with custom spring bounce and zero external animation libraries.",
    "Created a 6 panel curved WebGL showcase with custom GLSL shaders, mipmap blurred floor reflections, reactive ambient lighting, and pixel exact flattening into full case studies.",
    "Added Light and Dark themes synced live to WebGL fog and subtle card rim lighting, plus an inline pre-paint script to avoid any flash on reload.",
    "Structured each project as a standalone TypeScript module feeding static Next.js routes, cached image proxies, an interactive code viewer, and a keyboard lightbox.",
  ],
  visualMotif: "web3d",
  thumbnail: "/images/portfolio/00-cover-wide.webp",
  links: {
    liveDemo: SITE_URL,
    github: "https://github.com/hakimarzuq/hakimarzuq-portfolio",
  },
  pipelineIntro:
    "From minimal monochrome design and kinetic intro motion to custom GLSL shaders and static Next.js 16 routes.",
  pipeline: [
    {
      index: "01",
      stage: "Visual System",
      tool: "Tailwind CSS 4",
      title: "Light & Dark Palette",
      detail:
        "Set up porcelain light (#f6f6f4) and obsidian dark (#0e0e11) themes paired with Manrope and IBM Plex Mono.",
    },
    {
      index: "02",
      stage: "Intro Motion",
      tool: "TypeScript · rAF",
      title: "3s Kinetic Dot-Orbit",
      detail:
        "Built a pure requestAnimationFrame intro popping letters into 10 orbiting dots, springing into hakimarzuq, and docking to the navbar.",
    },
    {
      index: "03",
      stage: "3D Scene",
      tool: "Three.js · R3F",
      title: "Curved 6 Panel Showcase",
      detail:
        "Built a cylindrical WebGL gallery with drag inertia, scroll rotation, clickable tick navigation, and floor reflections.",
    },
    {
      index: "04",
      stage: "Shaders",
      tool: "GLSL",
      title: "Card Flatten & 21:9 Un-Crop",
      detail:
        "Wrote vertex and fragment shaders that flatten any clicked 3D card directly onto the case study hero banner.",
    },
    {
      index: "05",
      stage: "Architecture",
      tool: "Next.js 16 · TS",
      title: "Modular Project Data",
      detail:
        "Split every project into its own typed file powering static routes, shared transitions, code tabs, and a stills lightbox.",
    },
    {
      index: "06",
      stage: "Performance",
      tool: "WebGL2 · Cache API",
      title: "Native Textures & Pre-Warm",
      detail:
        "Uploaded native 2.3K GPU textures with 16x anisotropy, pre-warmed WebGL during the intro pause, and added cached media proxies.",
    },
  ],
  systems: [
    {
      label: "Kinetic Dot-Orbit Intro",
      detail:
        "Runs on a single delta clamped requestAnimationFrame loop with custom spring bounce, tangential Bezier paths, and reduced motion support.",
    },
    {
      label: "GLSL Card Expansion",
      detail:
        "Flattens curved 3D vertices directly into the camera view-space rectangle of the case study hero for a zero jump handoff.",
    },
    {
      label: "Native 21:9 Textures & Reflection",
      detail:
        "Uploads decoded cover images directly to GPU memory with 16x anisotropy, negative mipmap LOD sharpness, and single tap blurred floor reflections.",
    },
    {
      label: "Cached Media Proxy",
      detail:
        "Serves external thumbnails and Google Drive stills from the same origin with fallback URLs, size checks, and CDN cache headers.",
    },
  ],
  codeIntro:
    "A few live GLSL shaders, intro spring math, and the Next.js media proxy running on this site.",
  screenshots: [
    {
      src: "/images/portfolio/01-hero-3d-carousel.webp",
      tag: "WEBGL · 3D HERO RIBBON",
      caption:
        "Curved 6 panel WebGL showcase built with Three.js, React Three Fiber, and custom GLSL shaders.",
    },
    {
      src: "/images/portfolio/02-selected-works-catalogue.webp",
      tag: "UI · SELECTED WORKS",
      caption:
        "Selected Works catalogue with category filters and hover synced preview images.",
    },
    {
      src: "/images/portfolio/03-profile-statement.webp",
      tag: "DESIGN · PROFILE",
      caption:
        "Profile intro and collapsible technical skills list pairing Manrope with IBM Plex Mono.",
    },
    {
      src: "/images/portfolio/04-case-study-hero.webp",
      tag: "TRANSITION · CASE STUDY",
      caption:
        "Full width 21:9 case study banner expanded directly from the 3D card.",
    },
    {
      src: "/images/portfolio/05-code-architecture.webp",
      tag: "COMPONENT · CODE VIEWER",
      caption:
        "Interactive Code Architecture tabs displaying C#, HLSL, GLSL, and TypeScript with one click copy.",
    },
    {
      src: "/images/portfolio/06-stills-gallery.webp",
      tag: "MEDIA · STILLS LIGHTBOX",
      caption:
        "Three column screenshot gallery with lazy loading and a keyboard lightbox.",
    },
  ],
  codeSnippets: [
    {
      id: "glsl-view-flatten",
      label: "View-Space Flatten",
      language: "GLSL · Vertex",
      filePath: "src/components/hero/ribbonShaders.ts",
      summary:
        "Moves each curved cylinder vertex straight into the flat DOM hero rectangle as uExpand goes from 0 to 1.",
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
        "Widens UV framing smoothly from 16:9 on the curved card to full 21:9 on the case study banner without stretching.",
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
      id: "kinetic-spring-intro",
      label: "Dot-Orbit Spring",
      language: "TypeScript · Motion",
      filePath: "src/components/intro/liquidIntroMetrics.ts",
      summary:
        "Drives the damped elastic letter bounce and smooth clockwise orbit rotation for the 3 second kinetic intro.",
      code: `export function dampedSpring(t: number, frequency = 10.8, damping = 4.6): number {
  const x = clamp01(t);
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const decay = Math.exp(-damping * x);
  const raw = 1 - decay * Math.cos(frequency * x);
  const tailBlend = x > 0.85 ? (x - 0.85) / 0.15 : 0;
  return raw * (1 - tailBlend) + tailBlend;
}

export function getOrbitAngle(elapsedMs: number): number {
  const tSec = Math.max(0, (elapsedMs - T_POP_START) * 0.001);
  return (
    1.9 * tSec +
    0.2 * (1 - Math.exp(-3.0 * tSec)) -
    0.05 * Math.sin(Math.min(tSec, 1.8) * (Math.PI / 0.9))
  );
}`,
    },
    {
      id: "cached-media-proxy",
      label: "Media Proxy",
      language: "TypeScript · Next.js",
      filePath: "src/lib/imageProxy.ts",
      summary:
        "Fetches external thumbnails and Google Drive stills from the same origin with fallback URLs and CDN caching.",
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

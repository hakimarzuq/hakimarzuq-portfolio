# hakimarzuq — Interactive 3D Portfolio

Personal interactive portfolio of **Adli Hakimarzuq Sabekti** (`hakimarzuq.my.id`) — Creative Developer specializing in 3D game development (**Unity**, **Unreal Engine 5**, **Blender**) and interactive 3D web experiences (**Next.js**, **Three.js**, **React Three Fiber**).

## Highlights

- **Zero-Pop SVG Liquid Intro:** Smooth solid-black morph transitioning legal name → `hakimarzuq` wordmark docked in the persistent 64px navbar, with `prefers-reduced-motion` support.
- **3D Curved Ribbon Hero:** Infinite 6-panel cylindrical WebGL showcase with custom GLSL shaders that flatten any clicked card directly onto the DOM Hero banner with continuous `16:9 → 21:9` panoramic un-crop.
- **Interactive 3D Asset Inspector:** On-demand Three.js `.glb` viewer (`SHADED` / `HYBRID` / `WIREFRAME`) showcasing real game characters and weapons from *AetherBlade* and *Poly & Olly*.
- **Editorial Case Studies:** Modular zero-database static routes (`/projects/[slug]`) featuring *How It Was Made* production breakdowns, interactive *Code Architecture* excerpts, click-to-load YouTube facades, and a keyboard-navigable *Stills Lightbox*.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, `cacheComponents`), React 19, TypeScript
- **3D & Motion:** Three.js, React Three Fiber, custom GLSL shaders, Framer Motion
- **Styling:** Tailwind CSS 4, Manrope & IBM Plex Mono (`next/font/google`)
- **Deployment:** Vercel (zero-database, immutable `/models` caching, cached same-origin media proxies)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Project Structure

```text
src/
├── app/                 # App Router pages, SSG /projects/[slug], cached media proxy APIs
├── components/
│   ├── hero/            # 3D Curved Ribbon WebGL scene, shaders & procedural fallbacks
│   ├── intro/           # SVG gooey liquid intro & DOM measurement helpers
│   └── projects/        # Exhibition catalogue, interactive 3D GLB viewer & case-study views
├── data/                # Zero-database typed registry (1 file per project)
├── hooks/               # Reusable client hooks
├── lib/                 # Shared motion curves, image proxy helper & site constants
└── types/               # Strict TypeScript domain contracts
```

## Links

- **Live:** [https://hakimarzuq.my.id](https://hakimarzuq.my.id)
- **GitHub:** [https://github.com/hakimarzuq](https://github.com/hakimarzuq)
- **LinkedIn:** [https://www.linkedin.com/in/adli-hakimarzuq-sabekti](https://www.linkedin.com/in/adli-hakimarzuq-sabekti)

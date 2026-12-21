# 3D Models Directory (`public/models/`)

Store only **Draco-compressed `.glb` files (`< 2 MB` per file)** with baked textures here.
To replace the procedural monochrome Hero centerpiece in `src/components/hero/HeroScene3D.tsx`, place your optimized model at `public/models/hero.glb` and load it via `useGLTF('/models/hero.glb')`.

Do NOT store `.mp4` videos or Unity WebGL builds inside `public/`.

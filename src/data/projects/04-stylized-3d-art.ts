import type { Project } from "@/types/project";

export const stylized3dArtProject: Project = {
  slug: "3d-characters-game-assets",
  index: "04",
  title: "3D Characters & Game Assets",
  subtitle: "Interactive 3D Model Viewer",
  category: "3D Art & Assets",
  statusBadge: "Interactive 3D · .GLB Viewer",
  role: "3D Modeler, Rigger & Technical Artist",
  timeline: "2025 to 2026",
  techStack: ["Blender 5.2", "glTF / .GLB", "Three.js", "Mixamo", "Unity 6"],
  summary:
    "A browser 3D viewer for the characters and weapons I made for AetherBlade and Poly & Olly. Drag to orbit 360°, zoom in, and switch between shaded, hybrid, and wireframe modes.",
  technicalHighlights: [
    "Built a live Three.js WebGL viewer that lazy loads .glb files with smooth orbit damping, zoom, turntable rotation, and shaded or wireframe toggling.",
    "Rigged Aeron (65 bone rig), Poly, and Olly (61 bone Mixamo rig with braided hair and skirt chains) in Blender 5.2 with clean topology and baked cloth physics.",
    "Packed Unity MetallicSmoothness textures into glTF Metallic/Roughness PBR maps alongside normal maps and glowing eye masks.",
    "Made modular low-poly papercraft props and puzzle mechanics kits ready for Unity 6 URP.",
  ],
  visualMotif: "diorama",
  thumbnail: "/images/3d-assets/00-cover-wide.webp",
  pipelineIntro:
    "From Blender 5.2 rigging and PBR texture packing to lightweight .glb models inside a Three.js viewer.",
  pipeline: [
    {
      index: "01",
      stage: "Assets",
      tool: "Blender 5.2",
      title: "Mesh Cleanup",
      detail:
        "Pulled final character and weapon meshes directly from AetherBlade and Poly & Olly with centered pivots.",
    },
    {
      index: "02",
      stage: "Rigging",
      tool: "Mixamo · FK Bake",
      title: "Skeleton & Cloth Rig",
      detail:
        "Kept clean humanoid skeletons plus secondary braid and skirt bone chains baked for Unity playback.",
    },
    {
      index: "03",
      stage: "Materials",
      tool: "PBR Packing",
      title: "glTF Texture Setup",
      detail:
        "Converted Unity MetallicSmoothness maps into glTF Metallic/Roughness channels while keeping matte shading intact.",
    },
    {
      index: "04",
      stage: "Export",
      tool: "Blender glTF 2.0",
      title: "Lightweight .GLB Files",
      detail:
        "Exported binary .glb meshes with embedded textures and stripped unused clips for fast web loading.",
    },
    {
      index: "05",
      stage: "Viewport",
      tool: "Three.js · WebGL",
      title: "360° Browser Viewer",
      detail:
        "Built a 3 point lit WebGL viewer with orbit damping, auto scaling, and live triangle and vertex counts.",
    },
    {
      index: "06",
      stage: "Topology",
      tool: "Live Wireframe",
      title: "Shaded & Wireframe Views",
      detail:
        "Added instant switching between PBR shaded, hybrid overlay, and clay wireframe views without reloading.",
    },
  ],
  galleryAssets: [
    {
      id: "aeron",
      title: "Aeron",
      categoryLabel: "Action Combat Character",
      sourceGame: "AetherBlade",
      modelUrl: "/models/aeron.glb",
      polycount: "5,903 faces",
      rigStatus: "65 Bone Mixamo Rig (Unity 6)",
      textureSpec: "PBR Albedo / Metallic & Roughness / Normal / Eye Mask",
      notes:
        "Hovering swordsman with glowing eyes and a floating halo ring, built for 30 FPS aerial combat and 360° torso spins.",
    },
    {
      id: "void-steel-katana",
      title: "Void Steel Katana",
      categoryLabel: "Hero Weapon Asset",
      sourceGame: "AetherBlade",
      modelUrl: "/models/void-steel-katana.glb",
      polycount: "1,324 faces",
      rigStatus: "Weapon & Tip Sockets (Static)",
      textureSpec: "PBR Albedo / Metallic & Roughness / Normal",
      notes:
        "1.0m low-poly katana with blade sockets driving live slash trails and ground scrape sparks in Unity URP.",
    },
    {
      id: "poly",
      title: "Poly",
      categoryLabel: "Co-op Protagonist (P1)",
      sourceGame: "Poly & Olly",
      modelUrl: "/models/poly.glb",
      polycount: "Stylized Low-Poly",
      rigStatus: "Mixamo Humanoid Rig",
      textureSpec: "Embedded Matte Papercraft Texture",
      notes:
        "Navy cat hoodie protagonist shaped for clear silhouette readability across 3 size states (0.33x, 1.0x, 1.5x).",
    },
    {
      id: "olly",
      title: "Olly",
      categoryLabel: "Co-op Protagonist (P2)",
      sourceGame: "Poly & Olly",
      modelUrl: "/models/olly.glb",
      polycount: "5,795 faces",
      rigStatus: "61 Bone Mixamo + Braid & Skirt Rig",
      textureSpec: "2048x2048 Cycles Baked Matte Atlas",
      notes:
        "Coral bear hoodie protagonist with sculpted braided pigtails and skirt cloth physics baked to FK keyframes.",
    },
  ],
  screenshots: [
    {
      src: "/images/poly-and-olly/01-duo-studio-showcase.webp",
      tag: "BLENDER 5.2 · POLY & OLLY",
      caption:
        "Poly and Olly side by side in Blender checking scale and matte papercraft shading.",
    },
    {
      src: "/images/poly-and-olly/04-olly-turnaround.webp",
      tag: "BLENDER 5.2 · TURNAROUND",
      caption:
        "Olly 360° turnaround sheet checking braid volume, scarf drape, and UV seams.",
    },
    {
      src: "/images/poly-and-olly/05-olly-cloth-bake.webp",
      tag: "BLENDER 5.2 · CLOTH BAKE",
      caption:
        "Cloth and hair simulation frames baked cleanly into Olly's 61 bone FK rig.",
    },
    {
      src: "/images/aetherblade/06-blender-hover-rig.jpg",
      tag: "BLENDER 5.2 · HOVER RIG",
      caption:
        "4x4 render sheet checking Aeron's hover idle, stances, and 8 way movement at 30 FPS.",
    },
    {
      src: "/images/aetherblade/07-blender-combat-sheet.jpg",
      tag: "BLENDER 5.2 · COMBAT ANIM",
      caption:
        "5x5 animation sheet reviewing Slash_01, Slash_02, Slash_03_Finisher, and JumpSlam.",
    },
    {
      src: "/images/poly-and-olly/12-blender-mechanics-kit.webp",
      tag: "BLENDER 5.2 · ASSET KIT",
      caption:
        "Modular desert mechanics kit built in Blender 5.2 for Chapter 3 of Poly & Olly.",
    },
  ],
  stillsHeading: "Blender QA & Asset Sheets",
};

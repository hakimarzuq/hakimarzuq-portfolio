import type { Project } from "@/types/project";

export const stylized3dArtProject: Project = {
  slug: "3d-characters-game-assets",
  index: "04",
  title: "3D Characters & Game Assets",
  subtitle: "Interactive WebGL Model Inspector & Topology Showcase",
  category: "3D Art & Assets",
  statusBadge: "Interactive 3D • .GLB Inspector",
  role: "3D Modeler, Rigger & Technical Artist",
  timeline: "2025 — 2026",
  techStack: ["Blender 5.2", "glTF / .GLB", "Three.js", "Mixamo", "Unity 6"],
  summary:
    "An interactive real-time 3D inspection gallery featuring production characters and weapon assets pulled directly from my game projects — AetherBlade and Poly & Olly. Drag to orbit 360°, zoom into silhouettes, and toggle live Shaded, Hybrid, and Wireframe views directly in the browser.",
  technicalHighlights: [
    "Live Three.js WebGL Inspector: Lazy-loads lightweight .glb exports directly in the browser with smooth orbit damping, zoom, turntable rotation, and real-time Shaded / Hybrid / Wireframe topology inspection.",
    "Production Character Rigging & Re-UV Pipeline (Blender 5.2): Prepared Aeron (65-bone rig), Poly, and Olly (61-bone Mixamo + braided hair & radial skirt rig) with clean deformation loops and baked cloth physics.",
    "PBR Material Packing for Real-Time Engines: Converted Unity MetallicSmoothness channels into glTF-compliant Metallic/Roughness PBR maps alongside normal maps and emissive eye masks.",
    "Modular Environment & Mechanics Assets: Authored low-poly papercraft prop and gameplay mechanics kits exported cleanly for Unity 6 URP.",
  ],
  visualMotif: "diorama",
  thumbnail: "/images/3d-assets/00-cover-wide.webp",
  pipelineIntro:
    "From Blender 5.2 asset prep and PBR channel packing to web-ready .glb exports inside an interactive Three.js viewer.",
  pipeline: [
    {
      index: "01",
      stage: "Assets",
      tool: "Blender 5.2",
      title: "Production Mesh Prep",
      detail:
        "Pulled final character and weapon FBX meshes directly from AetherBlade and Poly & Olly with recentered world pivots.",
    },
    {
      index: "02",
      stage: "Rigging",
      tool: "Mixamo · FK Bake",
      title: "Skeleton & Cloth Alignment",
      detail:
        "Maintained clean humanoid skeletons plus secondary braid and radial skirt chains baked cleanly for Unity playback.",
    },
    {
      index: "03",
      stage: "Materials",
      tool: "PBR Packing",
      title: "glTF Channel Conversion",
      detail:
        "Converted Unity MetallicSmoothness maps into glTF Metallic/Roughness textures while keeping matte papercraft shading intact.",
    },
    {
      index: "04",
      stage: "Export",
      tool: "Blender glTF 2.0",
      title: "Lightweight .GLB Packaging",
      detail:
        "Exported Y-up binary .glb meshes with embedded textures and stripped animation tracks for instant browser loading.",
    },
    {
      index: "05",
      stage: "Viewport",
      tool: "Three.js · WebGL",
      title: "Interactive 360° Inspector",
      detail:
        "Built an on-demand 3-point lit WebGL viewer with orbit damping, auto-normalized scale, and live triangle/vertex telemetry.",
    },
    {
      index: "06",
      stage: "Topology",
      tool: "Live Wireframe",
      title: "Shaded & Wireframe Modes",
      detail:
        "Enabled zero-reload switching between PBR Shaded, Hybrid overlay, and clay-backed Wireframe topology passes.",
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
      rigStatus: "65-Bone Mixamo Rig (Unity 6)",
      textureSpec: "PBR Albedo / Metallic-Roughness / Normal / Eye Mask",
      notes:
        "Hovering dark-fantasy swordsman with emissive white eyes and floating angel halo ring, prepared for 30 FPS aerial combat and 360° torso spins.",
    },
    {
      id: "void-steel-katana",
      title: "Void-Steel Katana",
      categoryLabel: "Hero Weapon Asset",
      sourceGame: "AetherBlade",
      modelUrl: "/models/void-steel-katana.glb",
      polycount: "1,324 faces",
      rigStatus: "Weapon & Tip Sockets (Static)",
      textureSpec: "PBR Albedo / Metallic-Roughness / Normal",
      notes:
        "Low-poly hero katana scaled to 1.0m reference length with socket markers powering real-time slash trails and ground-scrape sparks in Unity URP.",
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
        "Navy cat-eared hoodie protagonist designed for instant silhouette readability during 3-state size shifting (0.33× / 1.0× / 1.5×).",
    },
    {
      id: "olly",
      title: "Olly",
      categoryLabel: "Co-op Protagonist (P2)",
      sourceGame: "Poly & Olly",
      modelUrl: "/models/olly.glb",
      polycount: "5,795 faces",
      rigStatus: "61-Bone Mixamo + Braid & Skirt Rig",
      textureSpec: "2048×2048 Cycles-Baked Matte Atlas",
      notes:
        "Coral bear-eared hoodie protagonist with custom sculpted braided pigtails and skirt cloth physics baked cleanly to FK keyframes.",
    },
  ],
  screenshots: [
    {
      src: "/images/poly-and-olly/01-duo-studio-showcase.webp",
      tag: "BLENDER 5.2 · POLY & OLLY",
      caption:
        "Studio comparison of Poly_Final and Olly_Final verifying scale harmony, matte papercraft shading, and contrasting silhouettes.",
    },
    {
      src: "/images/poly-and-olly/04-olly-turnaround.webp",
      tag: "BLENDER 5.2 · TURNAROUND",
      caption:
        "Five-angle turnaround sheet inspecting Olly's braid volume, scarf drape, and UV seam alignment from every direction.",
    },
    {
      src: "/images/poly-and-olly/05-olly-cloth-bake.webp",
      tag: "BLENDER 5.2 · CLOTH BAKE",
      caption:
        "Eight-frame cloth and hair simulation sequence baked cleanly into Olly's 61-bone FK rig for deterministic Unity playback.",
    },
    {
      src: "/images/aetherblade/06-blender-hover-rig.jpg",
      tag: "BLENDER 5.2 · HOVER RIG",
      caption:
        "4×4 QA render sheet validating Aeron's centered hover idle, combat stances, and 8-way aerial locomotion clips at 30 FPS.",
    },
    {
      src: "/images/aetherblade/07-blender-combat-sheet.jpg",
      tag: "BLENDER 5.2 · COMBAT ANIM",
      caption:
        "5×5 Blender animation QA grid reviewing Slash_01, Slash_02, Slash_03_Finisher, and JumpSlam across multiple angles.",
    },
    {
      src: "/images/poly-and-olly/12-blender-mechanics-kit.webp",
      tag: "BLENDER 5.2 · ASSET KIT",
      caption:
        "Thirteen-piece modular desert mechanics kit authored in Blender 5.2 for Chapter 3 of Poly & Olly.",
    },
  ],
  stillsHeading: "Blender QA & Asset Sheets",
};

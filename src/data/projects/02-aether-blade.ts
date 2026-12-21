import type { Project } from "@/types/project";

export const aetherBladeProject: Project = {
  slug: "aether-blade",
  index: "02",
  title: "AetherBlade",
  subtitle: "Third-Person Action Combat & Technical Art Showcase",
  category: "Games",
  statusBadge: "Unity 6 URP • WebGL Vertical Slice",
  role: "Solo Developer — Gameplay, 3D Pipeline & Shaders",
  timeline: "2026",
  techStack: [
    "Unity 6",
    "C#",
    "Blender 5.2",
    "URP HLSL",
    "Input System",
    "NUnit",
    "WebGL",
  ],
  summary:
    "A vertical-slice third-person action combat prototype starring Aeron, a dark-fantasy swordsman hovering above a stone courtyard. Built with Unity 6 URP and Blender 5.2, featuring Always-Hover aerial locomotion, a 3-hit melee combo with auto-lock magnetism, custom HLSL slash VFX, 6-layer hitstop feel, and event-driven combat audio.",
  technicalHighlights: [
    "Always-Hover Locomotion & Animator: Engineered a deterministic LocomotionSolver driving a nested 1D→2D BlendTree (9 hover clips + SprintToBrake, 16–20 cm clearance) with zero vertical drift.",
    "3-Hit Combat, Auto-Lock & Hitstop: Built CombatComboSolver, soft auto-lock scoring (CombatTargetSelector) with anti-overshoot lunge clamp, and unscaled global hitstop (Time.timeScale = 0.035 for 75 / 92 / 135 ms).",
    "Blender 5.2 Animation & PBR Pipeline: Re-UV'd and textured Aeron (5,903 faces, 65-bone rig) and the Void-Steel katana (1,324 faces), authored/retargeted 30 FPS hover & combat clips with 360° hip spin tracking, and audited FBX scale via custom Unity Editor builders.",
    "Custom URP HLSL VFX & Event Audio: Wrote AeronSlashArc, AeronStylizedSmoke, and AeronShadowRibbon shaders (zero-GC MaterialPropertyBlock), a dynamic socket blade trail, layered Slice+Blaze SFX, and 2-layer courtyard ambience.",
  ],
  visualMotif: "combat",
  thumbnail: "/images/aetherblade/00-cover-wide.webp",
  youtubeId: "KeJyU6gYp24",
  links: {
    playableBuild: "https://hakimarzuq.itch.io/aether-blade",
    github: "https://github.com/hakimarzuq/aether-blade",
  },
  pipelineIntro:
    "From Blender 5.2 rigging and calligraphic VFX to Unity 6 URP combat solvers and WebGL build.",
  pipeline: [
    {
      index: "01",
      stage: "Assets",
      tool: "Blender 5.2",
      title: "PBR Character & Weapon Setup",
      detail:
        "Re-UV'd and textured Aeron (65-bone rig) and the Void-Steel katana with weapon and tip sockets.",
    },
    {
      index: "02",
      stage: "Animation",
      tool: "Blender 5.2",
      title: "Hover & Combat Animations",
      detail:
        "Authored 30 FPS low-hover locomotion and 3-hit slash loops with full 360° hip tracking.",
    },
    {
      index: "03",
      stage: "VFX",
      tool: "Blender EEVEE",
      title: "Calligraphic Slash VFX",
      detail:
        "Created 1024×1024 dry-brush masks and exported clean static arc meshes into Unity.",
    },
    {
      index: "04",
      stage: "Architecture",
      tool: "C# · NUnit",
      title: "Decoupled Combat Solvers",
      detail:
        "Separated LocomotionSolver, CombatComboSolver, and CombatTargetSelector with EditMode unit tests.",
    },
    {
      index: "05",
      stage: "Rendering",
      tool: "Unity 6 URP",
      title: "HLSL Shaders & Hit Feel",
      detail:
        "Paired custom slash shaders and blade trails with micro-hitstop, hit-flash, and camera kick.",
    },
    {
      index: "06",
      stage: "Release",
      tool: "Audio & WebGL",
      title: "Layered SFX, UI & Build",
      detail:
        "Added event-driven combat SFX, wind ambience, gothic menus, and WebGL Forward build tooling.",
    },
  ],
  systems: [
    {
      label: "Always-Hover Locomotion",
      detail:
        "Deterministic LocomotionSolver with 8-way WASD hover glide, Shift aerial sprint, banking lean, and SprintToBrake transitions.",
    },
    {
      label: "3-Hit Combo & Auto-Lock",
      detail:
        "Input-buffered melee combo driven by ScriptableObject moves (AttackMoveSO), move-cancel windows, and anti-overshoot lunge clamping.",
    },
    {
      label: "6-Layer Heavy Hit Feel",
      detail:
        "Global micro-hitstop (0.035x), phase speed-ramping (1.55–1.68x), camera kick/trauma/FOV punch, dummy knockback, emissive flash, and unscaled SFX.",
    },
    {
      label: "Event-Driven Audio & UI",
      detail:
        "Zero-Update Slice+Blaze combat SFX, dynamic metallic sword-scrape loop, 2-layer wind ambience, and WebGL-safe Pause/Options/Exit menus.",
    },
  ],
  screenshots: [
    {
      src: "/images/aetherblade/01-main-menu.webp",
      tag: "UNITY 6 · MAIN MENU",
      caption:
        "Gothic live 3D Main Menu with volumetric vertical light shafts, flanking filigree flourishes, and WebGL-safe exit flow.",
    },
    {
      src: "/images/aetherblade/02-hover-sword-drag.webp",
      tag: "UNITY 6 · LOCOMOTION",
      caption:
        "Always-Hover stance with glowing eyes, halo, dark aura, and real-time sword ground-scrape sparks along the courtyard grid.",
    },
    {
      src: "/images/aetherblade/03-combat-slash-impact.webp",
      tag: "UNITY 6 · COMBAT VFX",
      caption:
        "Void-Crimson calligraphic slash arcs intersecting the training dummy during its blinding white HDR impact flash.",
    },
    {
      src: "/images/aetherblade/04-combat-wide-sweep.webp",
      tag: "UNITY 6 · HLSL SHADER",
      caption:
        "Wide sweeping crimson-white razor arc driven by custom URP HLSL UV sweep erosion and trailing ink smoke.",
    },
    {
      src: "/images/aetherblade/05-combat-finisher.webp",
      tag: "UNITY 6 · FINISHER",
      caption:
        "Combo finisher cleave combining dual Void-Crimson arcs, impact glow, and hitstop-resilient bass SFX.",
    },
    {
      src: "/images/aetherblade/06-blender-hover-rig.jpg",
      tag: "BLENDER 5.2 · HOVER RIG",
      caption:
        "4×4 QA grid validating centered zero-tilt hover idle, combat stances, and 8-way aerial Walk/Run clips at 30 FPS.",
    },
    {
      src: "/images/aetherblade/07-blender-combat-sheet.jpg",
      tag: "BLENDER 5.2 · COMBAT ANIM",
      caption:
        "5×5 Blender animation sheet covering Slash_01, Slash_02, Slash_03_Finisher, and JumpSlam across Front, Side, and 3/4 views.",
    },
    {
      src: "/images/aetherblade/08-blender-360-spin.jpg",
      tag: "BLENDER 5.2 · 360° SPIN",
      caption:
        "4×6 Blender QA sequence verifying unclamped 360° hip/leg spin tracking with ±14° inertia lag during aerial slashes.",
    },
    {
      src: "/images/aetherblade/09-blender-vfx-lookdev.webp",
      tag: "BLENDER 5.2 · VFX LOOKDEV",
      caption:
        "4-panel Blender EEVEE lookdev sheet for the Void-Crimson slash VFX before clean mesh export (spikes/debris stripped in final Unity prefabs).",
    },
  ],
};

import type { Project } from "@/types/project";

export const aetherBladeProject: Project = {
  slug: "aether-blade",
  index: "02",
  title: "AetherBlade",
  subtitle: "3D Action Combat Prototype",
  category: "Games",
  statusBadge: "Unity 6 URP · WebGL",
  role: "Solo Developer (Gameplay, 3D & Shaders)",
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
    "A third person action combat prototype starring Aeron, a hovering swordsman in a stone courtyard. Made in Unity 6 URP and Blender 5.2 with hover movement, a 3 hit combo with soft auto lock, custom HLSL slash VFX, heavy hitstop feel, and layered combat audio.",
  technicalHighlights: [
    "Built hover movement with a 1D to 2D BlendTree (9 hover clips plus SprintToBrake) keeping Aeron floating 16 to 20 cm above the ground with zero drift.",
    "Made a 3 hit melee combo with input buffering, soft target magnetism, lunge distance clamping, and timed hitstop (75, 92, and 135 ms).",
    "Re-UV'd and textured Aeron (5,903 faces, 65 bone rig) and the Void Steel katana (1,324 faces) in Blender 5.2, plus animated 30 FPS hover and slash clips with 360° hip tracking.",
    "Wrote custom URP HLSL slash, smoke, and shadow ribbon shaders alongside a live blade trail and layered sword SFX.",
  ],
  visualMotif: "combat",
  thumbnail: "/images/aetherblade/00-cover-wide.webp",
  youtubeId: "KeJyU6gYp24",
  links: {
    playableBuild: "https://hakimarzuq.itch.io/aether-blade",
    github: "https://github.com/hakimarzuq/aether-blade",
  },
  pipelineIntro:
    "From Blender 5.2 rigging and slash VFX to Unity 6 combat scripts and a playable WebGL build.",
  pipeline: [
    {
      index: "01",
      stage: "Assets",
      tool: "Blender 5.2",
      title: "Character & Katana Prep",
      detail:
        "Re-UV'd and textured Aeron (65 bone rig) and the Void Steel katana with blade and tip sockets.",
    },
    {
      index: "02",
      stage: "Animation",
      tool: "Blender 5.2",
      title: "Hover & Slash Clips",
      detail:
        "Animated 30 FPS hover movement and 3 hit slash combos with full 360° hip spin tracking.",
    },
    {
      index: "03",
      stage: "VFX",
      tool: "Blender EEVEE",
      title: "Calligraphic Slash Arcs",
      detail:
        "Painted 1024x1024 dry brush masks and exported clean arc meshes for Unity.",
    },
    {
      index: "04",
      stage: "Code",
      tool: "C# · NUnit",
      title: "Combat & Movement Solvers",
      detail:
        "Split movement, combo timing, and target selection into separate C# solvers covered by EditMode tests.",
    },
    {
      index: "05",
      stage: "Rendering",
      tool: "Unity 6 URP",
      title: "HLSL Shaders & Hit Feel",
      detail:
        "Combined custom slash shaders and blade trails with hitstop, hit flash, and camera kick.",
    },
    {
      index: "06",
      stage: "Release",
      tool: "Audio & WebGL",
      title: "SFX, Menus & WebGL Build",
      detail:
        "Added layered combat SFX, wind ambience, gothic UI menus, and WebGL build setup for itch.io.",
    },
  ],
  systems: [
    {
      label: "Hover Movement",
      detail:
        "8 way WASD hover glide, Shift sprint, directional lean, and smooth SprintToBrake transitions.",
    },
    {
      label: "3 Hit Combo & Auto Lock",
      detail:
        "Input buffered melee combo using ScriptableObject moves, cancel windows, and clamped lunges so attacks never overshoot.",
    },
    {
      label: "Heavy Hit Feel",
      detail:
        "Combines micro hitstop, animation speed ramps, camera kick and FOV punch, knockback, bright hit flash, and unscaled SFX.",
    },
    {
      label: "Combat Audio & UI",
      detail:
        "Layered slice and blaze SFX, dynamic sword ground scrape sound, courtyard wind ambience, and WebGL friendly pause menus.",
    },
  ],
  screenshots: [
    {
      src: "/images/aetherblade/01-main-menu.webp",
      tag: "UNITY 6 · MAIN MENU",
      caption:
        "Live 3D gothic main menu with vertical light shafts and WebGL safe menu flow.",
    },
    {
      src: "/images/aetherblade/02-hover-sword-drag.webp",
      tag: "UNITY 6 · LOCOMOTION",
      caption:
        "Hover stance with glowing eyes, halo ring, and live sword scrape sparks on the courtyard floor.",
    },
    {
      src: "/images/aetherblade/03-combat-slash-impact.webp",
      tag: "UNITY 6 · COMBAT VFX",
      caption:
        "Crimson calligraphic slash arcs hitting the training dummy during its white HDR impact flash.",
    },
    {
      src: "/images/aetherblade/04-combat-wide-sweep.webp",
      tag: "UNITY 6 · HLSL SHADER",
      caption:
        "Wide sweeping slash arc powered by a custom URP HLSL erosion shader and ink smoke.",
    },
    {
      src: "/images/aetherblade/05-combat-finisher.webp",
      tag: "UNITY 6 · FINISHER",
      caption:
        "Combo finisher cleave with dual crimson arcs and heavy bass impact audio.",
    },
    {
      src: "/images/aetherblade/06-blender-hover-rig.jpg",
      tag: "BLENDER 5.2 · HOVER RIG",
      caption:
        "4x4 Blender check sheet for Aeron's hover idle, stances, and 8 way movement at 30 FPS.",
    },
    {
      src: "/images/aetherblade/07-blender-combat-sheet.jpg",
      tag: "BLENDER 5.2 · COMBAT ANIM",
      caption:
        "5x5 Blender animation sheet covering Slash_01, Slash_02, Slash_03_Finisher, and JumpSlam.",
    },
    {
      src: "/images/aetherblade/08-blender-360-spin.jpg",
      tag: "BLENDER 5.2 · 360° SPIN",
      caption:
        "Blender sequence checking 360° hip and leg spin tracking during aerial slashes.",
    },
    {
      src: "/images/aetherblade/09-blender-vfx-lookdev.webp",
      tag: "BLENDER 5.2 · VFX LOOKDEV",
      caption:
        "Blender EEVEE lookdev sheet for the crimson slash VFX before exporting clean meshes to Unity.",
    },
  ],
};

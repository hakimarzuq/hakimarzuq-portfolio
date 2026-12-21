import type { Project } from "@/types/project";

export const niskalaProject: Project = {
  slug: "niskala-the-chosen-bloodline",
  index: "03",
  title: "Niskala: The Chosen Bloodline",
  subtitle: "Third-Person Horror-Survival & Ramayana Action-Adventure",
  category: "Games",
  statusBadge: "KMIPN VIII 2026 • Team Triad",
  role: "Game Director, Story Writer, Gameplay & Character Developer (Team Triad)",
  timeline: "2026",
  techStack: [
    "Unreal Engine 5",
    "MetaHuman",
    "Faceform Wrap",
    "MetaTailor",
    "UE5 Sequencer",
    "Story Writing",
    "Level Layout",
  ],
  summary:
    "A four-chapter third-person horror-survival and action-adventure game inspired by the Ramayana legend. Players follow Sinta Maheswari across a collapsing dream realm imprisoning Prabu Dasamuka Rahwana — combining stealth, pistol & shotgun combat, directed cultural puzzles, and real-time in-engine cinematics.",
  technicalHighlights: [
    "Game Direction & Story Writing: Served as Game Director for Team Triad — writing the core Ramayana-inspired narrative (Sinta Maheswari vs Prabu Dasamuka Rahwana), chapter pacing, and creative direction for environmental puzzles implemented by teammates.",
    "MetaHuman, Faceform Wrap & MetaTailor Pipeline: Wrapped custom character mesh topology to the MetaHuman standard using Faceform Wrap, fitted character clothing with MetaTailor for clean alignment inside Unreal Engine 5, and assembled the protagonist Blueprint (BP_SintaMaheswari2) with Animation Blueprints and modular weapon, interaction, and inventory components.",
    "Core Gameplay Mechanics: Engineered third-person traversal, crouch-stealth, pistol & shotgun aiming/reloading combat loops, and slot-based 3D inventory inspection.",
    "Level Layout & Spatial Pacing: Designed and blocked out multi-chapter level layouts and spatial progression flow across village roads, concentric cavern mazes, and temple routes, while teammates handled detailed environment set-dressing.",
    "In-Game Cinematics (UE5 Sequencer) & Demo Video: Directed and assembled real-time in-engine cutscenes in Unreal Engine Sequencer (Chapter1_001 through chapter4_002) and produced the official Stage 2 gameplay demonstration video for KMIPN VIII 2026.",
  ],
  visualMotif: "horror",
  thumbnail: "/images/niskala/00-cover-wide.webp",
  youtubeId: "A9Tu56exd5w",
  // Intentionally omits `github` — no public GitHub repo for Niskala (PRD Guardrail #6).
  links: {
    playableBuild:
      "https://drive.google.com/file/d/1mZPTcRKwpYGhdmBCGVrOe1R_qBOYNPxv/view?usp=sharing",
  },
  pipelineIntro:
    "From story direction and MetaHuman wrapping to real-time UE5 Sequencer cutscenes.",
  pipeline: [
    {
      index: "01",
      stage: "Direction",
      tool: "Story Writing",
      title: "Narrative & Pacing",
      detail:
        "Wrote the 4-chapter Ramayana plot and directed puzzle concepts for the team.",
    },
    {
      index: "02",
      stage: "Topology",
      tool: "Faceform Wrap",
      title: "MetaHuman Mesh Wrapping",
      detail:
        "Wrapped custom character face geometry onto MetaHuman topology.",
    },
    {
      index: "03",
      stage: "Character",
      tool: "UE5 · MetaHuman",
      title: "Protagonist Rig Setup",
      detail:
        "Assembled BP_SintaMaheswari2 with weapons, interact, and inventory Blueprints.",
    },
    {
      index: "04",
      stage: "Outfit",
      tool: "MetaTailor",
      title: "Garment Fitting",
      detail:
        "Fitted character clothing to the MetaHuman body rig for Unreal Engine 5.",
    },
    {
      index: "05",
      stage: "Gameplay",
      tool: "UE5 Blueprints",
      title: "Mechanics & Layout",
      detail:
        "Built stealth, pistol/shotgun combat, and level flow. Teammates handled detailing and puzzles.",
    },
    {
      index: "06",
      stage: "Cinematics",
      tool: "UE5 Sequencer",
      title: "Cutscenes & Demo Build",
      detail:
        "Directed in-game cutscenes, packaged the playable build, and edited the KMIPN VIII demo.",
    },
  ],
  systems: [
    {
      label: "Traversal & Stealth",
      detail:
        "Third-person mouse camera, WASD movement, crouch-stealth (C/Ctrl) to evade early creatures, sprint & timed jump across collapsing hazards.",
    },
    {
      label: "Pistol & Shotgun Combat",
      detail:
        "Over-the-shoulder aiming, firing, and reload mechanics built around the playable pistol and shotgun arsenal for hostile encounters and mini-boss Rudraksha.",
    },
    {
      label: "Inventory & 3D Inspection",
      detail:
        "Slot-based inventory (Tab) with drag-and-drop sorting and context actions to Inspect items in 3D, Equip/Unequip, Combine items, or Discard.",
    },
    {
      label: "Story, Cutscenes & Save/Load",
      detail:
        "In-world Outpost Save & Load checkpoints, collectible Ramayana diaries, directed cultural puzzles, and real-time UE5 Sequencer cutscenes.",
    },
  ],
  chapters: [
    {
      index: "01",
      title: "Awakening & Wayang Shadow Trial",
      detail:
        "Sinta awakens inside an empty house, discovers the first Ramayana diary, evades the first creature via stealth, acquires the pistol and shotgun through the Outpost and forest, activates symbol cubes, defeats mini-boss Rudraksha, and solves the Wayang Shadow Puzzle.",
    },
    {
      index: "02",
      title: "The Subterranean Ruined Maze",
      detail:
        "Descends into ancient cavern ruins to navigate a circular statue-ringed labyrinth while surviving hostile encounters, solving the central statue-rotation puzzle to power the lift upward.",
    },
    {
      index: "03",
      title: "Ancient Candi Ruins & Aksara Jawa",
      detail:
        "Traverses deserted temple ruins across a collapsing bridge requiring sprint-and-jump timing, survives the Enemy Chamber, uncovers the final diary cinematic, and decodes the Javanese Script (Aksara Jawa) gate puzzle.",
    },
    {
      index: "04",
      title: "Boss Encounter & Cinematic Sealing of Rahwana",
      detail:
        "Climactic confrontation against Prabu Dasamuka Rahwana where conventional firearms prove ineffective, leading into the real-time UE5 Sequencer story climax featuring Rama's sacred Panah Gunawijaya and the final sealing ritual.",
    },
  ],
  screenshots: [
    {
      src: "/api/drive-img/1BT3mOC4qOMNZJf8N30E_bf4Efg-9tDaz",
      tag: "METAHUMAN · CHARACTER",
      caption:
        "BP_SintaMaheswari2 — MetaHuman protagonist Blueprint with modular Weapon, Interact, Inventory, and Animation Blueprint components.",
    },
    {
      src: "/api/drive-img/1j61NBvB8jWBzAWWt3jL0ZUtYTLZt4JQL",
      tag: "UE5 SEQUENCER · OPENING",
      caption:
        "Chapter1_001 In-Game Cutscene — multi-camera UE5 Sequencer timeline (Cam1–Cam4) and audio cues staging Sinta's awakening.",
    },
    {
      src: "/api/drive-img/1ocJhGG3r3d1SwRfGhPN0eJh7BRbvU_Xb",
      tag: "CHAPTER I · LEVEL LAYOUT",
      caption:
        "Misty Forest Outpost (Level1) — trail layout leading toward the perimeter watchtower and Outpost checkpoint shrouded in volumetric fog.",
    },
    {
      src: "/api/drive-img/1JEVxpDgio0gkiwMr5PuB373PNHYZ-3_6",
      tag: "CHAPTER I · DIRECTED PUZZLE",
      caption:
        "Wayang Shadow Puzzle (Level1) — spotlight pedestals casting crisp shadow-puppet silhouettes onto the ancient stone chamber wall.",
    },
    {
      src: "/api/drive-img/1uMnykAtjDaimtGZCt85kT11zMZwcZwqP",
      tag: "CHAPTER II · MAZE LAYOUT",
      caption:
        "Overhead Maze Layout (Level2) — elevated view of the circular concentric stone labyrinth layout with central guardian statues.",
    },
    {
      src: "/api/drive-img/1Sfl9xci4z9juOdv4oWgutEk2W2OgugMv",
      tag: "CHAPTER II · CAVERN RUINS",
      caption:
        "Subterranean Ruined Maze (Level2) — ground-level spatial framing inside the misty cavern beneath a circular ceiling oculus.",
    },
    {
      src: "/api/drive-img/1KXHqMY7fCYEBYmxJQEaUFqsT-CewjIkY",
      tag: "CHAPTER III · CANDI COURTYARD",
      caption:
        "Ancient Candi Courtyard (Level3) — stepped Javanese archway framed by vine-draped stone pillars and atmospheric blue haze.",
    },
    {
      src: "/api/drive-img/1riif8PJXTO0ufKhB1MF0FsOGir9Mx-tE",
      tag: "CHAPTER III · AKSARA JAWA",
      caption:
        "Aksara Jawa Wall Puzzle (Level3) — 5×4 recessed sandstone switch matrix inspired by Javanese script.",
    },
    {
      src: "/api/drive-img/16gmiGQ3gQrwwxPxClm7c9IA2gUwnLsrY",
      tag: "CHARACTER · BOSS RIG",
      caption:
        "SK_DemonLord2_C (42,108 tris) — horned dark-armored antagonist skeletal mesh and bone hierarchy inside Unreal Engine 5.",
    },
    {
      src: "/api/drive-img/15QHHjVr_i74J4yHVXBMMjKnD9y0GT3Sz",
      tag: "CHAPTER IV · SEQUENCER ARENA",
      caption:
        "Boss Arena Staging (Level4 · chapter4_002) — real-time Sequencer framing of the climactic standoff against Rahwana.",
    },
    {
      src: "/api/drive-img/1OsAFuayRxHeXdA7wPQx2SZuHV-OpKIDs",
      tag: "CHAPTER IV · CINEMATIC CLIMAX",
      caption:
        "Panah Gunawijaya Story Sequence (chapter4_002) — in-engine Sequencer climax showcasing the sacred bow and crimson energy VFX.",
    },
    {
      src: "/api/drive-img/1vOMUrpeXkjwTZ3mFF5mJ7r36RKQWRmsW",
      tag: "ENVIRONMENT · VILLAGE LAYOUT",
      caption:
        "Misty Village Road (Level5) — road layout, roadside houses, utility poles, and pine treeline establishing horror-mystery atmosphere.",
    },
  ],
  credits: {
    teamName: "Team Triad",
    members: [
      "Adli Hakimarzuq Sabekti",
      "Raihan Ata Putra",
      "Alif Hakim Ghifari Pramudianto",
    ],
    advisor: "Muttabik Fathul Latief",
    context: "KMIPN VIII 2026 · Politeknik Negeri Semarang",
  },
};

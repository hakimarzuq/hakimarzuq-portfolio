import type { Project } from "@/types/project";

export const niskalaProject: Project = {
  slug: "niskala-the-chosen-bloodline",
  index: "03",
  title: "Niskala: The Chosen Bloodline",
  subtitle: "Third Person Horror Adventure",
  category: "Games",
  statusBadge: "KMIPN VIII 2026 · Team Triad",
  role: "Game Director, Story Writer, Gameplay & Character Developer",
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
    "A four chapter third person horror adventure inspired by the Ramayana legend. Players follow Sinta Maheswari through a collapsing dream realm holding Prabu Dasamuka Rahwana, mixing stealth, pistol and shotgun combat, cultural puzzles, and real-time cutscenes.",
  technicalHighlights: [
    "Directed the game for Team Triad, writing the four chapter Ramayana story and guiding the puzzle designs built by teammates.",
    "Wrapped custom face geometry to MetaHuman topology in Faceform Wrap, fitted outfits in MetaTailor, and wired the protagonist Blueprint (BP_SintaMaheswari2) with weapons, interaction, and inventory.",
    "Built third person movement, crouch stealth, pistol and shotgun aiming and reloading, and a slot based 3D inventory inspector.",
    "Blocked out the level layouts across forest roads, cavern mazes, and temple ruins, while teammates handled detailed set dressing and puzzle scripts.",
    "Directed and assembled in-game cutscenes in UE5 Sequencer (Chapter1_001 to chapter4_002) and edited the KMIPN VIII demo video.",
  ],
  visualMotif: "horror",
  thumbnail: "/images/niskala/00-cover-wide.webp",
  youtubeId: "A9Tu56exd5w",
  links: {
    playableBuild:
      "https://drive.google.com/file/d/1mZPTcRKwpYGhdmBCGVrOe1R_qBOYNPxv/view?usp=sharing",
  },
  pipelineIntro:
    "From story direction and MetaHuman character wrapping to real-time UE5 Sequencer cutscenes.",
  pipeline: [
    {
      index: "01",
      stage: "Direction",
      tool: "Story Writing",
      title: "Story & Pacing",
      detail:
        "Wrote the four chapter Ramayana plot and directed puzzle ideas for the team.",
    },
    {
      index: "02",
      stage: "Topology",
      tool: "Faceform Wrap",
      title: "MetaHuman Face Wrap",
      detail:
        "Wrapped custom character face geometry onto standard MetaHuman topology.",
    },
    {
      index: "03",
      stage: "Character",
      tool: "UE5 · MetaHuman",
      title: "Protagonist Blueprint",
      detail:
        "Set up BP_SintaMaheswari2 with weapons, interaction, animation, and inventory components.",
    },
    {
      index: "04",
      stage: "Outfit",
      tool: "MetaTailor",
      title: "Outfit Fitting",
      detail:
        "Fitted character clothing directly to the MetaHuman body rig for Unreal Engine 5.",
    },
    {
      index: "05",
      stage: "Gameplay",
      tool: "UE5 Blueprints",
      title: "Mechanics & Layout",
      detail:
        "Built stealth, pistol and shotgun combat, and level blocking. Teammates handled detailing and puzzles.",
    },
    {
      index: "06",
      stage: "Cinematics",
      tool: "UE5 Sequencer",
      title: "Cutscenes & Demo Build",
      detail:
        "Directed in-game cutscenes, packaged the playable build, and edited the competition demo video.",
    },
  ],
  systems: [
    {
      label: "Movement & Stealth",
      detail:
        "Third person mouse camera, WASD movement, crouch stealth to sneak past creatures, and sprint jumps across collapsing bridges.",
    },
    {
      label: "Pistol & Shotgun Combat",
      detail:
        "Over the shoulder aiming, shooting, and reloading built for hostile encounters and mini boss Rudraksha.",
    },
    {
      label: "Inventory & 3D Inspect",
      detail:
        "Slot based inventory with drag sorting plus options to inspect items in 3D, equip, combine, or discard.",
    },
    {
      label: "Cutscenes & Save Points",
      detail:
        "Outpost save and load checkpoints, collectible diaries, cultural puzzles, and real-time UE5 Sequencer cutscenes.",
    },
  ],
  chapters: [
    {
      index: "01",
      title: "Awakening & Wayang Shadow Trial",
      detail:
        "Sinta wakes up in an empty house, sneaks past her first creature, finds the pistol and shotgun in the forest outpost, defeats Rudraksha, and solves the Wayang Shadow Puzzle.",
    },
    {
      index: "02",
      title: "The Subterranean Ruined Maze",
      detail:
        "Explore underground cavern ruins, survive enemy encounters in a circular stone maze, and solve the central statue puzzle to power the lift.",
    },
    {
      index: "03",
      title: "Ancient Candi Ruins & Aksara Jawa",
      detail:
        "Cross a collapsing bridge into temple ruins, fight through the enemy chamber, find the final diary, and unlock the Javanese script gate.",
    },
    {
      index: "04",
      title: "Sealing of Rahwana",
      detail:
        "Face Prabu Dasamuka Rahwana where normal guns are not enough, leading into the UE5 Sequencer climax with Rama's sacred Panah Gunawijaya.",
    },
  ],
  screenshots: [
    {
      src: "/api/drive-img/1BT3mOC4qOMNZJf8N30E_bf4Efg-9tDaz",
      tag: "METAHUMAN · CHARACTER",
      caption:
        "BP_SintaMaheswari2 MetaHuman Blueprint with weapon, interact, and inventory components.",
    },
    {
      src: "/api/drive-img/1j61NBvB8jWBzAWWt3jL0ZUtYTLZt4JQL",
      tag: "UE5 SEQUENCER · OPENING",
      caption:
        "Opening cutscene timeline in UE5 Sequencer with four camera angles and audio cues.",
    },
    {
      src: "/api/drive-img/1ocJhGG3r3d1SwRfGhPN0eJh7BRbvU_Xb",
      tag: "CHAPTER I · LEVEL LAYOUT",
      caption:
        "Misty forest path leading to the watchtower and Outpost save point.",
    },
    {
      src: "/api/drive-img/1JEVxpDgio0gkiwMr5PuB373PNHYZ-3_6",
      tag: "CHAPTER I · PUZZLE",
      caption:
        "Wayang Shadow Puzzle casting shadow silhouettes onto the stone wall.",
    },
    {
      src: "/api/drive-img/1uMnykAtjDaimtGZCt85kT11zMZwcZwqP",
      tag: "CHAPTER II · MAZE LAYOUT",
      caption:
        "Top view of the circular stone labyrinth layout and central statues.",
    },
    {
      src: "/api/drive-img/1Sfl9xci4z9juOdv4oWgutEk2W2OgugMv",
      tag: "CHAPTER II · CAVERN RUINS",
      caption:
        "Inside the misty underground cavern below the circular ceiling opening.",
    },
    {
      src: "/api/drive-img/1KXHqMY7fCYEBYmxJQEaUFqsT-CewjIkY",
      tag: "CHAPTER III · CANDI COURTYARD",
      caption:
        "Stepped Javanese temple courtyard framed by stone pillars and blue fog.",
    },
    {
      src: "/api/drive-img/1riif8PJXTO0ufKhB1MF0FsOGir9Mx-tE",
      tag: "CHAPTER III · AKSARA JAWA",
      caption:
        "5x4 sandstone wall switch puzzle inspired by Javanese script.",
    },
    {
      src: "/api/drive-img/16gmiGQ3gQrwwxPxClm7c9IA2gUwnLsrY",
      tag: "CHARACTER · BOSS RIG",
      caption:
        "SK_DemonLord2_C (42,108 tris) boss mesh and bone hierarchy in Unreal Engine 5.",
    },
    {
      src: "/api/drive-img/15QHHjVr_i74J4yHVXBMMjKnD9y0GT3Sz",
      tag: "CHAPTER IV · SEQUENCER ARENA",
      caption:
        "Real-time Sequencer framing for the final standoff against Rahwana.",
    },
    {
      src: "/api/drive-img/1OsAFuayRxHeXdA7wPQx2SZuHV-OpKIDs",
      tag: "CHAPTER IV · CLIMAX",
      caption:
        "Panah Gunawijaya climax sequence with glowing crimson energy effects.",
    },
    {
      src: "/api/drive-img/1vOMUrpeXkjwTZ3mFF5mJ7r36RKQWRmsW",
      tag: "ENVIRONMENT · VILLAGE",
      caption:
        "Misty village road layout setting the horror atmosphere.",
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

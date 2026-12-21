export type ProjectCategory = "Games" | "3D Art & Assets" | "Web & Systems";

export type FilterTab = "All" | ProjectCategory;

export type ProjectVisualMotif =
  | "coop"
  | "combat"
  | "horror"
  | "diorama"
  | "web3d"
  | "fullstack";

export interface GalleryAsset {
  id: string;
  title: string;
  categoryLabel: string;
  sourceGame?: string; // e.g. "AetherBlade" or "Poly & Olly"
  modelUrl?: string; // Interactive web-ready .glb path (e.g. "/models/aeron.glb")
  polycount: string;
  rigStatus: string;
  textureSpec: string;
  shadedImage?: string; // Optional static fallback render
  wireframeImage?: string; // Optional static fallback render
  notes: string;
}

export interface ProjectLinks {
  liveDemo?: string;
  playableBuild?: string; // External itch.io or Google Drive link
  github?: string; // Omitted cleanly when no public repository exists (e.g. Niskala)
}

export interface ProjectChapter {
  index: string;
  title: string;
  detail: string;
}

export interface ProjectSystemSpec {
  label: string;
  detail: string;
}

export interface ProjectCredits {
  teamName: string;
  members: string[];
  advisor?: string;
  context?: string;
}

export interface ProjectStill {
  src: string;
  caption: string;
  tag?: string;
  fit?: "cover" | "contain";
  bgColor?: string;
}

export interface ProjectPipelineStep {
  index: string;
  stage: string;
  tool: string;
  title: string;
  detail: string;
  output?: string;
  image?: string; // Optional WIP/BTS screenshot (e.g. /api/drive-img/[id])
}

export interface ProjectCodeSnippet {
  id: string;
  label: string;
  language: string;
  filePath: string;
  summary: string;
  code: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  statusBadge: string;
  role: string;
  timeline: string;
  techStack: string[];
  summary: string;
  technicalHighlights: string[];
  visualMotif: ProjectVisualMotif;
  thumbnail?: string; // Local .webp in public/images/ or same-origin /api/yt-thumb/[id]
  youtubeId?: string; // Unlisted/public YouTube video ID (never store .mp4 in /public)
  links?: ProjectLinks;
  galleryAssets?: GalleryAsset[]; // Consolidated single gallery for Project 04
  pipelineIntro?: string; // Optional concise 1-line intro under "How It Was Made"
  pipeline?: ProjectPipelineStep[]; // Optional "How It Was Made" production workflow
  systems?: ProjectSystemSpec[];
  codeIntro?: string;
  codeSnippets?: ProjectCodeSnippet[];
  chapters?: ProjectChapter[];
  stillsHeading?: string;
  screenshots?: ProjectStill[];
  credits?: ProjectCredits;
  isSupportingProof?: boolean;
}

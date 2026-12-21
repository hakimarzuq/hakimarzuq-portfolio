import type { FilterTab, Project } from "@/types/project";
import { polyAndOllyProject } from "./projects/01-poly-and-olly";
import { aetherBladeProject } from "./projects/02-aether-blade";
import { niskalaProject } from "./projects/03-niskala";
import { stylized3dArtProject } from "./projects/04-stylized-3d-art";
import { interactive3dPortfolioProject } from "./projects/05-interactive-3d-portfolio";
import { fullstackSystemsProject } from "./projects/06-fullstack-systems";

export type {
  FilterTab,
  GalleryAsset,
  Project,
  ProjectCategory,
  ProjectChapter,
  ProjectCredits,
  ProjectLinks,
  ProjectStill,
  ProjectSystemSpec,
  ProjectVisualMotif,
} from "@/types/project";

export const FILTER_TABS: readonly FilterTab[] = [
  "All",
  "Games",
  "3D Art & Assets",
  "Web & Systems",
];

/**
 * Ordered portfolio exhibition registry.
 * To add or edit a project, create/update its dedicated file under `src/data/projects/`
 * and register it in this array.
 */
export const PROJECTS: Project[] = [
  polyAndOllyProject,
  aetherBladeProject,
  niskalaProject,
  stylized3dArtProject,
  interactive3dPortfolioProject,
  fullstackSystemsProject,
];

const PROJECTS_BY_SLUG = new Map<string, Project>(
  PROJECTS.map((project) => [project.slug, project])
);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS_BY_SLUG.get(slug);
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudyView } from "@/components/projects/ProjectCaseStudyView";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const ogImage = project.thumbnail ?? "/images/portfolio/00-cover-wide.webp";

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — hakimarzuq`,
      description: project.summary,
      url: `${SITE_URL}/projects/${project.slug}`,
      images: [{ url: ogImage, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — hakimarzuq`,
      description: project.summary,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <ProjectCaseStudyView
      project={project}
      projects={PROJECTS}
      mode="standalone"
    />
  );
}

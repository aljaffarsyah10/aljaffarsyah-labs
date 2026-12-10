import type { Project } from "@/types/project";
import { projects } from "@/lib/data/projects";

export { projects };

// Verify integrity at initialization time
const slugs = new Set<string>();
for (const p of projects) {
  if (slugs.has(p.slug)) {
    throw new Error(`Duplicate project slug detected: "${p.slug}"`);
  }
  if (!p.heroImage?.src) {
    throw new Error(`Missing heroImage.src on project "${p.slug}"`);
  }
  slugs.add(p.slug);
}

/**
 * Get all published projects sorted by order.
 */
export function getPublishedProjects(): Project[] {
  return projects
    .filter((project) => project.published)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

/**
 * Get featured projects for homepage showcase.
 */
export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((project) => project.featured);
}

/**
 * Get a specific published project by slug.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.published && project.slug === slug);
}

/**
 * Get all valid published slugs for static generation.
 */
export function getAllPublishedProjectSlugs(): string[] {
  return getPublishedProjects().map((project) => project.slug);
}

/**
 * Legacy alias for backwards compatibility.
 */
export function getAllProjects(): Project[] {
  return getPublishedProjects();
}

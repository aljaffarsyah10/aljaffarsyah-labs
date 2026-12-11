import { getPublishedProjects } from "@/lib/projects";

export const dynamic = "force-static";

export function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const projects = getPublishedProjects();

  return Response.json(
    {
      siteUrl,
      count: projects.length,
      projects: projects.map((project) => ({
        slug: project.slug,
        numberLabel: project.numberLabel,
        title: project.title,
        category: project.category,
        tagline: project.tagline,
        description: project.description,
        tags: project.tags,
        techStack: project.techStack,
        featured: project.featured,
        url: `${siteUrl}/projects/${project.slug}`,
      })),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    }
  );
}

import { getPublishedProjects } from "@/lib/projects";

export const dynamic = "force-static";

export function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const projects = getPublishedProjects();

  const lines: string[] = [
    "# Aljaffarsyah Labs",
    "",
    "> Engineering-led software portfolio showcasing 16 shipped SaaS platforms, monitoring & DevOps systems, stateless web utilities, Rust/Tauri desktop tools, and GovTech data automation pipelines.",
    "",
    "## Core Pages",
    `- Home: ${siteUrl}/`,
    `- Projects Archive (${projects.length} Projects): ${siteUrl}/projects`,
    `- About the Lab: ${siteUrl}/about`,
    `- Contact: ${siteUrl}/contact`,
    "",
    "## Machine-Readable Endpoints",
    `- Projects JSON Feed: ${siteUrl}/projects.json`,
    `- RSS 2.0 Feed: ${siteUrl}/feed.xml`,
    `- XML Sitemap: ${siteUrl}/sitemap.xml`,
    "",
    "## Published Projects",
  ];

  for (const project of projects) {
    const stack = project.techStack.flatMap((g) => g.items).slice(0, 6).join(", ");
    lines.push(
      `- [${project.numberLabel ? `${project.numberLabel} · ` : ""}${project.title}](${siteUrl}/projects/${project.slug}) (${project.category}): ${project.tagline || project.description}${stack ? ` — Stack: ${stack}` : ""}`
    );
  }

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}

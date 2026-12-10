import { getPublishedProjects } from "@/lib/projects";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const projects = getPublishedProjects();

  const itemsXml = projects
    .map((project) => {
      const url = `${siteUrl}/projects/${project.slug}`;
      const title = project.numberLabel
        ? `${project.numberLabel} · ${project.title}`
        : project.title;
      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <category>${escapeXml(project.category)}</category>
      <description>${escapeXml(project.description || project.tagline || "")}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Aljaffarsyah Labs | Software &amp; SaaS Portfolio</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>Engineering-led portfolio showcasing ${projects.length} shipped SaaS platforms, monitoring systems, Rust/Tauri desktop utilities, and web applications.</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(`${siteUrl}/feed.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}

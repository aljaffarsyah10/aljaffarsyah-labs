import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const publishedProjects = getPublishedProjects();
  const latestProjectTimestamp = publishedProjects.reduce((latest, project) => {
    const ts = new Date(project.updatedAt || project.createdAt).getTime();
    return Number.isNaN(ts) ? latest : Math.max(latest, ts);
  }, 0);
  const latestModified =
    latestProjectTimestamp > 0
      ? new Date(latestProjectTimestamp)
      : new Date("2026-01-01T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: latestModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: latestModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: latestModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: latestModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = publishedProjects.map(
    (project) => {
      const images = [
        ...(project.heroImage?.src ? [`${baseUrl}${project.heroImage.src}`] : []),
        ...(project.gallery ?? []).map((item) => `${baseUrl}${item.src}`),
      ];
      return {
        url: `${baseUrl}/projects/${project.slug}`,
        lastModified: new Date(project.updatedAt || project.createdAt),
        changeFrequency: "monthly",
        priority: 0.7,
        images: images.length > 0 ? images : undefined,
      };
    }
  );

  return [...staticRoutes, ...projectRoutes];
}


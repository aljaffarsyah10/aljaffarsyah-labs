export type ProjectTechGroup = {
  title: string;
  items: string[];
};

export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type PublicProjectCategory =
  | "SaaS & Productivity"
  | "Monitoring & DevOps"
  | "Web Utility"
  | "Desktop & Utility"
  | "GovTech & Data";

/** @deprecated Kept temporarily until Phase 2 & Phase 6 migrate all dummy projects. */
export type LegacyProjectCategory =
  | "SaaS"
  | "Web App"
  | "Open Source"
  | "Infrastructure";

export type ProjectCategory = PublicProjectCategory | LegacyProjectCategory;

export type Project = {
  id: string;
  slug: string;
  order?: number;
  numberLabel?: string;
  title: string;
  tagline?: string;
  category: ProjectCategory;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  highlights: string[];
  tags: string[];
  heroImage: ProjectImage;
  gallery?: ProjectImage[];
  techStack: ProjectTechGroup[];
  metrics?: ProjectMetric[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

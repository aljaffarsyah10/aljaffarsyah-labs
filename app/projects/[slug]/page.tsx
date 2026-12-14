import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  GalleryHorizontalEnd,
} from "lucide-react";
import {
  getAllPublishedProjectSlugs,
  getProjectBySlug,
  getPublishedProjects,
} from "@/lib/projects";
import { TechBadge } from "@/components/project/TechBadge";
import { ScreenshotLightbox } from "@/components/project/ScreenshotLightbox";
import { ShareProjectButton } from "@/components/project/ShareProjectButton";
import { PrintProjectButton } from "@/components/project/PrintProjectButton";
import { ProjectKeyboardNav } from "@/components/project/ProjectKeyboardNav";
import { ReadingProgressBar } from "@/components/project/ReadingProgressBar";
import { CopyStackButton } from "@/components/project/CopyStackButton";
import { ProjectCard } from "@/components/project/ProjectCard";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPublishedProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project case study was not found.",
    };
  }

  return {
    title: project.title,
    description: project.description,
    keywords: [...project.tags, project.category, "Aljaffarsyah Labs"],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Aljaffarsyah Labs`,
      description: project.description,
      type: "article",
      url: `/projects/${project.slug}`,
      publishedTime: project.createdAt,
      modifiedTime: project.updatedAt || project.createdAt,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Aljaffarsyah Labs`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const publishedProjects = getPublishedProjects();
  const currentIndex = publishedProjects.findIndex(
    (item) => item.slug === project.slug
  );
  const previousProject =
    currentIndex > 0 ? publishedProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < publishedProjects.length - 1
      ? publishedProjects[currentIndex + 1]
      : null;
  const relatedProjects = publishedProjects
    .filter(
      (item) =>
        item.category === project.category && item.slug !== project.slug
    )
    .slice(0, 3);

  const hasValidDemo = project.demoUrl && project.demoUrl !== "#";
  const hasValidGithub = project.githubUrl && project.githubUrl !== "#";
  const allScreenshots = [
    ...(project.heroImage?.src ? [project.heroImage] : []),
    ...(project.gallery ?? []),
  ];
  const heroOffset = project.heroImage?.src ? 1 : 0;
  const totalTechCount = project.techStack.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory: project.category,
    keywords: project.tags.join(", "),
    datePublished: project.createdAt,
    dateModified: project.updatedAt || project.createdAt,
    url: `${siteUrl}/projects/${project.slug}`,
    image: project.heroImage?.src ? `${siteUrl}${project.heroImage.src}` : undefined,
    author: {
      "@type": "Person",
      name: "Aljaffarsyah",
    },
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.category,
        item: `${siteUrl}/projects?category=${encodeURIComponent(project.category)}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: project.title,
        item: `${siteUrl}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <div className="relative min-h-screen pt-28 pb-24 overflow-hidden">
      <ReadingProgressBar />
      <ProjectKeyboardNav
        previousSlug={previousProject?.slug}
        nextSlug={nextProject?.slug}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />

      {/* Back button & Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 pb-8 space-y-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <li>
              <Link
                href="/"
                className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link
                href="/projects"
                className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                Projects
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link
                href={`/projects?category=${encodeURIComponent(project.category)}`}
                className="hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                {project.category}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li
              aria-current="page"
              className="text-foreground font-medium truncate max-w-[220px] sm:max-w-none"
            >
              {project.title}
            </li>
          </ol>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </Link>

          <Link
            href={`/projects?view=carousel&slide=${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1 font-mono text-[11px] text-muted-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring print:hidden"
          >
            <GalleryHorizontalEnd className="h-3.5 w-3.5" />
            <span>View in Carousel</span>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-16">
        {/* Project Header */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            {project.numberLabel && (
              <span className="inline-flex items-center rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-indigo-700 dark:text-sky-200">
                Project {project.numberLabel}
              </span>
            )}
            <span className="inline-flex items-center rounded-full border border-border bg-card/80 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {project.category}
            </span>
            <span className="inline-flex items-center rounded-full border border-border bg-card/80 px-4 py-1.5 font-mono text-xs text-muted-foreground">
              {project.highlights.length} highlights · {totalTechCount} technologies
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl max-w-4xl leading-[1.08]">
              {project.title}
            </h1>
            {project.tagline && (
              <p className="text-lg sm:text-2xl font-medium gradient-text max-w-3xl">
                {project.tagline}
              </p>
            )}
          </div>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            {project.overview}
          </p>

          {(hasValidDemo || hasValidGithub || true) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {hasValidDemo && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {hasValidGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Source Code
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <ShareProjectButton title={project.title} />
              <PrintProjectButton />
            </div>
          )}

          {/* Section Quick-Jump Pills */}
          <nav
            aria-label="Case study sections"
            className="print:hidden flex flex-wrap items-center gap-2 pt-2"
          >
            {project.gallery && project.gallery.length > 0 && (
              <a
                href="#visual-gallery"
                className="rounded-full border border-border bg-card/70 px-3.5 py-1 font-mono text-[11px] text-muted-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Visual Gallery
              </a>
            )}
            <a
              href="#problem-solution"
              className="rounded-full border border-border bg-card/70 px-3.5 py-1 font-mono text-[11px] text-muted-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Problem &amp; Solution
            </a>
            {project.highlights && project.highlights.length > 0 && (
              <a
                href="#key-features"
                className="rounded-full border border-border bg-card/70 px-3.5 py-1 font-mono text-[11px] text-muted-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Key Features
              </a>
            )}
            {project.techStack && project.techStack.length > 0 && (
              <a
                href="#tech-stack"
                className="rounded-full border border-border bg-card/70 px-3.5 py-1 font-mono text-[11px] text-muted-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Tech Stack
              </a>
            )}
            {relatedProjects.length > 0 && (
              <a
                href="#related-projects"
                className="rounded-full border border-border bg-card/70 px-3.5 py-1 font-mono text-[11px] text-muted-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Related
              </a>
            )}
          </nav>
        </section>

        {/* Screenshot Showcase with Click-to-Zoom Lightbox */}
        {project.heroImage?.src && (
          <ScreenshotLightbox
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            caption={project.heroImage.caption}
            images={allScreenshots}
            initialIndex={0}
            priority
          />
        )}

        {/* Multi-Screenshot Gallery (when available) */}
        {project.gallery && project.gallery.length > 0 && (
          <section id="visual-gallery" className="scroll-mt-24 space-y-6">
            <h2 className="text-2xl font-bold text-foreground">
              Visual Gallery
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {project.gallery.map((item, idx) => (
                <ScreenshotLightbox
                  key={`${item.src}-${idx}`}
                  src={item.src}
                  alt={item.alt}
                  caption={item.caption}
                  images={allScreenshots}
                  initialIndex={heroOffset + idx}
                />
              ))}
            </div>
          </section>
        )}

        {/* Problem & Solution Cards */}
        <section
          id="problem-solution"
          className="scroll-mt-24 grid gap-8 md:grid-cols-2"
        >
          <div className="glass-card rounded-3xl border border-border p-8 sm:p-10 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-rose-600 dark:text-rose-400 font-mono font-semibold">
              The Challenge
            </span>
            <h2 className="text-2xl font-bold text-foreground">The Problem</h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              {project.problem}
            </p>
          </div>

          <div className="glass-card rounded-3xl border border-border p-8 sm:p-10 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 font-mono font-semibold">
              The Approach
            </span>
            <h2 className="text-2xl font-bold text-foreground">The Solution</h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Key Features / Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <section
            id="key-features"
            className="scroll-mt-24 glass-card rounded-3xl border border-border p-8 sm:p-10 space-y-6"
          >
            <h2 className="text-2xl font-bold text-foreground">
              Key Features &amp; Engineering Highlights
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="rounded-2xl border border-border bg-background/50 p-5 text-sm leading-relaxed text-foreground/90"
                >
                  <span className="font-mono text-xs text-indigo-600 dark:text-sky-300 block mb-2 font-semibold">
                    0{index + 1}
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Tech Stack Breakdown */}
        {project.techStack && project.techStack.length > 0 && (
          <section id="tech-stack" className="scroll-mt-24 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-foreground">
                Technologies &amp; Infrastructure
              </h2>
              <CopyStackButton
                stackText={project.techStack
                  .map((group) => `${group.title}: ${group.items.join(", ")}`)
                  .join("\n")}
              />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.techStack.map((group) => (
                <div
                  key={group.title}
                  className="glass-card rounded-2xl border border-border p-6 space-y-3"
                >
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <TechBadge
                        key={item}
                        label={item}
                        href={`/projects?q=${encodeURIComponent(item)}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Projects in Same Category */}
        {relatedProjects.length > 0 && (
          <section
            id="related-projects"
            className="scroll-mt-24 space-y-6 pt-4 border-t border-border"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-sky-300">
                  More in {project.category}
                </span>
                <h2 className="text-2xl font-bold text-foreground">
                  Related Projects
                </h2>
              </div>
              <Link
                href={`/projects?category=${encodeURIComponent(project.category)}`}
                className="font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                View all
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((related) => (
                <ProjectCard key={related.slug} project={related} />
              ))}
            </div>
          </section>
        )}

        {/* Sequential Previous / Next Project Navigation */}
        {(previousProject || nextProject) && (
          <nav
            aria-label="Project sequence navigation"
            className="grid gap-4 sm:grid-cols-2 pt-4 border-t border-border"
          >
            {previousProject ? (
              <Link
                href={`/projects/${previousProject.slug}`}
                aria-keyshortcuts="["
                className="group glass-card flex flex-col justify-between rounded-3xl border border-border p-6 transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Previous Project
                  <kbd className="hidden sm:inline-block rounded border border-border bg-muted/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    [
                  </kbd>
                </span>
                <span className="mt-2 text-lg font-bold text-foreground group-hover:text-indigo-600 dark:group-hover:text-sky-300">
                  {previousProject.numberLabel
                    ? `${previousProject.numberLabel} · ${previousProject.title}`
                    : previousProject.title}
                </span>
              </Link>
            ) : (
              <div aria-hidden="true" className="hidden sm:block" />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                aria-keyshortcuts="]"
                className="group glass-card flex flex-col items-end justify-between rounded-3xl border border-border p-6 text-right transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground group-hover:text-foreground">
                  <kbd className="hidden sm:inline-block rounded border border-border bg-muted/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    ]
                  </kbd>
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 text-lg font-bold text-foreground group-hover:text-indigo-600 dark:group-hover:text-sky-300">
                  {nextProject.numberLabel
                    ? `${nextProject.numberLabel} · ${nextProject.title}`
                    : nextProject.title}
                </span>
              </Link>
            )}
          </nav>
        )}

        {/* Bottom CTA */}
        <section className="glass-card rounded-[2.5rem] border border-indigo-500/20 dark:border-sky-400/20 p-12 text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-sky-300">
            Interested in building something similar?
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s talk about your system architecture.
          </h2>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/contact?project=${encodeURIComponent(project.title)}`}
              className="gradient-cta inline-flex rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-wider shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Contact Developer
            </Link>
            <Link
              href="/projects"
              className="inline-flex rounded-full border border-border bg-card/80 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Browse All Projects
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

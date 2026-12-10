import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getAllPublishedProjectSlugs,
  getProjectBySlug,
  getPublishedProjects,
} from "@/lib/projects";
import { TechBadge } from "@/components/project/TechBadge";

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

  const title = project.title;
  const description = project.description || project.overview;
  const ogImages = project.heroImage?.src
    ? [
        {
          url: project.heroImage.src,
          alt: project.heroImage.alt,
        },
      ]
    : undefined;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title: `${title} | Aljaffarsyah Labs`,
      description,
      url: `/projects/${project.slug}`,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Aljaffarsyah Labs`,
      description,
      images: project.heroImage?.src ? [project.heroImage.src] : undefined,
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
  const prevProject =
    currentIndex > 0 ? publishedProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < publishedProjects.length - 1
      ? publishedProjects[currentIndex + 1]
      : null;

  const hasValidDemo = Boolean(project.demoUrl && project.demoUrl !== "#");
  const hasValidGithub = Boolean(project.githubUrl && project.githubUrl !== "#");

  return (
    <div className="relative min-h-screen pt-28 pb-24 overflow-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none -z-10" />
      <div className="fixed top-0 left-[20%] h-[500px] w-[500px] blur-[120px] glow-accent pointer-events-none -z-10" />

      {/* Back button & Breadcrumb */}
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 pb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all projects
        </Link>
      </div>

      <article className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-16">
        {/* Project Header */}
        <header className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-200">
            {project.numberLabel && (
              <>
                <span className="text-slate-400">#{project.numberLabel}</span>
                <span className="text-white/25" aria-hidden="true">
                  /
                </span>
              </>
            )}
            <span>{project.category}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl max-w-4xl">
              {project.title}
            </h1>
            {project.tagline && (
              <p className="text-lg sm:text-xl font-medium text-slate-200 max-w-3xl">
                {project.tagline}
              </p>
            )}
          </div>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-slate-300">
            {project.overview}
          </p>

          {(hasValidDemo || hasValidGithub) && (
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {hasValidDemo && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Source Code
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </header>

        {/* Hero / Cover Image */}
        {project.heroImage?.src && (
          <figure className="space-y-3">
            <div className="relative aspect-video max-h-[640px] w-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 p-3 sm:p-5 shadow-2xl">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src={project.heroImage.src}
                  alt={project.heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-contain"
                />
              </div>
            </div>
            {project.heroImage.caption && (
              <figcaption className="text-center font-mono text-xs text-slate-400">
                {project.heroImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Problem & Solution Cards */}
        <section className="grid gap-8 md:grid-cols-2">
          <div className="glass-card rounded-3xl border border-white/10 p-8 sm:p-10 space-y-4">
            <span className="text-xs uppercase tracking-wider text-rose-400 font-mono">
              The Challenge
            </span>
            <h2 className="text-2xl font-bold text-white">The Problem</h2>
            <p className="text-sm sm:text-base leading-7 text-slate-300">
              {project.problem}
            </p>
          </div>

          <div className="glass-card rounded-3xl border border-white/10 p-8 sm:p-10 space-y-4">
            <span className="text-xs uppercase tracking-wider text-emerald-400 font-mono">
              The Approach
            </span>
            <h2 className="text-2xl font-bold text-white">The Solution</h2>
            <p className="text-sm sm:text-base leading-7 text-slate-300">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Key Features / Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <section className="glass-card rounded-3xl border border-white/10 p-8 sm:p-10 space-y-6">
            <h2 className="text-2xl font-bold text-white">Key Features</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm leading-6 text-slate-200"
                >
                  <span className="font-mono text-xs text-slate-400 block mb-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Tech Stack Breakdown */}
        {project.techStack && project.techStack.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white">
              Technologies & Infrastructure
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.techStack.map((group) => (
                <div
                  key={group.title}
                  className="glass-card rounded-2xl border border-white/10 p-6 space-y-3"
                >
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <TechBadge key={item} label={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Previous / Next Project Navigation */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Project sequential navigation"
            className="grid gap-4 sm:grid-cols-2 pt-4 border-t border-white/10"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group glass-card flex flex-col justify-between rounded-2xl border border-white/10 p-6 transition-all hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400 group-hover:text-slate-200">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  Previous Project
                </span>
                <div className="mt-3 space-y-1">
                  <div className="font-mono text-xs text-slate-400">
                    {prevProject.numberLabel ? `#${prevProject.numberLabel} · ` : ""}
                    {prevProject.category}
                  </div>
                  <div className="text-lg font-bold text-white group-hover:text-slate-100">
                    {prevProject.title}
                  </div>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" aria-hidden="true" />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group glass-card flex flex-col justify-between rounded-2xl border border-white/10 p-6 text-left sm:text-right transition-all hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span className="inline-flex items-center sm:justify-end gap-2 font-mono text-xs uppercase tracking-wider text-slate-400 group-hover:text-slate-200">
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <div className="mt-3 space-y-1">
                  <div className="font-mono text-xs text-slate-400">
                    {nextProject.numberLabel ? `#${nextProject.numberLabel} · ` : ""}
                    {nextProject.category}
                  </div>
                  <div className="text-lg font-bold text-white group-hover:text-slate-100">
                    {nextProject.title}
                  </div>
                </div>
              </Link>
            )}
          </nav>
        )}

        {/* Bottom CTA */}
        <section className="glass-card rounded-[2.5rem] border border-white/10 p-10 sm:p-12 text-center shadow-2xl space-y-6">
          <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Interested in building something similar?
          </p>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Let&apos;s talk about your system architecture.
          </h2>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-slate-100 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Contact Developer
            </Link>
            <Link
              href="/projects"
              className="inline-flex rounded-full border border-white/15 bg-transparent px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Browse More Projects
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}

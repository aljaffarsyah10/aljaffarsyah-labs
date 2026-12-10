import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedProjects } from "@/lib/projects";
import { ProjectsCatalogClient } from "@/components/project/ProjectsCatalogClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Curated project archive of 16 software engineering, monitoring, desktop utility, and SaaS products by Aljaffarsyah Labs.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Aljaffarsyah Labs",
    description:
      "Curated project archive of 16 software engineering, monitoring, desktop utility, and SaaS products by Aljaffarsyah Labs.",
    url: "/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Aljaffarsyah Labs",
    description:
      "Curated project archive of 16 software engineering, monitoring, desktop utility, and SaaS products by Aljaffarsyah Labs.",
  },
};

export default function ProjectsPage() {
  const publishedProjects = getPublishedProjects();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects | Aljaffarsyah Labs",
    description:
      "Curated project archive of 16 software engineering, monitoring, desktop utility, and SaaS products by Aljaffarsyah Labs.",
    url: `${siteUrl}/projects`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: publishedProjects.length,
      itemListElement: publishedProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: `${siteUrl}/projects/${project.slug}`,
      })),
    },
  };

  return (
    <div className="relative min-h-screen pt-28 pb-24 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Page Header */}
      <section className="mx-auto max-w-[1200px] px-6 pb-12 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-indigo-700 dark:text-sky-200 mb-4">
              Portfolio Archive
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              All <span className="gradient-text">Projects</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground">
              A curated archive of high-performance software engineering, SaaS
              products, monitoring platforms, and local-first utilities.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card/80 px-5 py-3 font-mono text-xs uppercase tracking-wider text-foreground self-start md:self-auto shadow-sm backdrop-blur-md">
            {publishedProjects.length} Public Projects
          </div>
        </div>
      </section>

      {/* Interactive Catalog */}
      <section className="mx-auto max-w-[1200px] px-6 pb-20 sm:px-8">
        <Suspense
          fallback={
            <div className="space-y-12">
              <div className="h-36 w-full rounded-3xl border border-border bg-muted/40 animate-pulse" />
              <div className="flex items-center justify-between px-2">
                <div className="h-4 w-44 rounded bg-muted/70 animate-pulse" />
                <div className="h-9 w-44 rounded-full border border-border bg-muted/40 animate-pulse" />
              </div>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-[380px] rounded-3xl border border-border bg-muted/40 animate-pulse"
                  />
                ))}
              </div>
            </div>
          }
        >
          <ProjectsCatalogClient initialProjects={publishedProjects} />
        </Suspense>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="glass-card rounded-[2.5rem] border border-indigo-500/20 dark:border-sky-400/20 p-12 text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-sky-300">
            Have a project in mind?
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Start your next product with Aljaffarsyah Labs.
          </h2>
          <p className="mx-auto max-w-xl text-base text-muted-foreground">
            Let&apos;s build software that performs beautifully and scales
            effortlessly.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="gradient-cta inline-flex rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-wider shadow-lg shadow-indigo-500/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

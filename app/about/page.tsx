import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { getPublishedProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering philosophy, shipped product domains, and core technologies behind Aljaffarsyah Labs.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Aljaffarsyah Labs",
    description:
      "Engineering philosophy, shipped product domains, and core technologies behind Aljaffarsyah Labs.",
    url: "/about",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Aljaffarsyah Labs",
    description:
      "Engineering philosophy, shipped product domains, and core technologies behind Aljaffarsyah Labs.",
  },
};

const principles = [
  {
    icon: Layers,
    title: "End-to-End Product Engineering",
    description:
      "Designing complete systems from relational data models and background job queues to responsive, keyboard-accessible interfaces.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Type Safety",
    description:
      "Applying end-to-end TypeScript strictness, Zod validation, multi-tenant isolation, and SSRF protection across networked services.",
  },
  {
    icon: Cpu,
    title: "Local-First & Stateless Options",
    description:
      "Choosing the right runtime for each problem—from zero-DB stateless utilities to offline-first Tauri and Rust desktop tools.",
  },
  {
    icon: Activity,
    title: "Observability & Reliability",
    description:
      "Building resilient monitoring workers, scheduled pipelines, and clear error states so systems behave predictably in production.",
  },
];

const domainMeta = [
  {
    category: "SaaS & Productivity" as const,
    icon: Layers,
    summary:
      "Multi-tenant web platforms covering link management, personal finance, habit tracking, AI content planning, booking workflows, and RSS intelligence.",
  },
  {
    category: "Monitoring & DevOps" as const,
    icon: Activity,
    summary:
      "Self-hosted uptime, SSL certificate, and API health monitoring engines powered by BullMQ worker queues, Redis, and incident alerting.",
  },
  {
    category: "Web Utility" as const,
    icon: Globe,
    summary:
      "Fast, privacy-respecting stateless tools for YouTube transcript extraction, network speed benchmarking, and instant GitHub repository analytics.",
  },
  {
    category: "Desktop & Utility" as const,
    icon: Wrench,
    summary:
      "Cross-platform offline-first desktop utilities built with Tauri and Rust for local, non-destructive document and image conversion.",
  },
  {
    category: "GovTech & Data" as const,
    icon: Building2,
    summary:
      "Automated regional socio-economic news aggregation and two-stage government content synchronization pipelines.",
  },
];

const techStackGroups = [
  {
    category: "Frontend & UI",
    items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Recharts"],
  },
  {
    category: "Backend & Runtime",
    items: ["Node.js", "Hono", "Server Actions", "Redis", "BullMQ", "Zod"],
  },
  {
    category: "Data & Desktop",
    items: ["PostgreSQL", "Prisma", "Supabase", "SQLite", "Tauri", "Rust"],
  },
  {
    category: "Automation & Infra",
    items: ["Docker", "Playwright", "Sharp", "node-cron", "Caddy 2", "Vercel"],
  },
];

export default function AboutPage() {
  const publishedProjects = getPublishedProjects();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "About | Aljaffarsyah Labs",
    description:
      "Engineering philosophy, shipped product domains, and core technologies behind Aljaffarsyah Labs.",
    url: `${siteUrl}/about`,
    mainEntity: {
      "@type": "Person",
      name: "Aljaffarsyah",
      url: siteUrl,
      jobTitle: "Software & SaaS Engineer",
    },
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-20">
        {/* Header / Intro */}
        <section className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-indigo-700 dark:text-sky-200">
            About the Lab
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl leading-[1.08]">
            Engineering <span className="gradient-text">practical software</span> across web, desktop, and data.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            Aljaffarsyah Labs is an independent software engineering showcase
            bringing together {publishedProjects.length} shipped projects spanning
            SaaS platforms, API and uptime monitoring, stateless web utilities,
            offline Rust/Tauri desktop tools, and GovTech data automation.
          </p>
        </section>

        {/* Engineering Principles */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-sky-300">
              Engineering Philosophy
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              How Systems Are Built
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-card rounded-3xl border border-border p-8 space-y-4 transition-colors hover:border-indigo-500/35 dark:hover:border-sky-400/35"
                >
                  <div className="inline-flex p-3 rounded-2xl bg-indigo-500/10 dark:bg-sky-400/10 text-indigo-600 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Product Domains Covered */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-sky-300">
              Portfolio Scope
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Domains Across {publishedProjects.length} Projects
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {domainMeta.map((domain) => {
              const Icon = domain.icon;
              const categoryProjects = publishedProjects.filter(
                (p) => p.category === domain.category
              );
              const sharePercent =
                publishedProjects.length > 0
                  ? Math.round(
                      (categoryProjects.length / publishedProjects.length) * 100
                    )
                  : 0;
              return (
                <div
                  key={domain.category}
                  className="glass-card rounded-3xl border border-border p-6 flex flex-col justify-between space-y-5 transition-colors hover:border-indigo-500/35 dark:hover:border-sky-400/35"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex p-2.5 rounded-xl bg-indigo-500/10 dark:bg-sky-400/10 text-indigo-600 dark:text-sky-300 border border-indigo-500/20 dark:border-sky-400/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {categoryProjects.length}{" "}
                        {categoryProjects.length === 1 ? "project" : "projects"}{" "}
                        ({sharePercent}%)
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500"
                        style={{ width: `${sharePercent}%` }}
                      />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">
                      <Link
                        href={`/projects?category=${encodeURIComponent(domain.category)}`}
                        className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                      >
                        <span>{domain.category}</span>
                        <ArrowRight className="h-4 w-4 opacity-70" />
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {domain.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/70 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {categoryProjects.slice(0, 3).map((proj) => (
                        <Link
                          key={proj.slug}
                          href={`/projects/${proj.slug}`}
                          className="rounded-full bg-indigo-500/5 dark:bg-sky-400/10 border border-indigo-500/15 dark:border-sky-400/20 px-2.5 py-1 font-mono text-[11px] text-indigo-700 dark:text-sky-200 transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {proj.title}
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/projects?category=${encodeURIComponent(domain.category)}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-indigo-600 dark:text-sky-300 transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      <span>Explore category</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Technical Competencies */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-sky-300">
              Stack &amp; Capabilities
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Core Technologies
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {techStackGroups.map((group) => (
              <div
                key={group.category}
                className="glass-card rounded-3xl border border-border p-6 space-y-4"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground border-b border-border pb-3">
                  {group.category}
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {group.items.map((tech) => (
                    <li key={tech}>
                      <Link
                        href={`/projects?q=${encodeURIComponent(tech)}`}
                        className="inline-flex items-center gap-2.5 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 shrink-0" />
                        <span>{tech}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="glass-card rounded-[2rem] border border-indigo-500/20 dark:border-sky-400/20 p-10 sm:p-14 text-center space-y-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Interested in collaborating?
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
            Explore all {publishedProjects.length} shipped projects or reach out
            to discuss your software requirements and system architecture.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/projects"
              className="gradient-cta inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-wider shadow-lg shadow-indigo-500/25 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Explore Projects ({publishedProjects.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card/80 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Contact Me
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

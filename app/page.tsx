import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GalleryHorizontalEnd, Terminal, Zap, Shield, Sparkles } from "lucide-react";
import { getFeaturedProjects, getPublishedProjects } from "@/lib/projects";
import type { PublicProjectCategory } from "@/types/project";
import { ProjectCard } from "@/components/project/ProjectCard";

export const metadata: Metadata = {
  title: "Aljaffarsyah Labs | Software & SaaS Portfolio",
  description:
    "Engineering-led portfolio and showcase of 16 shipped SaaS platforms, monitoring systems, Rust/Tauri desktop utilities, and modern web applications.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aljaffarsyah Labs | Software & SaaS Portfolio",
    description:
      "Engineering-led portfolio and showcase of 16 shipped SaaS platforms, monitoring systems, Rust/Tauri desktop utilities, and modern web applications.",
    url: "/",
    type: "website",
  },
};

const skills = [
  "NEXT.JS 16",
  "REACT 19",
  "TYPESCRIPT",
  "RUST",
  "TAURI",
  "POSTGRESQL",
  "PRISMA",
  "REDIS",
  "BULLMQ",
  "DOCKER",
  "PLAYWRIGHT",
  "TAILWIND CSS",
];

const categories: PublicProjectCategory[] = [
  "SaaS & Productivity",
  "Monitoring & DevOps",
  "Web Utility",
  "Desktop & Utility",
  "GovTech & Data",
];

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const publishedProjects = getPublishedProjects();
  const allProjectsCount = publishedProjects.length;
  const categoryCounts = categories.map((category) => ({
    category,
    count: publishedProjects.filter((p) => p.category === category).length,
  }));

  return (
    <div className="relative overflow-hidden pt-20">
      {/* Hero Section */}
      <section className="min-h-[85vh] flex items-center px-6 py-20 sm:px-8">
        <div className="mx-auto w-full max-w-5xl space-y-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-4 py-2 text-xs font-medium tracking-wide text-indigo-700 dark:text-sky-200 backdrop-blur-md shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
            <span>Open for SaaS Engineering &amp; Strategic Collaborations</span>
          </div>

          <div className="space-y-6 max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl leading-[1.08]">
              High-performance systems &amp;{" "}
              <span className="gradient-text">engineering-led SaaS.</span>
            </h1>
            <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-muted-foreground font-normal">
              Aljaffarsyah Labs designs and ships production web applications,
              API &amp; uptime monitoring platforms, local-first Rust/Tauri
              utilities, and data automation pipelines with a focus on clarity,
              reliability, and clean architecture.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row pt-2">
            <Link
              href="/projects"
              className="gradient-cta inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-xs font-semibold tracking-wider uppercase shadow-lg shadow-indigo-500/25 transition-all hover:shadow-xl hover:shadow-indigo-500/30 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Explore Projects ({allProjectsCount})
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card/80 px-8 py-3.5 text-xs font-semibold tracking-wider uppercase text-foreground backdrop-blur-md transition-all hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Start Conversation
            </Link>
          </div>

          {/* Quick Pillars */}
          <div className="pt-8 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-500 dark:text-amber-400 shrink-0" />
              <span>{allProjectsCount} Shipped Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />
              <span>Next.js 16 &amp; Rust/Tauri</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Type-Safe Architecture</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>Public Portfolio Showcase</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Marquee */}
      <section className="overflow-hidden border-y border-border py-10 bg-muted/40 dark:bg-slate-950/60 backdrop-blur-md">
        <div className="marquee-track space-x-14 px-6 text-xl sm:text-2xl font-bold uppercase tracking-wider text-muted-foreground sm:px-8">
          {skills.map((skill, index) => (
            <Link
              key={`${skill}-${index}`}
              href={`/projects?q=${encodeURIComponent(skill)}`}
              className="opacity-70 transition-all hover:opacity-100 hover:text-foreground whitespace-nowrap flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
              {skill}
            </Link>
          ))}
          {skills.map((skill, index) => (
            <span
              key={`${skill}-dup-${index}`}
              aria-hidden="true"
              className="opacity-70 transition-opacity hover:opacity-100 whitespace-nowrap flex items-center gap-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Selected Featured Projects */}
      <section className="scroll-mt-20 px-6 py-24 sm:px-8" id="projects">
        <div className="mx-auto max-w-[1200px] space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 dark:border-sky-400/20 bg-indigo-500/5 dark:bg-sky-400/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-indigo-700 dark:text-sky-200">
                Selected Work
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Featured Case Studies
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/projects?view=carousel"
                className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-indigo-700 dark:text-sky-200 transition-all hover:border-indigo-500/45 dark:hover:border-sky-400/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <GalleryHorizontalEnd className="h-3.5 w-3.5" />
                Browse Carousel
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-foreground transition-all hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                View All Archive ({allProjectsCount})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <nav
            aria-label="Browse projects by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {categoryCounts.map(({ category, count }) => (
              <Link
                key={category}
                href={`/projects?category=${encodeURIComponent(category)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3.5 py-1.5 font-mono text-xs text-muted-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{category}</span>
                <span className="text-indigo-600 dark:text-sky-300">({count})</span>
              </Link>
            ))}
          </nav>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy Section */}
      <section className="scroll-mt-20 bg-muted/30 dark:bg-slate-900/30 border-y border-border px-6 py-24 sm:px-8" id="about">
        <div className="mx-auto max-w-[1200px] grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              The Engineering Approach
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Engineered for predictable scale, security, and maintainability.
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Aljaffarsyah Labs combines relational data modeling (PostgreSQL,
              Prisma), asynchronous background queues (Redis, BullMQ), and
              local-first native runtimes (Rust, Tauri) with accessible,
              responsive web interfaces.
            </p>
            <div className="space-y-3 pt-2 text-sm text-foreground/90">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Next.js 16 App Router &amp; React 19 Server Components</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Local-first desktop tools with Tauri 2 &amp; Rust</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Background job queues, SSRF guards &amp; multi-tenant safety</span>
              </div>
            </div>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-sky-300 transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                Learn More About The Lab
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="glass-card rounded-3xl border border-border p-8 sm:p-10 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-indigo-600 dark:text-sky-300">
                Core Specializations
              </span>
              <h3 className="text-2xl font-bold text-foreground">
                Full-Stack Systems &amp; Utilities
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              From offline document tools like File Converter (Konverter-exe-rust)
              and link platforms like Lynkly to hardened API monitoring stacks
              like APIWatch v2.0, each project is built to solve concrete
              operational problems cleanly.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border text-xs text-muted-foreground">
              <div>
                <span className="block font-semibold text-foreground">Web Platform</span>
                Next.js 16, React 19, TypeScript
              </div>
              <div>
                <span className="block font-semibold text-foreground">Desktop &amp; Systems</span>
                Tauri, Rust, Zustand
              </div>
              <div>
                <span className="block font-semibold text-foreground">Data &amp; Queues</span>
                PostgreSQL, Prisma, Redis, BullMQ
              </div>
              <div>
                <span className="block font-semibold text-foreground">Automation &amp; Infra</span>
                Docker, Playwright, node-cron
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="scroll-mt-20 px-6 py-24 sm:px-8" id="contact">
        <div className="glass-card mx-auto max-w-[1000px] rounded-[2.5rem] border border-indigo-500/20 dark:border-sky-400/20 p-12 sm:p-16 text-center space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-medium uppercase tracking-wider text-indigo-600 dark:text-sky-300">
              Start a Conversation
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Ready to ship your next{" "}
              <span className="gradient-text">high-performance</span> product?
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
              Let&apos;s discuss how we can turn your requirements into scalable
              software architectures with speed and precision.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/contact"
              className="gradient-cta inline-flex rounded-full px-10 py-4 text-xs font-semibold uppercase tracking-wider shadow-lg shadow-indigo-500/25 transition-all hover:shadow-xl hover:shadow-indigo-500/30 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

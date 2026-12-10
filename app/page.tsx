import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Terminal, Zap, Shield, Sparkles } from "lucide-react";
import { getFeaturedProjects, getPublishedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project/ProjectCard";

export const metadata: Metadata = {
  title: "Aljaffarsyah Labs | Software & SaaS Portfolio",
  description:
    "Engineering-led portfolio and showcase of high-performance SaaS products, Rust systems, and modern web architectures.",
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

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const allProjectsCount = getPublishedProjects().length;

  return (
    <div className="relative overflow-hidden pt-20">
      <div className="fixed inset-0 grid-bg pointer-events-none -z-10" />
      <div className="fixed top-0 left-[20%] h-[550px] w-[550px] blur-[130px] glow-accent pointer-events-none -z-10 opacity-70" />
      <div className="fixed top-1/3 right-[15%] h-[400px] w-[400px] blur-[120px] bg-blue-500/5 pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="min-h-[85vh] flex items-center px-6 py-20 sm:px-8">
        <div className="mx-auto w-full max-w-5xl space-y-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium tracking-wide text-slate-200 backdrop-blur-md shadow-inner">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open for SaaS Engineering & Strategic Collaborations</span>
          </div>

          <div className="space-y-6 max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.08]">
              High-performance systems &{" "}
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                engineering-led SaaS.
              </span>
            </h1>
            <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-slate-300 font-normal">
              Aljaffarsyah Labs builds full-stack SaaS platforms, API and uptime
              monitoring systems, local-first Rust &amp; Tauri desktop utilities,
              and civic data automation tools — engineered with strict type
              safety and clean architecture.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-semibold tracking-wider uppercase text-black transition-all hover:bg-slate-200 hover:shadow-lg hover:shadow-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Explore Projects ({allProjectsCount})
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-xs font-semibold tracking-wider uppercase text-slate-200 transition-all hover:bg-white/10 hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Start Conversation
            </Link>
          </div>

          {/* Quick Pillars */}
          <div className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Full-Stack &amp; Desktop</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-sky-400 shrink-0" />
              <span>Next.js 16 &amp; Rust</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Type-Safe &amp; Validated</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-400 shrink-0" />
              <span>{allProjectsCount} Shipped Projects</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Marquee */}
      <section
        aria-label="Core technology stack"
        className="overflow-hidden border-y border-white/10 py-10 bg-black/60 backdrop-blur-md"
      >
        <div className="marquee-track space-x-14 px-6 text-xl sm:text-2xl font-bold uppercase tracking-wider text-slate-400 sm:px-8">
          {skills.concat(skills).map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              aria-hidden={index >= skills.length ? "true" : undefined}
              className="opacity-60 transition-opacity hover:opacity-100 whitespace-nowrap flex items-center gap-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Selected Featured Projects */}
      <section className="px-6 py-24 sm:px-8" id="projects">
        <div className="mx-auto max-w-[1200px] space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-slate-300">
                Selected Work
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Featured Case Studies
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-slate-200 transition-all hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              View All Archive ({allProjectsCount})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Featured Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={index < 3}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy Section */}
      <section className="bg-white/[0.02] border-y border-white/10 px-6 py-24 sm:px-8" id="about">
        <div className="mx-auto max-w-[1200px] grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-slate-300">
              The Engineering Approach
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Engineered for predictable scale, speed, and maintainability.
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Aljaffarsyah Labs combines full-stack TypeScript architectures
              (Next.js 16, PostgreSQL, Prisma, Redis, BullMQ) with native Rust
              &amp; Tauri desktop engines and automated browser pipelines. Every
              system is built with strict type safety, clear validation, and
              maintainable structure.
            </p>
            <div className="space-y-3 pt-2 text-sm text-slate-200">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Next.js 16 App Router, React 19 &amp; TypeScript</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Rust &amp; Tauri local-first desktop utilities</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>PostgreSQL, Prisma, Redis &amp; BullMQ job queues</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Docker containers &amp; Playwright automation pipelines</span>
              </div>
            </div>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded text-xs font-semibold uppercase tracking-wider text-white transition hover:text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
              >
                Learn More About The Lab
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="glass-card rounded-3xl border border-white/15 p-8 sm:p-10 space-y-6 shadow-2xl">
            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-400">
                Core Specializations
              </span>
              <h3 className="text-2xl font-bold text-white">
                Full-Stack Systems &amp; SaaS
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              From offline-first desktop utilities like File Converter
              (Konverter-exe-rust) to full-stack platforms like Lynkly and
              observability systems like APIWatch v2.0, our work spans SaaS,
              monitoring, web utilities, and civic data automation.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs text-slate-300">
              <div>
                <span className="block font-semibold text-white">Web Platform</span>
                Next.js 16, React 19, TypeScript
              </div>
              <div>
                <span className="block font-semibold text-white">Desktop &amp; Systems</span>
                Rust, Tauri, Zustand
              </div>
              <div>
                <span className="block font-semibold text-white">Data &amp; Queues</span>
                PostgreSQL, Prisma, Redis, BullMQ
              </div>
              <div>
                <span className="block font-semibold text-white">Infra &amp; Automation</span>
                Docker, Playwright, Caddy
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="px-6 py-24 sm:px-8" id="contact">
        <div className="mx-auto max-w-[1000px] rounded-[2.5rem] border border-white/15 bg-white/[0.04] p-12 sm:p-16 text-center shadow-2xl shadow-black/50 backdrop-blur-2xl space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-300">
              Start a Conversation
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Ready to ship your next high-performance product?
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-300">
              Let&apos;s discuss how we can turn your requirements into scalable
              software architectures with speed and precision.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-white px-10 py-4 text-xs font-semibold uppercase tracking-wider text-black transition-all hover:bg-slate-200 hover:shadow-xl hover:shadow-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Monitor,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { getPublishedProjects } from "@/lib/projects";
import type { PublicProjectCategory } from "@/types/project";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering philosophy, shipped system domains, and core technology stack behind Aljaffarsyah Labs.",
};

const principles = [
  {
    icon: Code2,
    title: "End-to-End Product Engineering",
    description:
      "Bridging resilient backend architecture with responsive, accessible interfaces—shipping complete systems from schema to UI without unnecessary bloat.",
  },
  {
    icon: Cpu,
    title: "Performance & Local-First Execution",
    description:
      "Leveraging Next.js App Router static generation, Redis/BullMQ background queues, and native Rust runtimes via Tauri 2 for fast, predictable execution.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Type Safety & Validation",
    description:
      "End-to-end TypeScript contracts paired with Zod schema validation, parameterized ORM queries, and server-enforced rate limiting.",
  },
  {
    icon: Layers,
    title: "Maintainable, Modular Systems",
    description:
      "Clear separation between UI, API/queue workers, and data layers so products remain straightforward to debug, deploy, and extend.",
  },
];

const domainMeta: Record<
  PublicProjectCategory,
  {
    icon: typeof Layers;
    summary: string;
  }
> = {
  "SaaS & Productivity": {
    icon: Layers,
    summary:
      "Multi-tenant web apps, shortlink analytics, personal finance trackers, AI content workflows, and booking platforms.",
  },
  "Monitoring & DevOps": {
    icon: Server,
    summary:
      "API & uptime observability, queue-backed webhook/order ingestion, and real-time telemetry dashboards.",
  },
  "Web Utility": {
    icon: Globe,
    summary:
      "Stateless, zero-database browser tools for transcript extraction, network speed benchmarking, and repository analytics.",
  },
  "Desktop & Utility": {
    icon: Monitor,
    summary:
      "Local-first, 100% offline desktop software built with Tauri 2 and Rust for private document processing.",
  },
  "GovTech & Data": {
    icon: Database,
    summary:
      "Automated public-sector data aggregation, media synchronization pipelines, and regional monitoring tools.",
  },
};

const techStackGroups = [
  {
    category: "Frontend & UI",
    items: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Recharts",
    ],
  },
  {
    category: "Backend & Queues",
    items: [
      "Node.js",
      "Hono",
      "Server Actions",
      "Redis",
      "BullMQ",
      "Zod",
    ],
  },
  {
    category: "Data & Desktop",
    items: [
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Tauri 2",
      "Rust",
    ],
  },
  {
    category: "Automation & Infra",
    items: [
      "Docker",
      "Playwright",
      "Sharp",
      "Caddy",
      "Vercel",
    ],
  },
];

export default function AboutPage() {
  const publishedProjects = getPublishedProjects();
  const totalProjects = publishedProjects.length;

  const domainEntries = (
    Object.keys(domainMeta) as PublicProjectCategory[]
  ).map((category) => {
    const matching = publishedProjects.filter((p) => p.category === category);
    return {
      category,
      count: matching.length,
      examples: matching.slice(0, 3).map((p) => p.title),
      ...domainMeta[category],
    };
  });

  return (
    <div className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none -z-10" />
      <div className="fixed top-0 left-[20%] h-[500px] w-[500px] blur-[120px] glow-accent pointer-events-none -z-10" />

      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-20">
        {/* Header / Intro */}
        <section className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-200">
            <Terminal className="h-3.5 w-3.5 text-slate-300" />
            <span>About the Lab</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl leading-[1.08]">
            Engineering digital products with precision.
          </h1>
          <p className="text-base sm:text-lg leading-8 text-slate-300">
            Aljaffarsyah Labs is an independent software engineering showcase
            featuring {totalProjects} shipped projects across SaaS platforms,
            API &amp; uptime monitoring, local-first Tauri 2 &amp; Rust desktop
            utilities, stateless web tools, and GovTech data automation.
          </p>
        </section>

        {/* Shipped Domains */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
              Shipped Scope ({totalProjects} Projects)
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              System Domains
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {domainEntries.map((domain) => {
              const Icon = domain.icon;
              return (
                <div
                  key={domain.category}
                  className="glass-card rounded-2xl border border-white/10 p-6 flex flex-col justify-between gap-5 hover:border-white/20 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex p-2.5 rounded-xl bg-white/5 text-white border border-white/10">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-slate-300 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                        {domain.count}{" "}
                        {domain.count === 1 ? "project" : "projects"}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      {domain.category}
                    </h3>
                    <p className="text-sm leading-6 text-slate-300">
                      {domain.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <p className="font-mono text-[11px] text-slate-400 truncate">
                      {domain.examples.join(" · ")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Philosophy & Approach */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
              How Systems Are Built
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Engineering Principles
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-card rounded-2xl border border-white/10 p-8 space-y-4 hover:border-white/20 transition-colors"
                >
                  <div className="inline-flex p-3 rounded-xl bg-white/5 text-white border border-white/10">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Technical Competencies */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
              Stack &amp; Capabilities
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Core Technologies
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {techStackGroups.map((group) => (
              <div
                key={group.category}
                className="glass-card rounded-2xl border border-white/10 p-6 space-y-4"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200 border-b border-white/10 pb-3">
                  {group.category}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-300 font-mono">
                  {group.items.map((tech) => (
                    <li key={tech} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="glass-card rounded-[2rem] border border-white/10 p-10 sm:p-14 text-center space-y-6">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Interested in collaborating?
          </h2>
          <p className="mx-auto max-w-xl text-base text-slate-300">
            Explore all {totalProjects} shipped case studies or reach out to
            discuss your software requirements and system architecture.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Explore Projects ({totalProjects})
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-100 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Contact Me
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

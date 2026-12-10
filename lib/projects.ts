import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "proj-01",
    slug: "file-converter-rust",
    order: 1,
    numberLabel: "01",
    title: "File Converter (Konverter-exe-rust)",
    tagline: "Convert & Manage Documents Locally — 100% Offline & Private",
    category: "Desktop & Utility",
    description:
      "Cross-platform desktop utility built with Tauri and Rust to convert, merge, split, and compress documents and images locally without uploading sensitive files.",
    overview:
      "File Converter (Konverter-exe-rust) is a local-first desktop application powered by Tauri and a native Rust backend. It enables users to convert, merge, split, and compress documents and images entirely offline while keeping original source files untouched.",
    problem:
      "Online document converters require uploading confidential files to third-party servers, introduce file size limits, and depend on constant internet connectivity.",
    solution:
      "Built a native Rust conversion engine wrapped in a modern Tauri desktop shell with React, TypeScript, and Zustand, processing documents non-destructively on the user's machine.",
    highlights: [
      "Local document utilities: Word to PDF, Image to PDF, Merge PDF, Split PDF, PDF to Word, PDF to Image, Compress PDF, and Excel to PDF",
      "100% offline processing with native Rust engine so original files remain unmodified (non-destructive)",
      "Modern desktop interface with sidebar navigation, All Tools view, Workspace, and Settings",
    ],
    tags: ["Tauri", "Rust", "React", "TypeScript", "Tailwind CSS", "Zustand"],
    heroImage: {
      src: "/images/projects/1-Konverter-exe-rust.png",
      alt: "File Converter desktop application interface showing local document conversion tools",
    },
    techStack: [
      {
        title: "Desktop & Backend",
        items: ["Tauri", "Rust"],
      },
      {
        title: "Frontend & State",
        items: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Zustand"],
      },
    ],
    featured: true,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-03T00:00:00.000Z",
  },
  {
    id: "proj-02",
    slug: "transscipt-yt",
    order: 2,
    numberLabel: "02",
    title: "transscipt-yt",
    tagline: "YouTube Transcript & Subtitle Converter",
    category: "Web Utility",
    description:
      "Fast, privacy-friendly web app to extract, read, copy, and download clean transcripts and subtitles from YouTube videos instantly without login or database storage.",
    overview:
      "transscipt-yt is a stateless, zero-database web utility built for researchers, students, and creators to extract clean YouTube transcripts and subtitles on demand.",
    problem:
      "Extracting clean transcripts from YouTube videos often requires bloated browser extensions, forced sign-ups, or manual copying from cramped player sidebars.",
    solution:
      "Developed a stateless Next.js 16 application using youtube-transcript and Base UI / shadcn/ui that parses standard, short, and Shorts URLs in milliseconds without persisting user history.",
    highlights: [
      "Supports standard YouTube links, short links (youtu.be), and YouTube Shorts",
      "Extracts subtitles and timedtext in milliseconds without downloading audio or video",
      "Stateless, zero-DB architecture that never stores user history or transcripts",
    ],
    tags: ["Next.js 16", "React", "TypeScript", "Tailwind CSS v4", "youtube-transcript"],
    heroImage: {
      src: "/images/projects/2-Transcript-yt.png",
      alt: "transscipt-yt web utility interface for extracting YouTube transcripts",
    },
    techStack: [
      {
        title: "Framework & UI",
        items: ["Next.js 16", "React", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Base UI"],
      },
      {
        title: "Extraction",
        items: ["youtube-transcript"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-03T00:00:00.000Z",
  },
  {
    id: "proj-03",
    slug: "test-net",
    order: 3,
    numberLabel: "03",
    title: "test-net",
    tagline: "Internet Speed & Quality Connection Benchmark",
    category: "Web Utility",
    description:
      "Privacy-first public web benchmark to measure real internet speed and connection quality directly from the browser without ads, trackers, or account registration.",
    overview:
      "test-net separates a clean Next.js App Router interface from a dedicated LibreSpeed bandwidth data plane to run accurate, ad-free connection benchmarks.",
    problem:
      "Many public speed test sites are cluttered with intrusive ads, third-party trackers, and opaque measurement methods.",
    solution:
      "Built a clean Next.js 16 UI backed by a dedicated LibreSpeed server measuring real byte-stream transfers, HTTP Round-Trip Time (RTT), and RFC 3550 jitter stability.",
    highlights: [
      "Real measurement based on actual byte-stream transfers without simulation",
      "Decoupled architecture between UI (Next.js App Router) and bandwidth data plane (Dedicated LibreSpeed Server)",
      "Scientific methodology: HTTP RTT latency, RFC 3550 jitter variation, and concurrent multi-stream transfers",
    ],
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "LibreSpeed"],
    heroImage: {
      src: "/images/projects/3-Test-net.png",
      alt: "test-net internet speed and connection quality benchmark interface",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Base UI"],
      },
      {
        title: "Benchmark Engine",
        items: ["LibreSpeed"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-03T00:00:00.000Z",
  },
  {
    id: "proj-04",
    slug: "habit-tracker",
    order: 4,
    numberLabel: "04",
    title: "Habit Tracker",
    tagline: "Personal Habit & Journal Tracking App",
    category: "SaaS & Productivity",
    description:
      "Web application for daily habit tracking and personal journaling with user authentication, Prisma persistence, and AI-assisted productivity insights.",
    overview:
      "Habit Tracker helps individuals build consistent daily routines by combining structured habit checklists, personal journal entries, and OpenAI-powered habit insights.",
    problem:
      "Simple checklist apps lack reflective journaling and personalized feedback on why habits stick or slip over time.",
    solution:
      "Implemented a full-stack Next.js 16 and React 19 application with NextAuth authentication, Prisma ORM data persistence, and OpenAI integration for habit insights.",
    highlights: [
      "Daily habit list management (/habits) and structured journal entries",
      "OpenAI integration for personalized productivity insights and NextAuth authentication",
      "Structured relational persistence powered by Prisma ORM",
    ],
    tags: ["Next.js 16", "React 19", "Prisma", "NextAuth", "OpenAI"],
    heroImage: {
      src: "/images/projects/4-habit-tracker.png",
      alt: "Habit Tracker daily habits and personal journal interface",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"],
      },
      {
        title: "Backend & AI",
        items: ["Prisma", "NextAuth", "OpenAI SDK"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-12-10T00:00:00.000Z",
  },
  {
    id: "proj-05",
    slug: "lynkly",
    order: 5,
    numberLabel: "05",
    title: "Lynkly (Shortlink-Lynkly)",
    tagline: "Shorten Links Smarter",
    category: "SaaS & Productivity",
    description:
      "Modern URL shortener platform featuring click analytics, fast redirects, and branded link management for individuals and teams.",
    overview:
      "Lynkly provides a clean dashboard to create custom shortlinks, track click performance, and manage branded links backed by a dedicated Hono + Prisma API layer.",
    problem:
      "Teams and creators need fast, reliable custom shortlinks with clear click analytics without relying on expensive enterprise link suites.",
    solution:
      "Architected a Next.js 16 + React 19 frontend integrated with Clerk authentication, Zustand state management, Supabase, and a decoupled Hono + Prisma backend API.",
    highlights: [
      "Custom shortlink creation and management (/[slug]) via dashboard",
      "Structured click analytics and link performance tracking",
      "Clerk user authentication paired with a separate Hono + Prisma API backend",
    ],
    tags: ["Next.js 16", "React 19", "Clerk", "Supabase", "Hono", "Prisma"],
    heroImage: {
      src: "/images/projects/5-Shortlink-Lynkly.png",
      alt: "Lynkly URL shortener and link analytics dashboard",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Zustand"],
      },
      {
        title: "Backend & Data",
        items: ["Hono", "Prisma", "Supabase", "Clerk", "Zod"],
      },
    ],
    featured: true,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-12-10T00:00:00.000Z",
  },
  {
    id: "proj-06",
    slug: "moneytrack",
    order: 6,
    numberLabel: "06",
    title: "MoneyTrack",
    tagline: "Executive Wealth & Personal Finance Platform",
    category: "SaaS & Productivity",
    description:
      "Executive-styled personal finance and multi-account wealth management platform processing all monetary calculations in integer Rupiah arithmetic without floating-point errors.",
    overview:
      "MoneyTrack delivers multi-account personal finance tracking with strict multi-tenant isolation, exact integer Rupiah calculations, and executive cashflow visualizations.",
    problem:
      "Standard JavaScript floating-point math introduces rounding inaccuracies in financial ledgers, while many finance apps lack clean multi-account executive clarity.",
    solution:
      "Built a PostgreSQL + Prisma + NextAuth application using integer/BigInt Rupiah arithmetic to eliminate IEEE-754 distortion, paired with Recharts cashflow visualizations.",
    highlights: [
      "Strict per-user multi-tenant data isolation via NextAuth JWT sessions",
      "Exact financial arithmetic in integer Rupiah (BigInt/integer) avoiding IEEE-754 distortion",
      "Executive account cards and monthly cashflow trend charts (Area & Bar charts)",
    ],
    tags: ["Next.js 16", "PostgreSQL", "Prisma", "NextAuth", "Recharts"],
    heroImage: {
      src: "/images/projects/6-MoneyTrack.png",
      alt: "MoneyTrack executive wealth and personal finance dashboard",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "TypeScript", "Tailwind CSS", "shadcn/ui", "Recharts", "Zustand"],
      },
      {
        title: "Backend & Database",
        items: ["PostgreSQL", "Prisma", "NextAuth"],
      },
    ],
    featured: true,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-08T00:00:00.000Z",
  },
  {
    id: "proj-07",
    slug: "uptimewatch",
    order: 7,
    numberLabel: "07",
    title: "UptimeWatch",
    tagline: "Modern, Self-Hosted Uptime & SSL Certificate Monitoring Platform",
    category: "Monitoring & DevOps",
    description:
      "Self-hosted website reliability and SSL certificate monitoring platform with an autonomous background worker daemon for 24/7 service checks.",
    overview:
      "UptimeWatch monitors HTTP uptime, response latency, and SSL certificate expiration around the clock, sending automated incident notifications via Resend.",
    problem:
      "Teams hosting internal or client services need affordable, self-hosted uptime and SSL monitoring without vendor lock-in.",
    solution:
      "Engineered a modular Next.js 16 + PostgreSQL + Prisma platform with Better Auth, an autonomous background worker daemon, Resend email alerts, and Docker deployment support.",
    highlights: [
      "Periodic HTTP uptime, response latency, and SSL certificate expiration monitoring",
      "Automated email incident notifications powered by Resend",
      "Modular architecture with a separate background worker and Docker readiness",
    ],
    tags: ["Next.js 16", "PostgreSQL", "Prisma", "Better Auth", "Resend", "Docker"],
    heroImage: {
      src: "/images/projects/7-Uptimewatch.png",
      alt: "UptimeWatch self-hosted uptime and SSL monitoring dashboard",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Recharts"],
      },
      {
        title: "Backend & Infra",
        items: ["PostgreSQL", "Prisma", "Better Auth", "Resend", "Docker"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-03T00:00:00.000Z",
  },
  {
    id: "proj-08",
    slug: "povertywatch",
    order: 8,
    numberLabel: "08",
    title: "PovertyWatch",
    tagline: "Platform Pemantauan Kemiskinan & Fenomena Sosial Ekonomi Kota Medan",
    category: "GovTech & Data",
    description:
      "Modular Monolith application that automatically aggregates, normalizes, filters, and classifies local Medan online news articles to map socio-economic and poverty issues.",
    overview:
      "PovertyWatch automates socio-economic issue tracking across Medan by scraping local media feeds, classifying articles into 8 poverty categories, and mapping them by district and sub-district.",
    problem:
      "Local socio-economic reporting is scattered across dozens of regional news outlets, making systematic policy research and trend monitoring slow and manual.",
    solution:
      "Built a scheduled aggregation pipeline using node-cron, Cheerio, and rss-parser backed by PostgreSQL and Prisma, complete with Excel (xlsx) and PDF (pdfkit) dataset exports.",
    highlights: [
      "Scheduled automated news scraping and aggregation (node-cron, Cheerio, RSS Parser)",
      "Real-time statistics dashboard, 8 poverty issue category charts, and district/sub-district mapping",
      "Structured dataset export to Excel (xlsx) and PDF (pdfkit) for research and policy advocacy",
    ],
    tags: ["Next.js 16", "PostgreSQL", "Prisma", "Cheerio", "node-cron"],
    heroImage: {
      src: "/images/projects/8-PovertyWatch.png",
      alt: "PovertyWatch socio-economic and poverty analytics dashboard for Medan",
    },
    techStack: [
      {
        title: "Frontend & Data",
        items: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "PostgreSQL", "Prisma"],
      },
      {
        title: "Ingestion & Logging",
        items: ["Cheerio", "rss-parser", "node-cron", "Pino"],
      },
    ],
    featured: true,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-08T00:00:00.000Z",
  },
  {
    id: "proj-10",
    slug: "repometrics",
    order: 10,
    numberLabel: "10",
    title: "RepoMetrics",
    tagline: "Visual Analytics for GitHub",
    category: "Web Utility",
    description:
      "Instant visual analytics dashboard for public GitHub users and repositories built on a Zero Database & 100% Stateless architecture.",
    overview:
      "RepoMetrics analyzes public GitHub profiles and repositories on the fly via GitHub REST API v3, rendering commit trends, Pull Request statuses, Stars, Forks, and language breakdowns.",
    problem:
      "Inspecting repository health and contributor trends across GitHub profiles often requires switching between multiple tabs or setting up heavy analytics tools.",
    solution:
      "Designed a stateless Next.js 16 + React 19 dashboard with 5–15 minute server-side caching, server-isolated API tokens, Zod validation, and CSV formula injection protection.",
    highlights: [
      "On-the-fly GitHub user and repository analysis via GitHub REST API v3",
      "Visualizations for repository metrics, commit trends, PR status, Stars & Forks, and language distribution",
      "5–15 minute server-side caching, server-isolated tokens, and CSV formula injection protection",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "Recharts", "GitHub API v3"],
    heroImage: {
      src: "/images/projects/10-RepoMetrics.png",
      alt: "RepoMetrics GitHub visual analytics dashboard",
    },
    techStack: [
      {
        title: "Frontend & Charts",
        items: ["Next.js 16", "React 19", "TypeScript Strict", "Tailwind CSS v4", "Recharts", "shadcn/ui"],
      },
      {
        title: "API & Validation",
        items: ["GitHub API v3", "Zod"],
      },
    ],
    featured: true,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-04T00:00:00.000Z",
  },
  {
    id: "proj-11",
    slug: "contentpilot",
    order: 11,
    numberLabel: "11",
    title: "ContentPilot",
    tagline: "Plan Smarter. Create Better. Publish Consistently.",
    category: "SaaS & Productivity",
    description:
      "Social Media Content Planning SaaS combining idea management, an AI-powered caption generator, and a visual content calendar in one dashboard.",
    overview:
      "ContentPilot streamlines social media workflows by uniting content ideation, OpenAI-assisted caption and hashtag generation, and cross-channel scheduling.",
    problem:
      "Creators and marketing teams juggle scattered notes, separate AI chat windows, and static spreadsheets to plan consistent social posts.",
    solution:
      "Built an integrated Next.js 16 workspace with NextAuth authentication, Prisma persistence, OpenAI caption generation, Zustand state, and dark/light theme support.",
    highlights: [
      "Automated caption and hashtag generator powered by OpenAI",
      "Interactive visual content calendar for cross-channel scheduling",
      "Dark and light theme support with modern shadcn/ui design and NextAuth",
    ],
    tags: ["Next.js 16", "Prisma", "NextAuth", "OpenAI", "Zustand"],
    heroImage: {
      src: "/images/projects/11-ContentPilot.png",
      alt: "ContentPilot social media content planning dashboard",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Zustand"],
      },
      {
        title: "Backend & AI",
        items: ["Prisma", "NextAuth", "OpenAI SDK"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-09T00:00:00.000Z",
  },
  {
    id: "proj-12",
    slug: "bookease",
    order: 12,
    numberLabel: "12",
    title: "BookEase",
    tagline: "Online Appointment & Booking SaaS Platform",
    category: "SaaS & Productivity",
    description:
      "Online appointment and booking SaaS platform for service businesses in Indonesia (barbershops, salons, clinics, photo studios, consultants) to replace manual scheduling.",
    overview:
      "BookEase provides service businesses with public self-booking pages (/book/[slug]), flexible staff allocation, atomic double-booking prevention, and subscription billing workflows.",
    problem:
      "Local service businesses rely on manual chat and paper logs for appointments, leading to scheduling conflicts and missed reminders.",
    solution:
      "Developed a PostgreSQL + Prisma SaaS platform with atomic database constraints to prevent double booking, Resend email notifications, 14-day trials, and sandbox payment integration.",
    highlights: [
      "Public self-booking pages (/book/[slug]) with flexible staff allocation",
      "Atomic double-booking prevention enforced at the database layer",
      "14-day SaaS trial workflow, Resend email notifications, and sandbox payments (QRIS, VA, Credit Card)",
    ],
    tags: ["Next.js 16", "React 19", "PostgreSQL", "Prisma", "Resend"],
    heroImage: {
      src: "/images/projects/12-BookEase.png",
      alt: "BookEase online appointment and booking SaaS interface",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Base UI", "Zustand"],
      },
      {
        title: "Backend & Email",
        items: ["PostgreSQL", "Prisma", "Resend"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-10T00:00:00.000Z",
  },
  {
    id: "proj-13",
    slug: "rssfusion",
    order: 13,
    numberLabel: "13",
    title: "RSSFusion",
    tagline: "Information Intelligence Platform",
    category: "SaaS & Productivity",
    description:
      "Enterprise-grade Information Intelligence and RSS aggregator MicroSaaS to consolidate feeds, filter noise with real-time keyword monitoring, and surface trends.",
    overview:
      "RSSFusion transforms raw RSS feeds into an intelligence workspace with auto-discovery, distraction-free reading, multi-format exports, and production-grade SSRF and Redis rate limiting.",
    problem:
      "Tracking dozens of industry blogs and news feeds manually causes information overload and exposes naive feed fetchers to SSRF vulnerabilities.",
    solution:
      "Built on Next.js 16, Supabase (PostgreSQL + Auth), and Redis with feed auto-discovery, bulk actions, SSRF protection, encrypted backups, and Docker packaging.",
    highlights: [
      "Feed management with auto-discovery, advanced filtering/sorting, and bulk actions",
      "Distraction-free reader mode and multi-format content export",
      "SSRF protection, Redis caching & rate-limiting, quotas, observability, and encrypted backups",
    ],
    tags: ["Next.js 16", "Supabase", "Redis", "rss-parser", "Docker"],
    heroImage: {
      src: "/images/projects/13-RSSFussion.png",
      alt: "RSSFusion information intelligence and RSS aggregator dashboard",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "TypeScript", "Tailwind CSS v4"],
      },
      {
        title: "Backend & Infra",
        items: ["Supabase", "Redis", "rss-parser", "Docker"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-06T00:00:00.000Z",
  },
  {
    id: "proj-14",
    slug: "orderinbox",
    order: 14,
    numberLabel: "14",
    title: "OrderInbox",
    tagline: "Developer-Grade API Monitoring & Uptime Alerts",
    category: "Monitoring & DevOps",
    description:
      "Modular Monolith API monitoring platform with a dedicated background worker to track endpoint availability, latency metrics, and incident alerts.",
    overview:
      "OrderInbox schedules automated API endpoint checks via BullMQ and Redis, visualizing uptime and latency trends while dispatching email alerts on failures.",
    problem:
      "Unmonitored API endpoints fail silently in production, delaying incident response until end users report outages.",
    solution:
      "Implemented a Next.js 16 + PostgreSQL + Prisma platform with a separate BullMQ/Redis worker queue, Better Auth, Recharts telemetry, Nodemailer alerts, and Docker Compose.",
    highlights: [
      "Automated API endpoint check scheduling using BullMQ & Redis queues",
      "Latency and uptime status visualization powered by Recharts",
      "Email incident notifications (Nodemailer) and Better Auth authentication",
    ],
    tags: ["Next.js 16", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Better Auth"],
    heroImage: {
      src: "/images/projects/14-OrderInbox.png",
      alt: "OrderInbox developer-grade API monitoring and uptime alerts dashboard",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "TypeScript", "Recharts"],
      },
      {
        title: "Backend & Queue",
        items: ["PostgreSQL", "Prisma", "Redis", "BullMQ", "Better Auth", "Docker Compose"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-18T00:00:00.000Z",
  },
  {
    id: "proj-15",
    slug: "apiwatch",
    order: 15,
    numberLabel: "15",
    title: "APIWatch",
    tagline: "Automated API Monitoring & Health Alerts",
    category: "Monitoring & DevOps",
    description:
      "API monitoring platform for developers, DevOps, and SREs to monitor HTTP APIs, microservices, and webhooks with multi-assertion validation and layered network security.",
    overview:
      "APIWatch delivers millisecond-precision uptime tracking and multi-assertion response validation, dispatching instant alerts through Email and Webhooks via BullMQ workers.",
    problem:
      "Simple HTTP 200 ping checks miss broken JSON payloads, while naive webhook/URL probers are vulnerable to SSRF and DNS rebinding attacks.",
    solution:
      "Engineered multi-assertion response checks with strict network security (SSRF, DNS rebinding, and IDOR protection) on Next.js 16, PostgreSQL, Prisma, Redis, and BullMQ.",
    highlights: [
      "Millisecond-precision uptime tracking and multi-assertion API response validation",
      "Instant Email and Webhook alerting driven by BullMQ worker engines",
      "Strict network security with SSRF, DNS rebinding, and IDOR protections",
    ],
    tags: ["Next.js 16", "React 19", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
    heroImage: {
      src: "/images/projects/15-APIWatch.png",
      alt: "APIWatch automated API monitoring and health alerts platform",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "Recharts"],
      },
      {
        title: "Backend & Security",
        items: ["PostgreSQL", "Prisma", "Redis", "BullMQ", "Better Auth", "Docker"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-11-07T00:00:00.000Z",
  },
  {
    id: "proj-15b",
    slug: "apiwatch-v2",
    order: 16,
    numberLabel: "15b",
    title: "APIWatch v2.0",
    tagline: "Enterprise Real-Time API Monitoring Platform (v2.0 Hardened)",
    category: "Monitoring & DevOps",
    description:
      "Hardened v2.0 evolution of APIWatch featuring Zero-Trust SSRF Guard (IP pinning), deep assertions, public status boards, and Prometheus APM observability.",
    overview:
      "APIWatch v2.0 upgrades the monitoring engine with scheduled HTTP/HTTPS probe workers using IP pinning and SSL/TLS verification, automated incident lifecycles, and Caddy 2 production proxying.",
    problem:
      "Production SRE teams require hardened zero-trust probing, public status communication boards, and Prometheus-compatible APM metrics in one unified stack.",
    solution:
      "Hardened the probe worker with IP pinning and deep assertions, added real-time public status boards and Free/Pro SaaS tiers, and integrated Prometheus APM with Caddy 2.",
    highlights: [
      "Scheduled HTTP/HTTPS probe workers with Zero-Trust IP pinning and SSL/TLS verification",
      "Automated incident lifecycle management, real-time public status boards, and SaaS tiers (Free/Pro)",
      "Prometheus APM observability and Caddy 2 reverse proxy for production deployment",
    ],
    tags: ["Next.js 16", "React 19", "PostgreSQL", "Redis", "BullMQ", "Caddy 2"],
    heroImage: {
      src: "/images/projects/15-APIWatch2.png",
      alt: "APIWatch v2.0 enterprise real-time API monitoring platform",
      caption: "APIWatch v2.0 Hardened Dashboard & Public Status Overview",
    },
    gallery: [
      {
        src: "/images/projects/15-APIWatch2.png",
        alt: "APIWatch v2.0 enterprise real-time API monitoring platform",
        caption: "v2.0 Hardened Enterprise Monitoring & Public Status Board",
      },
      {
        src: "/images/projects/15-APIWatch.png",
        alt: "APIWatch v1.0 baseline automated API monitoring interface",
        caption: "v1.0 Baseline Automated API Monitoring & Health Alerts",
      },
    ],
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Recharts"],
      },
      {
        title: "Backend & Observability",
        items: ["PostgreSQL", "Prisma", "Redis", "BullMQ", "Caddy 2", "Prometheus"],
      },
    ],
    featured: true,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-12-10T00:00:00.000Z",
  },
  {
    id: "proj-16",
    slug: "bps-sitaro-content-sync",
    order: 17,
    numberLabel: "16",
    title: "BPS Sitaro Content Sync",
    tagline: "Auto-Update Berita Web BPS Kabupaten Kepulauan Sitaro",
    category: "GovTech & Data",
    description:
      "Two-stage automated content synchronization app for BPS Kabupaten Kepulauan Sitaro that fetches official @bps_sitaro Instagram posts, converts media, and publishes to the BPS Web portal.",
    overview:
      "BPS Sitaro Content Sync streamlines public information publishing for BPS Kabupaten Kepulauan Siau Tagulandang Biaro (Sitaro) by automating Instagram ingestion, image standardization, editorial curation, and web portal publishing.",
    problem:
      "Publishing official statistical news consistently across both Instagram and the government web portal required repetitive manual downloading, resizing, and re-uploading.",
    solution:
      "Built a two-stage pipeline with Playwright ingestion, Sharp .jpg standardization, caption parsing, SEMI_AUTO (/upload-queue) and FULL_AUTO modes, and idempotent SQLite + Prisma 7 scheduling via node-cron.",
    highlights: [
      "Two-stage pipeline: automated Instagram fetching via Playwright, .jpg conversion via Sharp, and caption parsing",
      "Supports both SEMI_AUTO editorial curation (/upload-queue) and FULL_AUTO publishing modes",
      "Scheduled execution via node-cron with idempotent, auditable SQLite + Prisma 7 storage",
    ],
    tags: ["Next.js 16", "React 19", "Prisma 7", "Playwright", "Sharp", "node-cron"],
    heroImage: {
      src: "/images/projects/16-AutoUpdateBeritaWebBPS.png",
      alt: "BPS Sitaro Content Sync login and editorial automation portal",
    },
    techStack: [
      {
        title: "Frontend",
        items: ["Next.js 16", "React 19", "TypeScript", "shadcn/ui"],
      },
      {
        title: "Automation & Storage",
        items: ["Playwright", "Sharp", "node-cron", "Prisma 7 (SQLite)", "better-sqlite3"],
      },
    ],
    featured: false,
    published: true,
    createdAt: "2026-11-01T00:00:00.000Z",
    updatedAt: "2026-12-10T00:00:00.000Z",
  },
];

// Verify integrity at initialization time
const slugs = new Set<string>();
for (const p of projects) {
  if (slugs.has(p.slug)) {
    throw new Error(`Duplicate project slug detected: "${p.slug}"`);
  }
  if (!p.heroImage?.src) {
    throw new Error(`Missing heroImage.src on project "${p.slug}"`);
  }
  slugs.add(p.slug);
}

/**
 * Get all published projects sorted by order.
 */
export function getPublishedProjects(): Project[] {
  return projects
    .filter((project) => project.published)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

/**
 * Get featured projects for homepage showcase.
 */
export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((project) => project.featured);
}

/**
 * Get a specific published project by slug.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.published && project.slug === slug);
}

/**
 * Get all valid published slugs for static generation.
 */
export function getAllPublishedProjectSlugs(): string[] {
  return getPublishedProjects().map((project) => project.slug);
}

/**
 * Legacy alias for backwards compatibility.
 */
export function getAllProjects(): Project[] {
  return getPublishedProjects();
}

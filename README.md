# Aljaffarsyah Labs — Public Portfolio

Engineering-led public portfolio showcasing **16 shipped software projects** across SaaS platforms, API & uptime monitoring, stateless web utilities, offline-first Rust/Tauri desktop tools, and GovTech data automation.

## Tech Stack

- **Framework:** Next.js 16.2.9 (App Router, Turbopack, Static Site Generation)
- **UI & Styling:** React 19, TypeScript (Strict), Tailwind CSS v4, shadcn/ui, Lucide Icons
- **Theming & Visuals:** Dual Light & Dark modes (`next-themes`) with multi-color gradient accents and animated abstract flowing SVG background (`AnimatedLinesBackground`)
- **Typography:** Inter (Sans) & JetBrains Mono (Monospace) via `next/font/google`
- **Validation & Security:** Zod, Server Actions, Honeypot anti-spam, IP sliding-window rate limiter, CSP/HSTS security headers, Resend (optional)

## Key Features

- **100% Public Portfolio:** Instant access to all 16 case studies without login walls or database overhead.
- **Interactive Catalog (`/projects`):** Real-time search (`/` shortcut), 5 category filters with counts, quick stack tags, sorting (`Order 01–16`, `Featured First`, `Title A–Z`), and URL query synchronization.
- **Case Study Detail (`/projects/[slug]`):** Static SSG pages with local screenshot showcase, multi-screenshot lightbox (`ArrowLeft`/`ArrowRight`), related projects, copy/Web Share button, print styles, and sequential Previous/Next navigation.
- **Quick Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-navigable quick jump to any of the 16 projects, pages, or Light/Dark theme switcher (accessible on desktop and mobile).
- **SEO & Machine-Readable Discovery:** Programmatic `sitemap.xml`, `robots.txt`, dynamic OpenGraph images (`/opengraph-image` & per-project `/projects/[slug]/opengraph-image`), branded icons, `manifest.webmanifest`, JSON-LD structured data, `/llms.txt`, and `/projects.json`.

## Project Structure

```text
├── .github/workflows/ci.yml   # Automated CI (lint, typecheck, test, build)
├── app/
│   ├── about/                 # Engineering philosophy & stack overview
│   ├── actions/               # Server Actions (contact form delivery)
│   ├── api/health/            # Lightweight uptime health endpoint
│   ├── contact/               # Public inquiry form + privacy notice
│   ├── llms.txt/              # Static plain-text AI/LLM project index
│   ├── projects/              # Catalog (/projects) & SSG detail (/projects/[slug])
│   ├── projects.json/         # Static JSON feed of all 16 projects
│   ├── layout.tsx             # Root layout, ThemeProvider, Navbar, Footer, AnimatedLinesBackground
│   ├── globals.css            # Light/Dark multi-color tokens, gradients, print & motion rules
│   ├── opengraph-image.tsx    # Root OpenGraph image
│   ├── icon.tsx / apple-icon.tsx / manifest.ts
│   ├── robots.ts / sitemap.ts
│   └── error.tsx / not-found.tsx
├── components/
│   ├── contact/               # ContactForm, CopyEmailButton
│   ├── layout/                # Navbar, Footer
│   ├── project/               # ProjectCard, ProjectsCatalogClient, ScreenshotLightbox, ShareProjectButton, TechBadge
│   ├── shared/                # AnimatedLinesBackground, CommandPalette, ScrollToTop, ThemeProvider, ThemeToggle
│   └── ui/                    # shadcn/ui primitives
├── docs/
│   ├── DEPLOYMENT_CHECKLIST.md
│   ├── PORTFOLIO_PROJECTS.md
│   ├── PRD_AND_PLAYBOOK.md
│   └── TODO.md
├── lib/
│   ├── data/projects.ts       # Canonical 16-project dataset
│   ├── validations/contact.ts # Zod schema for contact inquiries
│   ├── projects.ts            # Project query helpers & integrity checks
│   ├── rate-limit.ts          # Sliding-window IP rate limiter
│   └── utils.ts
├── public/images/projects/    # Local PNG screenshots for all 16 projects
├── tests/
│   └── portfolio.test.ts      # Automated verification suite (12 scenarios)
└── types/
    └── project.ts             # TypeScript definitions
```

## Local Development

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

## Documentation

- [docs/PRD_AND_PLAYBOOK.md](docs/PRD_AND_PLAYBOOK.md) — Product requirements and sequential development playbook
- [docs/PORTFOLIO_PROJECTS.md](docs/PORTFOLIO_PROJECTS.md) — Summary inventory of all 16 portfolio projects
- [docs/DEPLOYMENT_CHECKLIST.md](docs/DEPLOYMENT_CHECKLIST.md) — Vercel environment variables, smoke-test checklist, and rollback plan
- [docs/TODO.md](docs/TODO.md) — Prioritized backlog and owner launch tasks

# Aljaffarsyah Labs — Public Portfolio

Engineering-led public portfolio showcasing **16 shipped software projects** across SaaS platforms, API & uptime monitoring, stateless web utilities, offline-first Rust/Tauri desktop tools, and GovTech data automation.

## Tech Stack

- **Framework:** Next.js 16.2.9 (App Router, Turbopack, Static Site Generation)
- **UI & Styling:** React 19, TypeScript (Strict), Tailwind CSS v4, shadcn/ui, Lucide Icons
- **Theming:** Dual Light & Dark modes (`next-themes`) with multi-color gradient accents
- **Typography:** Inter (Sans) & JetBrains Mono (Monospace) via `next/font/google`
- **Validation & Contact:** Zod, Server Actions, Honeypot anti-spam, IP rate limiting, Resend (optional)

## Key Features

- **100% Public Portfolio:** Instant access to all 16 case studies without login walls or database overhead.
- **Interactive Catalog (`/projects`):** Real-time search, 5 category filters with counts, quick stack tags, sorting (`Order 01–16`, `Featured First`, `Title A–Z`), and URL query synchronization.
- **Case Study Detail (`/projects/[slug]`):** Static SSG pages with local screenshot showcase, click-to-zoom lightbox, multi-screenshot gallery support, copy-link sharing, and sequential Previous/Next navigation.
- **Quick Command Palette (`Ctrl+K` / `Cmd+K`):** Jump directly to any of the 16 projects, pages, or toggle Light/Dark theme.
- **SEO & Accessibility:** Programmatic `sitemap.xml`, `robots.txt`, dynamic OpenGraph image (`/opengraph-image`), branded icons, `manifest.webmanifest`, JSON-LD structured data, canonical URLs, and keyboard focus rings.

## Local Development

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```powershell
npm run lint
npx tsc --noEmit
npx tsx tests/phase9.test.ts
npm run build
```

## Documentation

- [PRD_AND_PLAYBOOK.md](PRD_AND_PLAYBOOK.md) — Product requirements and sequential development playbook
- [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) — Vercel environment variables, smoke-test checklist, and rollback plan
- [TODO.md](TODO.md) — Prioritized backlog and owner launch tasks

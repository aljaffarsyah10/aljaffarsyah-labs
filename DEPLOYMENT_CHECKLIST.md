# Deployment & Public Launch Checklist — Aljaffarsyah Labs

This checklist documents production readiness for deploying **Aljaffarsyah Labs** (`aljaffarsyah-labs`) to Vercel, required environment variables, post-deploy smoke tests, and rollback procedures.

---

## 1. Pre-Deploy Production Readiness Audit

- **Framework & Build:** Next.js `16.2.9` (Turbopack) with `package.json` scripts (`dev`, `build`, `start`, `lint`) and clean `next.config.ts`.
- **No Real Secrets in Repo:** Only `.env.example` exists in the repository root; `.env*` is ignored in `.gitignore`, and no API keys or credentials are hardcoded in `app/` or `lib/`.
- **Static Assets:** All 16 project PNG screenshots are stored locally under `public/images/projects/` and verified on disk.
- **SEO & Crawling:**
  - `app/sitemap.ts` generates 20 canonical URLs (4 static routes + 16 published project routes).
  - `app/robots.ts` allows `/` and disallows `/api/`, referencing `${NEXT_PUBLIC_SITE_URL}/sitemap.xml`.
  - `app/layout.tsx` configures `metadataBase`, OpenGraph, Twitter card metadata, and `robots` directives.

### Verified Build & SSG Route Output (`npm run build`)

All 25 static/SSG targets compile and prerender cleanly:

- **Static (`○`) Routes:**
  - `/`
  - `/projects`
  - `/about`
  - `/contact`
  - `/sitemap.xml`
  - `/robots.txt`
  - `/_not-found`
- **SSG (`●`) Project Detail Routes (`/projects/[slug]` — 16 routes):**
  1. `/projects/file-converter-rust`
  2. `/projects/transscipt-yt`
  3. `/projects/test-net`
  4. `/projects/habit-tracker`
  5. `/projects/lynkly`
  6. `/projects/moneytrack`
  7. `/projects/uptimewatch`
  8. `/projects/povertywatch`
  9. `/projects/repometrics`
  10. `/projects/contentpilot`
  11. `/projects/bookease`
  12. `/projects/rssfusion`
  13. `/projects/orderinbox`
  14. `/projects/apiwatch`
  15. `/projects/apiwatch-v2`
  16. `/projects/bps-sitaro-content-sync`

---

## 2. Required Vercel Environment Variables

Configure these in **Vercel Dashboard → Project Settings → Environment Variables** (Production & Preview as needed). Never commit real values to git.

| Variable | Scope | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public (`NEXT_PUBLIC_`) | Canonical production URL (e.g., `https://aljaffarsyah.com`) used by `sitemap.xml` and `robots.txt`. |
| `RESEND_API_KEY` | Server-only Secret | Resend API key used by `app/actions/contact.ts` to send contact inquiry emails. If unset, the server action returns a graceful fallback message directing visitors to `contact@aljaffarsyah.com`. |
| `CONTACT_RECEIVER_EMAIL` | Server-only | Destination inbox for contact form submissions (defaults to `contact@aljaffarsyah.com` if omitted). |

---

## 3. Post-Deploy Smoke Test Checklist

Run these checks against the live Vercel deployment URL after release:

### A. Public Pages & SEO Endpoints
- [ ] `/` loads with HTTP 200, hero section, featured projects, and working navigation links.
- [ ] `/projects` loads with HTTP 200 and renders all 16 project cards.
- [ ] `/about` loads with HTTP 200 and displays profile, capabilities, and stack info.
- [ ] `/contact` loads with HTTP 200 and displays the contact form and direct email fallback.
- [ ] `/sitemap.xml` returns HTTP 200 with 20 URLs matching `NEXT_PUBLIC_SITE_URL`.
- [ ] `/robots.txt` returns HTTP 200 with `Allow: /`, `Disallow: /api/`, and `Sitemap:` pointing to `/sitemap.xml`.
- [ ] Unknown route (e.g. `/projects/non-existent-slug`) renders the 404 Not Found page cleanly.

### B. 16 Thumbnails & Detail Views
- [ ] All 16 project thumbnails on `/projects` load with `200 OK` and no broken images.
- [ ] Spot-check and/or visit all 16 `/projects/[slug]` detail pages:
  - Hero screenshot and gallery images render without distortion or 404s.
  - Overview, architecture/tech stack, and Prev/Next project navigation work.

### C. Category Filters & Live Search (`/projects`)
- [ ] Switching across all 5 `PublicProjectCategory` filters updates the displayed project list accurately.
- [ ] Live search filters projects by title/summary/stack; clearing search restores the full list.
- [ ] Non-matching search query displays the empty state cleanly with a reset option.

### D. Contact Form Validation & Resend/Fallback Behavior (`/contact`)
- [ ] Client/server validation blocks empty fields, malformed email, and short messages (<10 chars).
- [ ] Honeypot field catches automated spam without affecting normal users.
- [ ] Rate limiter blocks excessive rapid submissions (>5 requests per 10-minute window).
- [ ] With `RESEND_API_KEY` configured: valid submission delivers email to `CONTACT_RECEIVER_EMAIL` and shows success state.
- [ ] Without `RESEND_API_KEY`: valid submission returns the graceful fallback message instructing the user to email `contact@aljaffarsyah.com`.

### E. Desktop & Mobile Responsive Layout
- [ ] Desktop (`1280px+`): Navbar, grid layouts, cards, and footer align with no horizontal overflow.
- [ ] Mobile (`375px`): Mobile navigation menu opens/closes, cards stack cleanly, and form inputs/buttons are tap-friendly.

---

## 4. Rollback Plan

If a critical regression is detected after deployment:

1. **Immediate Mitigation — Vercel Instant Rollback:**
   - Open **Vercel Dashboard → Project → Deployments**.
   - Locate the previous healthy production deployment, click **⋯ → Instant Rollback** (or **Promote to Production**).
   - Traffic switches back to the prior immutable build within seconds without waiting for a rebuild.
2. **Repository Fix — `git revert`:**
   - Revert the offending commit(s) locally or via PR:
     ```powershell
     git revert <commit-sha>
     git push origin main
     ```
   - Verify `npm run lint`, `npx tsc --noEmit`, `npm run build`, and `npx tsx tests/phase9.test.ts` pass before re-deploying.

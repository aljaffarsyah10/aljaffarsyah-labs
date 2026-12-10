import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 text-slate-400">
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-block rounded text-xl font-bold tracking-tight text-white hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              ALJAFFARSYAH<span className="text-slate-400 font-light">.LABS</span>
            </Link>
            <p className="text-xs text-slate-400 max-w-sm">
              Engineering-led portfolio and showcase of full-stack SaaS,
              monitoring systems, desktop utilities, and automation tools.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-medium uppercase tracking-wider"
          >
            <Link
              href="/"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center py-1 rounded transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center py-1 rounded transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Projects
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center py-1 rounded transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center py-1 rounded transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Contact
            </Link>
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Aljaffarsyah Labs. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for select projects
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}


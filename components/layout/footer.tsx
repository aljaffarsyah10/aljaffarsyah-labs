import Link from "next/link";
import { getPublishedProjects } from "@/lib/projects";
import { KeyboardShortcutsModal } from "@/components/shared/KeyboardShortcutsModal";

export function Footer() {
  const projectCount = getPublishedProjects().length;

  return (
    <footer className="print:hidden bg-muted/40 dark:bg-[#040712]/90 border-t border-border text-muted-foreground backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight text-foreground hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              ALJAFFARSYAH
              <span className="gradient-text font-semibold">.LABS</span>
            </Link>
            <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
              Engineering-led portfolio showcasing {projectCount} shipped SaaS
              platforms, monitoring tools, desktop utilities, and web systems.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-medium uppercase tracking-wider"
          >
            <Link
              href="/"
              className="min-h-[44px] sm:min-h-0 inline-flex items-center transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="min-h-[44px] sm:min-h-0 inline-flex items-center transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              Projects
            </Link>
            <Link
              href="/about"
              className="min-h-[44px] sm:min-h-0 inline-flex items-center transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="min-h-[44px] sm:min-h-0 inline-flex items-center transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              Contact
            </Link>
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 Aljaffarsyah Labs. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <KeyboardShortcutsModal />
            <a
              href="/llms.txt"
              className="font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              llms.txt
            </a>
            <a
              href="/feed.xml"
              className="font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              feed.xml
            </a>
            <a
              href="/projects.json"
              className="font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              projects.json
            </a>
            <span className="inline-flex items-center gap-2 text-foreground/80">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
              Available for select projects
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

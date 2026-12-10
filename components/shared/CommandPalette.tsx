"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Compass,
  FolderKanban,
  Mail,
  Moon,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";

export type CommandPaletteProject = {
  slug: string;
  title: string;
  category: string;
  numberLabel?: string;
};

interface CommandPaletteProps {
  projects: CommandPaletteProject[];
  compact?: boolean;
}

const pageItems = [
  { label: "Home", href: "/", icon: Compass },
  { label: "All Projects (16)", href: "/projects", icon: FolderKanban },
  { label: "About the Lab", href: "/about", icon: User },
  { label: "Contact", href: "/contact", icon: Mail },
];

export function CommandPalette({
  projects,
  compact = false,
}: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.numberLabel || "").toLowerCase().includes(q)
    );
  }, [projects, query]);

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pageItems;
    return pageItems.filter((item) => item.label.toLowerCase().includes(q));
  }, [query]);

  const navigateTo = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick command palette (Ctrl+K)"
        title="Quick Jump (Ctrl+K)"
        className={
          compact
            ? "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-sm backdrop-blur-md transition-all hover:border-indigo-500/40 dark:hover:border-sky-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            : "inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-2 text-xs text-muted-foreground backdrop-blur-md transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        }
      >
        <Search className="h-4 w-4 lg:h-3.5 lg:w-3.5" />
        {!compact && (
          <>
            <span>Search</span>
            <kbd className="hidden lg:inline-block rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-foreground/80">
              Ctrl K
            </kbd>
          </>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/75 pt-20 sm:pt-28 px-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-background/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, page, or switch theme..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {/* Theme Action */}
              <div>
                <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Appearance
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTheme(resolvedTheme === "dark" ? "light" : "dark");
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="inline-flex items-center gap-2.5">
                    {resolvedTheme === "dark" ? (
                      <Sun className="h-4 w-4 text-amber-400" />
                    ) : (
                      <Moon className="h-4 w-4 text-indigo-600" />
                    )}
                    <span>
                      Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Theme
                    </span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </div>

              {/* Pages */}
              {filteredPages.length > 0 && (
                <div>
                  <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Pages
                  </p>
                  <div className="space-y-1">
                    {filteredPages.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.href}
                          type="button"
                          onClick={() => navigateTo(item.href)}
                          className="flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-indigo-600 dark:text-sky-300" />
                            <span>{item.label}</span>
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Projects */}
              {filteredProjects.length > 0 && (
                <div>
                  <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Projects ({filteredProjects.length})
                  </p>
                  <div className="space-y-1">
                    {filteredProjects.map((project) => (
                      <button
                        key={project.slug}
                        type="button"
                        onClick={() => navigateTo(`/projects/${project.slug}`)}
                        className="flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="inline-flex items-center gap-2.5 truncate pr-2">
                          <span className="font-mono text-xs text-indigo-600 dark:text-sky-300">
                            {project.numberLabel || "•"}
                          </span>
                          <span className="truncate font-medium">
                            {project.title}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {project.category}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredPages.length === 0 && filteredProjects.length === 0 && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No matching pages or projects for &quot;{query}&quot;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

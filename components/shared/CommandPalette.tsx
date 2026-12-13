"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { trapDialogFocus } from "@/lib/focus-trap";
import {
  ArrowRight,
  Compass,
  FolderKanban,
  GalleryHorizontalEnd,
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
  tagline?: string;
  numberLabel?: string;
  tags?: string[];
};

interface CommandPaletteProps {
  projects: CommandPaletteProject[];
  compact?: boolean;
}

const pageItems = [
  { label: "Home", href: "/", icon: Compass },
  { label: "All Projects (16)", href: "/projects", icon: FolderKanban },
  {
    label: "Projects (Carousel View)",
    href: "/projects?view=carousel",
    icon: GalleryHorizontalEnd,
  },
  { label: "About the Lab", href: "/about", icon: User },
  { label: "Contact", href: "/contact", icon: Mail },
];

const categoryList = [
  "SaaS & Productivity",
  "Monitoring & DevOps",
  "Web Utility",
  "Desktop & Utility",
  "GovTech & Data",
] as const;

export function CommandPalette({
  projects,
  compact = false,
}: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tagline || "").toLowerCase().includes(q) ||
        (p.numberLabel || "").toLowerCase().includes(q) ||
        (p.tags || []).some((tag) => tag.toLowerCase().includes(q))
    );
  }, [projects, query]);

  const dynamicPageItems = useMemo(
    () =>
      pageItems.map((item) =>
        item.href === "/projects"
          ? { ...item, label: `All Projects (${projects.length})` }
          : item
      ),
    [projects.length]
  );

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return dynamicPageItems;
    return dynamicPageItems.filter((item) =>
      item.label.toLowerCase().includes(q)
    );
  }, [dynamicPageItems, query]);

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categoryList
      .filter((category) => !q || category.toLowerCase().includes(q))
      .map((category) => ({
        category,
        count: projects.filter((p) => p.category === category).length,
        href: `/projects?category=${encodeURIComponent(category)}`,
      }));
  }, [projects, query]);

  const trimmedQuery = query.trim();
  const hasSearchAction = trimmedQuery.length > 0;
  const searchActionIndex =
    1 +
    filteredPages.length +
    filteredCategories.length +
    filteredProjects.length;
  const totalItems = searchActionIndex + (hasSearchAction ? 1 : 0);
  const safeActiveIndex =
    totalItems > 0 ? Math.min(activeIndex, totalItems - 1) : 0;

  const navigateTo = (href: string) => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    router.push(href);
  };

  const executeItemAtIndex = (index: number) => {
    if (index === 0) {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
      setOpen(false);
      return;
    }
    const pageIndex = index - 1;
    if (pageIndex >= 0 && pageIndex < filteredPages.length) {
      navigateTo(filteredPages[pageIndex].href);
      return;
    }
    const categoryIndex = pageIndex - filteredPages.length;
    if (categoryIndex >= 0 && categoryIndex < filteredCategories.length) {
      navigateTo(filteredCategories[categoryIndex].href);
      return;
    }
    const projectIndex = categoryIndex - filteredCategories.length;
    if (projectIndex >= 0 && projectIndex < filteredProjects.length) {
      navigateTo(`/projects/${filteredProjects[projectIndex].slug}`);
      return;
    }
    if (hasSearchAction && index === searchActionIndex) {
      navigateTo(`/projects?q=${encodeURIComponent(trimmedQuery)}`);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) setActiveIndex(0);
          return !prev;
        });
        return;
      }
      if (!open) return;

      if (e.key === "Tab") {
        trapDialogFocus(e, dialogRef.current);
      } else if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (totalItems > 0) {
          setActiveIndex((prev) => (prev + 1) % totalItems);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (totalItems > 0) {
          setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);
        }
      } else if (e.key === "Enter") {
        if (e.target instanceof HTMLButtonElement) return;
        e.preventDefault();
        executeItemAtIndex(safeActiveIndex);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  useEffect(() => {
    if (!open) return;
    itemRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [open, safeActiveIndex]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setActiveIndex(0);
          setOpen(true);
        }}
        aria-label="Open quick command palette (Ctrl+K)"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Control+k Meta+k"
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
            ref={dialogRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-background/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls="command-palette-listbox"
                aria-autocomplete="list"
                aria-activedescendant={
                  totalItems > 0
                    ? `command-palette-option-${safeActiveIndex}`
                    : undefined
                }
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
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

            <div
              id="command-palette-listbox"
              role="listbox"
              aria-label="Command palette results"
              className="max-h-[60vh] overflow-y-auto overscroll-contain p-3 space-y-4"
            >
              {/* Theme Action */}
              <div>
                <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Appearance
                </p>
                <button
                  id="command-palette-option-0"
                  role="option"
                  aria-selected={safeActiveIndex === 0}
                  ref={(el) => {
                    itemRefs.current[0] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setActiveIndex(0)}
                  onClick={() => {
                    setTheme(resolvedTheme === "dark" ? "light" : "dark");
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    safeActiveIndex === 0
                      ? "bg-muted ring-1 ring-indigo-500/40 dark:ring-sky-400/40"
                      : ""
                  }`}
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
                    {filteredPages.map((item, idx) => {
                      const Icon = item.icon;
                      const itemIndex = 1 + idx;
                      const isActive = safeActiveIndex === itemIndex;
                      return (
                        <button
                          id={`command-palette-option-${itemIndex}`}
                          role="option"
                          aria-selected={isActive}
                          key={item.href}
                          ref={(el) => {
                            itemRefs.current[itemIndex] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setActiveIndex(itemIndex)}
                          onClick={() => navigateTo(item.href)}
                          className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isActive
                              ? "bg-muted ring-1 ring-indigo-500/40 dark:ring-sky-400/40"
                              : ""
                          }`}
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

              {/* Categories */}
              {filteredCategories.length > 0 && (
                <div>
                  <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Categories
                  </p>
                  <div className="space-y-1">
                    {filteredCategories.map((item, idx) => {
                      const itemIndex = 1 + filteredPages.length + idx;
                      const isActive = safeActiveIndex === itemIndex;
                      return (
                        <button
                          id={`command-palette-option-${itemIndex}`}
                          role="option"
                          aria-selected={isActive}
                          key={item.category}
                          ref={(el) => {
                            itemRefs.current[itemIndex] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setActiveIndex(itemIndex)}
                          onClick={() => navigateTo(item.href)}
                          className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isActive
                              ? "bg-muted ring-1 ring-indigo-500/40 dark:ring-sky-400/40"
                              : ""
                          }`}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <FolderKanban className="h-4 w-4 text-indigo-600 dark:text-sky-300" />
                            <span>{item.category}</span>
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {item.count}{" "}
                            {item.count === 1 ? "project" : "projects"}
                          </span>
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
                    {filteredProjects.map((project, idx) => {
                      const itemIndex =
                        1 +
                        filteredPages.length +
                        filteredCategories.length +
                        idx;
                      const isActive = safeActiveIndex === itemIndex;
                      const q = query.trim().toLowerCase();
                      const matchedTag = q
                        ? (project.tags || []).find((tag) =>
                            tag.toLowerCase().includes(q)
                          )
                        : undefined;
                      return (
                        <button
                          id={`command-palette-option-${itemIndex}`}
                          role="option"
                          aria-selected={isActive}
                          key={project.slug}
                          ref={(el) => {
                            itemRefs.current[itemIndex] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setActiveIndex(itemIndex)}
                          onClick={() => navigateTo(`/projects/${project.slug}`)}
                          className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isActive
                              ? "bg-muted ring-1 ring-indigo-500/40 dark:ring-sky-400/40"
                              : ""
                          }`}
                        >
                        <span className="inline-flex items-center gap-2.5 min-w-0 pr-2">
                          <span className="font-mono text-xs text-indigo-600 dark:text-sky-300 shrink-0">
                            {project.numberLabel || "•"}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-medium">
                              {project.title}
                            </span>
                            {project.tagline && (
                              <span className="block truncate text-xs text-muted-foreground">
                                {project.tagline}
                              </span>
                            )}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2">
                          {matchedTag && (
                            <span className="rounded-full bg-indigo-500/10 dark:bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-indigo-700 dark:text-sky-200">
                              {matchedTag}
                            </span>
                          )}
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {project.category}
                          </span>
                        </span>
                      </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredPages.length === 0 &&
                filteredCategories.length === 0 &&
                filteredProjects.length === 0 && (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No matching pages or projects for &quot;{query}&quot;.
                </p>
              )}

              {hasSearchAction && (
                <div className="pt-2 border-t border-border/70">
                  <button
                    id={`command-palette-option-${searchActionIndex}`}
                    role="option"
                    aria-selected={safeActiveIndex === searchActionIndex}
                    ref={(el) => {
                      itemRefs.current[searchActionIndex] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setActiveIndex(searchActionIndex)}
                    onClick={() =>
                      navigateTo(
                        `/projects?q=${encodeURIComponent(trimmedQuery)}`
                      )
                    }
                    className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      safeActiveIndex === searchActionIndex
                        ? "bg-muted ring-1 ring-indigo-500/40 dark:ring-sky-400/40"
                        : ""
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 truncate pr-2">
                      <Search className="h-4 w-4 shrink-0 text-indigo-600 dark:text-sky-300" />
                      <span className="truncate">
                        Search &quot;{trimmedQuery}&quot; in Projects
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-4 py-2 font-mono text-[11px] text-muted-foreground">
              <span>↑ ↓ Navigate · Enter Select · Esc Close</span>
              <span>Ctrl K</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

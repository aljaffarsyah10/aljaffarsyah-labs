"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  X,
  Sparkles,
  ArrowUpDown,
  LayoutGrid,
  GalleryHorizontalEnd,
  Check,
  Link2,
} from "lucide-react";
import type { Project, PublicProjectCategory } from "@/types/project";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project/ProjectCard";
import { ProjectCarousel } from "@/components/project/ProjectCarousel";

const categories: ("All" | PublicProjectCategory)[] = [
  "All",
  "SaaS & Productivity",
  "Monitoring & DevOps",
  "Web Utility",
  "Desktop & Utility",
  "GovTech & Data",
];

const quickTechTags = [
  "Rust",
  "Next.js 16",
  "Prisma",
  "Redis",
  "PostgreSQL",
  "Docker",
];

type SortOption = "order" | "title" | "featured";
type ViewMode = "grid" | "carousel";

interface ProjectsCatalogClientProps {
  initialProjects: Project[];
}

export function ProjectsCatalogClient({
  initialProjects,
}: ProjectsCatalogClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [copiedFilterUrl, setCopiedFilterUrl] = useState(false);

  const handleCopyFilterLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedFilterUrl(true);
      window.setTimeout(() => setCopiedFilterUrl(false), 2000);
    } catch {
      setCopiedFilterUrl(false);
    }
  };

  const searchQuery = searchParams.get("q") || "";
  const categoryParam = searchParams.get("category");
  const sortParam = searchParams.get("sort");
  const featuredOnly = searchParams.get("featured") === "true";
  const viewParam = searchParams.get("view");
  const viewMode: ViewMode = viewParam === "carousel" ? "carousel" : "grid";
  const slideParam = searchParams.get("slide") || undefined;

  const selectedCategory: "All" | PublicProjectCategory = categories.includes(
    categoryParam as "All" | PublicProjectCategory
  )
    ? (categoryParam as "All" | PublicProjectCategory)
    : "All";

  const sortBy: SortOption =
    sortParam === "title" || sortParam === "featured" ? sortParam : "order";

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    sortBy !== "order" ||
    featuredOnly;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "/") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key.toLowerCase() === "v") {
        e.preventDefault();
        const params = new URLSearchParams(searchParams.toString());
        if (viewMode === "carousel") {
          params.delete("view");
          params.delete("slide");
        } else {
          params.set("view", "carousel");
        }
        const queryString = params.toString();
        router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
          scroll: false,
        });
      } else if (e.key.toLowerCase() === "r" && hasActiveFilters) {
        e.preventDefault();
        const params = new URLSearchParams(searchParams.toString());
        params.delete("q");
        params.delete("category");
        params.delete("sort");
        params.delete("featured");
        const queryString = params.toString();
        router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
          scroll: false,
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, hasActiveFilters, searchParams, pathname, router]);

  const updateViewMode = (nextView: ViewMode) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextView === "carousel") {
      params.set("view", "carousel");
    } else {
      params.delete("view");
      params.delete("slide");
    }
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const handleSlideChange = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("slide", slug);
    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  };

  const updateFilters = (
    nextQuery: string,
    nextCategory: "All" | PublicProjectCategory,
    nextSort: SortOption = sortBy,
    nextFeaturedOnly: boolean = featuredOnly
  ) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextQuery.trim()) {
      params.set("q", nextQuery);
    } else {
      params.delete("q");
    }

    if (nextCategory !== "All") {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    if (nextSort !== "order") {
      params.set("sort", nextSort);
    } else {
      params.delete("sort");
    }

    if (nextFeaturedOnly) {
      params.set("featured", "true");
    } else {
      params.delete("featured");
    }

    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialProjects.length };
    for (const cat of categories) {
      if (cat !== "All") {
        counts[cat] = initialProjects.filter((p) => p.category === cat).length;
      }
    }
    return counts;
  }, [initialProjects]);

  const filteredProjects = useMemo(() => {
    const filtered = initialProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesFeatured = !featuredOnly || project.featured;

      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory && matchesFeatured;

      const matchesTitle = project.title.toLowerCase().includes(query);
      const matchesTagline = (project.tagline || "").toLowerCase().includes(query);
      const matchesDesc = project.description.toLowerCase().includes(query);
      const matchesCategoryText = project.category.toLowerCase().includes(query);
      const matchesTags = project.tags.some((tag) =>
        tag.toLowerCase().includes(query)
      );
      const matchesTechStack = project.techStack.some((group) =>
        group.items.some((item) => item.toLowerCase().includes(query))
      );

      return (
        matchesCategory &&
        matchesFeatured &&
        (matchesTitle ||
          matchesTagline ||
          matchesDesc ||
          matchesCategoryText ||
          matchesTags ||
          matchesTechStack)
      );
    });

    const sorted = [...filtered];
    if (sortBy === "title") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "featured") {
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return (a.order ?? 999) - (b.order ?? 999);
      });
    } else {
      sorted.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
    }
    return sorted;
  }, [initialProjects, searchQuery, selectedCategory, sortBy, featuredOnly]);

  const handleResetFilters = () => {
    updateFilters("", "All", "order", false);
  };

  return (
    <div className="space-y-12">
      {/* Filter, Search & Sort Bar */}
      <div className="print:hidden glass-card rounded-3xl border border-border p-6 space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => updateFilters(e.target.value, selectedCategory)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  if (searchQuery) {
                    e.preventDefault();
                    updateFilters("", selectedCategory);
                  } else {
                    searchInputRef.current?.blur();
                  }
                }
              }}
              placeholder="Search by project name, stack (Rust, Next.js, Redis), or keyword..."
              aria-label="Search projects"
              aria-keyshortcuts="/"
              className="pl-11 pr-10 bg-background/80 border-border text-foreground placeholder:text-muted-foreground/75 rounded-2xl h-12 focus-visible:ring-ring text-sm"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => updateFilters("", selectedCategory)}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="hidden sm:inline-flex items-center justify-center absolute right-3.5 top-1/2 -translate-y-1/2 rounded border border-border bg-muted/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground pointer-events-none"
              >
                /
              </kbd>
            )}
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="project-sort"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground shrink-0"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
              Sort:
            </label>
            <select
              id="project-sort"
              value={sortBy}
              onChange={(e) =>
                updateFilters(
                  searchQuery,
                  selectedCategory,
                  e.target.value as SortOption
                )
              }
              className="h-12 rounded-2xl border border-border bg-background/80 px-4 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="order">Order (01–16)</option>
              <option value="featured">Featured First</option>
              <option value="title">Title (A–Z)</option>
            </select>

            {hasActiveFilters && (
              <Button
                variant="outline"
                aria-keyshortcuts="r"
                title="Reset filters (R)"
                onClick={handleResetFilters}
                className="rounded-2xl border-border bg-card/80 text-xs uppercase tracking-wider text-foreground hover:bg-muted h-12 px-4 focus-visible:ring-2 focus-visible:ring-ring"
              >
                Reset
              </Button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/70"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-2">
            Categories:
          </span>
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count = categoryCounts[category] ?? 0;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFilters(searchQuery, category)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isSelected
                    ? "gradient-cta font-bold shadow-md shadow-indigo-500/20 scale-[1.03]"
                    : "border border-border bg-card/70 text-muted-foreground hover:text-foreground hover:border-indigo-500/35 dark:hover:border-sky-400/35"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Quick Tech Tag Filters */}
        <div
          role="group"
          aria-label="Quick filter by technology"
          className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/50"
        >
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mr-1">
            Quick Stack:
          </span>
          {quickTechTags.map((tag) => {
            const isActive =
              searchQuery.trim().toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  updateFilters(isActive ? "" : tag, selectedCategory)
                }
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "bg-indigo-600 text-white dark:bg-sky-400 dark:text-slate-950 font-semibold"
                    : "border border-indigo-500/20 dark:border-sky-400/20 bg-indigo-500/5 dark:bg-sky-400/10 text-indigo-700 dark:text-sky-200 hover:border-indigo-500/40 dark:hover:border-sky-400/40"
                }`}
              >
                {tag}
              </button>
            );
          })}

          <button
            type="button"
            aria-pressed={featuredOnly}
            onClick={() =>
              updateFilters(searchQuery, selectedCategory, sortBy, !featuredOnly)
            }
            className={`sm:ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              featuredOnly
                ? "bg-amber-500 text-slate-950 font-semibold shadow-sm"
                : "border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:border-amber-500/50"
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Featured Only
          </button>
        </div>
      </div>

      {/* Results Count & View Switcher Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-2">
        <div
          aria-live="polite"
          aria-atomic="true"
          className="flex flex-wrap items-center gap-3 text-xs tracking-wide text-muted-foreground font-medium"
        >
          <span>
            Showing{" "}
            <strong className="text-foreground">{filteredProjects.length}</strong>{" "}
            of {initialProjects.length} projects
          </span>
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-1.5">
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() =>
                    updateFilters("", selectedCategory, sortBy, featuredOnly)
                  }
                  aria-label={`Remove search filter ${searchQuery}`}
                  className="inline-flex items-center gap-1 rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-700 dark:text-sky-200 transition hover:bg-indigo-500/20 dark:hover:bg-sky-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Query: &quot;{searchQuery.trim()}&quot;</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {selectedCategory !== "All" && (
                <button
                  type="button"
                  onClick={() =>
                    updateFilters(searchQuery, "All", sortBy, featuredOnly)
                  }
                  aria-label={`Remove category filter ${selectedCategory}`}
                  className="inline-flex items-center gap-1 rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-700 dark:text-sky-200 transition hover:bg-indigo-500/20 dark:hover:bg-sky-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Category: {selectedCategory}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {featuredOnly && (
                <button
                  type="button"
                  onClick={() =>
                    updateFilters(searchQuery, selectedCategory, sortBy, false)
                  }
                  aria-label="Remove featured only filter"
                  className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300 transition hover:bg-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Featured Only</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {sortBy !== "order" && (
                <button
                  type="button"
                  onClick={() =>
                    updateFilters(searchQuery, selectedCategory, "order", featuredOnly)
                  }
                  aria-label={`Reset sort ${sortBy}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card/80 px-2.5 py-0.5 font-mono text-[11px] text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Sort: {sortBy}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Copy Filter Link & View Mode Switcher: Grid | Carousel */}
        <div className="print:hidden flex flex-wrap items-center gap-2">
          {(hasActiveFilters || viewMode === "carousel") && (
            <button
              type="button"
              onClick={handleCopyFilterLink}
              aria-label="Copy filtered catalog link"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card/80 px-3.5 font-mono text-xs text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {copiedFilterUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Copy Filter Link</span>
                </>
              )}
              <span className="sr-only" aria-live="polite">
                {copiedFilterUrl
                  ? "Filtered catalog link copied to clipboard"
                  : ""}
              </span>
            </button>
          )}

          <div
            role="group"
            aria-label="Choose project layout view"
            className="inline-flex items-center rounded-full border border-border bg-card/80 p-1 shadow-sm backdrop-blur-md"
          >
            <button
              type="button"
              aria-pressed={viewMode === "grid"}
              aria-keyshortcuts="v"
              title="Grid view (V)"
              onClick={() => updateViewMode("grid")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                viewMode === "grid"
                  ? "gradient-cta font-semibold shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "carousel"}
              aria-keyshortcuts="v"
              title="Carousel view (V)"
              onClick={() => updateViewMode("carousel")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                viewMode === "carousel"
                  ? "gradient-cta font-semibold shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GalleryHorizontalEnd className="h-3.5 w-3.5" />
              <span>Carousel</span>
            </button>
          </div>
        </div>
      </div>

      {/* Projects View (Grid or Animated Carousel) or Empty State */}
      <div role="region" aria-label="Project results">
        {filteredProjects.length > 0 ? (
          viewMode === "carousel" ? (
            <ProjectCarousel
              projects={filteredProjects}
              initialSlideSlug={slideParam}
              onSlideChange={handleSlideChange}
            />
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )
        ) : (
          <div className="glass-card rounded-3xl border border-dashed border-border p-12 sm:p-16 text-center space-y-6">
            <div className="mx-auto inline-flex p-4 rounded-2xl bg-indigo-500/10 dark:bg-sky-400/10 text-amber-500 border border-indigo-500/20 dark:border-sky-400/20">
              <Sparkles className="h-6 w-6" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="text-2xl font-bold text-foreground">
                No matching projects found
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                No projects matched your criteria for &quot;
                {searchQuery || selectedCategory}&quot;. Try adjusting your keywords
                or reset the category filter.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-md mx-auto">
              <span className="w-full font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                Try Popular Stacks:
              </span>
              {quickTechTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => updateFilters(tag, "All", sortBy, false)}
                  className="rounded-full border border-indigo-500/20 dark:border-sky-400/20 bg-indigo-500/5 dark:bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-indigo-700 dark:text-sky-200 transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {tag}
                </button>
              ))}
            </div>
            <Button
              onClick={handleResetFilters}
              className="gradient-cta rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-wider focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ImageOff,
  Link2,
  Pause,
  Play,
  Star,
} from "lucide-react";
import type { Project } from "@/types/project";
import { TechBadge } from "@/components/project/TechBadge";

interface ProjectCarouselProps {
  projects: Project[];
  initialSlideSlug?: string;
  onSlideChange?: (slug: string) => void;
}

export function ProjectCarousel({
  projects,
  initialSlideSlug,
  onSlideChange,
}: ProjectCarouselProps) {
  const [rawIndex, setRawIndex] = useState(() => {
    if (!initialSlideSlug) return 0;
    const idx = projects.findIndex((p) => p.slug === initialSlideSlug);
    return idx >= 0 ? idx : 0;
  });
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [copiedSlide, setCopiedSlide] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = projects.length;
  const activeIndex = total > 0 ? Math.min(rawIndex, total - 1) : 0;

  const goTo = (index: number) => {
    if (total === 0) return;
    const nextIdx = (index + total) % total;
    setRawIndex(nextIdx);
    const targetProject = projects[nextIdx];
    if (targetProject) {
      onSlideChange?.(targetProject.slug);
    }
  };

  const goPrev = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);

  const handleCopySlideLink = async () => {
    try {
      const url = `${window.location.origin}/projects?view=carousel&slide=${encodeURIComponent(activeProject.slug)}`;
      await navigator.clipboard.writeText(url);
      setCopiedSlide(true);
      window.setTimeout(() => setCopiedSlide(false), 2000);
    } catch {
      setCopiedSlide(false);
    }
  };

  const isAutoAdvancing = isPlaying && !isHovered && !isFocused && total > 1;

  useEffect(() => {
    if (!isAutoAdvancing) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setRawIndex((prev) => (prev + 1) % total);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isAutoAdvancing, total]);

  if (total === 0) return null;

  const activeProject = projects[activeIndex];
  const prevProject = projects[(activeIndex - 1 + total) % total];
  const nextProject = projects[(activeIndex + 1) % total];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Projects showcase carousel"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        } else if (e.key === "Home") {
          e.preventDefault();
          goTo(0);
        } else if (e.key === "End") {
          e.preventDefault();
          goTo(total - 1);
        } else if (
          e.key.toLowerCase() === "p" &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.altKey
        ) {
          e.preventDefault();
          setIsPlaying((prev) => !prev);
        } else if (e.key === " " && e.target === e.currentTarget) {
          e.preventDefault();
          setIsPlaying((prev) => !prev);
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const deltaX =
          (e.changedTouches[0]?.clientX ?? touchStartX.current) -
          touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) > 45) {
          if (deltaX < 0) {
            goNext();
          } else {
            goPrev();
          }
        }
      }}
      className="space-y-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-3xl"
    >
      {/* Polite live region when paused or manually navigated */}
      <div
        aria-live={isAutoAdvancing ? "off" : "polite"}
        aria-atomic="true"
        className="sr-only"
      >
        Slide {activeIndex + 1} of {total}: {activeProject.title}
      </div>

      {/* Top Controls & Counter */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-indigo-700 dark:text-sky-200">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline-block font-mono text-xs text-muted-foreground">
            Use ← / → keys or swipe to browse
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySlideLink}
            aria-label={`Copy direct link to slide ${activeProject.title}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card/80 px-3.5 font-mono text-xs text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {copiedSlide ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="hidden sm:inline">Copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy Slide Link</span>
              </>
            )}
            <span className="sr-only" aria-live="polite">
              {copiedSlide ? "Slide link copied to clipboard" : ""}
            </span>
          </button>

          {total > 1 && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause auto-advance" : "Play auto-advance"}
              aria-pressed={isPlaying}
              aria-keyshortcuts="p Space"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card/80 px-3.5 font-mono text-xs text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-indigo-600 dark:text-sky-300" />
                  <span>Auto</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Paused</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={goPrev}
            disabled={total <= 1}
            aria-label="Previous project slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/80 text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={total <= 1}
            aria-label="Next project slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/80 text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Animated Showcase Slide */}
      <div className="relative overflow-hidden rounded-[2rem] border border-indigo-500/20 dark:border-sky-400/20 glass-card p-5 sm:p-8 shadow-2xl">
        {/* Animated Autoplay Progress Line */}
        {isAutoAdvancing && (
          <div
            key={`progress-${activeProject.slug}-${activeIndex}`}
            aria-hidden="true"
            className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 animate-[carouselProgress_5.5s_linear_forwards]"
          />
        )}

        <div
          key={activeProject.slug}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${total}: ${activeProject.title}`}
          className="grid gap-8 lg:grid-cols-[1.25fr_1fr] items-center animate-in fade-in slide-in-from-right-4 duration-300 motion-reduce:animate-none"
        >
          {/* Left: Screenshot Preview */}
          <Link
            href={`/projects/${activeProject.slug}`}
            className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-slate-900/95 dark:bg-zinc-950 shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {activeProject.heroImage?.src &&
            !failedSrcs[activeProject.heroImage.src] ? (
              <Image
                src={activeProject.heroImage.src}
                alt={activeProject.heroImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 700px"
                onError={() =>
                  setFailedSrcs((prev) => ({
                    ...prev,
                    [activeProject.heroImage.src]: true,
                  }))
                }
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 font-mono text-xs uppercase text-slate-400">
                <ImageOff className="h-7 w-7" />
                <span>
                  {activeProject.heroImage?.src
                    ? "Preview unavailable"
                    : "No Preview"}
                </span>
              </div>
            )}

            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-100 backdrop-blur-md">
                {activeProject.numberLabel
                  ? `${activeProject.numberLabel} · ${activeProject.category}`
                  : activeProject.category}
              </span>
              {activeProject.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/20 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-md">
                  <Star className="h-2.5 w-2.5 fill-amber-300 text-amber-300" />
                  Featured
                </span>
              )}
            </div>
          </Link>

          {/* Right: Case Study Info */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  {activeProject.title}
                </h2>
                {activeProject.tagline && (
                  <p className="text-sm sm:text-base font-medium gradient-text">
                    {activeProject.tagline}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                {activeProject.description}
              </p>

              {activeProject.highlights && activeProject.highlights.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {activeProject.highlights.slice(0, 2).map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/85"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                      <span className="line-clamp-2">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5 pt-2">
                {activeProject.tags.slice(0, 4).map((tag) => (
                  <TechBadge
                    key={tag}
                    label={tag}
                    href={`/projects?q=${encodeURIComponent(tag)}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border/70">
              <Link
                href={`/projects/${activeProject.slug}`}
                className="gradient-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider shadow-md shadow-indigo-500/20 transition hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Explore Case Study
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/contact?project=${encodeURIComponent(activeProject.title)}`}
                className="inline-flex items-center rounded-full border border-border bg-card/80 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Inquire
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Adjacent Peek Strip & Clickable Slide Thumbnails */}
      {total > 1 && (
        <div className="space-y-4">
          {/* Quick Prev / Next Preview Cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={goPrev}
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card/60 p-3 text-left transition hover:border-indigo-500/35 dark:hover:border-sky-400/35 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-foreground" />
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Previous Slide
                </span>
                <span className="block truncate text-xs font-semibold text-foreground">
                  {prevProject.numberLabel
                    ? `${prevProject.numberLabel} · ${prevProject.title}`
                    : prevProject.title}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={goNext}
              className="group flex items-center justify-end gap-3 rounded-2xl border border-border bg-card/60 p-3 text-right transition hover:border-indigo-500/35 dark:hover:border-sky-400/35 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Next Slide
                </span>
                <span className="block truncate text-xs font-semibold text-foreground">
                  {nextProject.numberLabel
                    ? `${nextProject.numberLabel} · ${nextProject.title}`
                    : nextProject.title}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
            </button>
          </div>

          {/* Clickable Project Pill Dots */}
          <div
            role="tablist"
            aria-label="Select project slide"
            className="flex flex-wrap items-center justify-center gap-1.5"
          >
            {projects.map((proj, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Go to ${proj.title}`}
                  title={proj.title}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "w-8 bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500"
                      : "w-2.5 bg-border hover:bg-muted-foreground/60"
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

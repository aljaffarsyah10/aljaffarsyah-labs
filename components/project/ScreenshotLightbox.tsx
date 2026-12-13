"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from "lucide-react";
import { trapDialogFocus } from "@/lib/focus-trap";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ScreenshotLightboxProps {
  src: string;
  alt: string;
  caption?: string;
  images?: LightboxImage[];
  initialIndex?: number;
  priority?: boolean;
}

export function ScreenshotLightbox({
  src,
  alt,
  caption,
  images,
  initialIndex = 0,
  priority = false,
}: ScreenshotLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);

  const slides = useMemo<LightboxImage[]>(
    () => (images && images.length > 0 ? images : [{ src, alt, caption }]),
    [images, src, alt, caption]
  );

  const safeIndex =
    slides.length > 0 ? Math.min(Math.max(activeIndex, 0), slides.length - 1) : 0;
  const currentSlide = slides[safeIndex] ?? { src, alt, caption };
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Tab") {
          trapDialogFocus(e, dialogRef.current);
        } else if (e.key === "Escape") {
          setIsOpen(false);
        } else if (hasMultiple && e.key === "ArrowLeft") {
          e.preventDefault();
          setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
        } else if (hasMultiple && e.key === "ArrowRight") {
          e.preventDefault();
          setActiveIndex((prev) => (prev + 1) % slides.length);
        } else if (hasMultiple && e.key === "Home") {
          e.preventDefault();
          setActiveIndex(0);
        } else if (hasMultiple && e.key === "End") {
          e.preventDefault();
          setActiveIndex(slides.length - 1);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = previousOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen, hasMultiple, slides.length]);

  const handleOpen = () => {
    setActiveIndex(initialIndex);
    setIsOpen(true);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <>
      <figure className="space-y-3">
        <button
          ref={triggerRef}
          type="button"
          onClick={handleOpen}
          aria-label={`Zoom screenshot: ${alt}`}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          className="group relative block w-full overflow-hidden rounded-3xl border border-border bg-slate-900/95 dark:bg-zinc-950 shadow-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="relative aspect-video max-h-[640px] w-full p-2 sm:p-4">
            {failedSrcs[src] ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl bg-slate-950/80 p-6 text-center text-slate-400">
                <ImageOff className="h-7 w-7" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Preview unavailable
                </span>
              </div>
            ) : (
              <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes="(max-width: 1200px) 100vw, 1200px"
                onError={() =>
                  setFailedSrcs((prev) => ({ ...prev, [src]: true }))
                }
                className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
            )}
          </div>
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-100 backdrop-blur-md transition group-hover:bg-indigo-600 group-hover:border-indigo-400/50">
            <Maximize2 className="h-3.5 w-3.5" />
            Click to Zoom
          </span>
        </button>
        {caption && (
          <figcaption className="text-center font-mono text-xs text-muted-foreground">
            {caption}
          </figcaption>
        )}
      </figure>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentSlide.alt}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-8 backdrop-blur-md animate-in fade-in duration-200 motion-reduce:animate-none"
        >
          <div
            ref={dialogRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[85vh] overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-zinc-950 p-3 sm:p-6 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-3 min-w-0">
                {hasMultiple && (
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-200">
                    {safeIndex + 1} / {slides.length}
                  </span>
                )}
                <p className="truncate font-mono text-xs text-slate-300">
                  {currentSlide.alt}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close screenshot preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (!hasMultiple || touchStartXRef.current === null) return;
                const endX =
                  e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                const delta = endX - touchStartXRef.current;
                touchStartXRef.current = null;
                if (Math.abs(delta) > 40) {
                  if (delta > 0) {
                    handlePrev();
                  } else {
                    handleNext();
                  }
                }
              }}
              className="relative h-[75vh] w-full overflow-hidden rounded-2xl bg-black/60"
            >
              {failedSrcs[currentSlide.src] ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-slate-400">
                  <ImageOff className="h-8 w-8" />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Preview unavailable
                  </span>
                  <span className="text-xs text-slate-500 max-w-md">
                    {currentSlide.alt}
                  </span>
                </div>
              ) : (
                <Image
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  fill
                  sizes="100vw"
                  onError={() =>
                    setFailedSrcs((prev) => ({
                      ...prev,
                      [currentSlide.src]: true,
                    }))
                  }
                  className="object-contain"
                />
              )}
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-slate-100 backdrop-blur-md transition hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-slate-100 backdrop-blur-md transition hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            {currentSlide.caption && (
              <p className="mt-3 text-center font-mono text-xs text-slate-400">
                {currentSlide.caption}
              </p>
            )}
            {hasMultiple && (
              <div
                role="tablist"
                aria-label="Select screenshot"
                className="mt-3 flex flex-wrap items-center justify-center gap-1.5"
              >
                {slides.map((slide, idx) => {
                  const isSelected = idx === safeIndex;
                  return (
                    <button
                      key={`${slide.src}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`View screenshot ${idx + 1} of ${slides.length}: ${slide.alt}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isSelected
                          ? "w-7 bg-sky-400"
                          : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

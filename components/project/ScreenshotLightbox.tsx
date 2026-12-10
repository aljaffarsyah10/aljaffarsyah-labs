"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

interface ScreenshotLightboxProps {
  src: string;
  alt: string;
  caption?: string;
}

export function ScreenshotLightbox({
  src,
  alt,
  caption,
}: ScreenshotLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsOpen(false);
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
  }, [isOpen]);

  return (
    <>
      <figure className="space-y-3">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Zoom screenshot: ${alt}`}
          className="group relative block w-full overflow-hidden rounded-3xl border border-border bg-slate-900/95 dark:bg-zinc-950 shadow-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="relative aspect-video max-h-[640px] w-full p-2 sm:p-4">
            <Image
              src={src}
              alt={alt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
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
          aria-label={alt}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-8 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl rounded-3xl border border-white/15 bg-zinc-950 p-3 sm:p-6 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <p className="truncate font-mono text-xs text-slate-300">{alt}</p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close screenshot preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative h-[75vh] w-full overflow-hidden rounded-2xl bg-black/60">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

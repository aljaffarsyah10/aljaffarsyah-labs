"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

interface ShareProjectButtonProps {
  title: string;
}

export function ShareProjectButton({ title }: ShareProjectButtonProps) {
  const [copied, setCopied] = useState(false);

  const copyFallback = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${title} | Aljaffarsyah Labs`,
          url,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }
    await copyFallback();
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`Share or copy link to ${title}`}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 font-mono text-xs text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5 sm:hidden" />
          <Link2 className="hidden h-3.5 w-3.5 sm:inline-block" />
          <span>Share / Copy Link</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Project link copied to clipboard" : ""}
      </span>
    </button>
  );
}

"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

interface ShareProjectButtonProps {
  title: string;
}

export function ShareProjectButton({ title }: ShareProjectButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy link to ${title}`}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 font-mono text-xs text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5" />
          <span>Copy Link</span>
        </>
      )}
    </button>
  );
}

"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyStackButtonProps {
  stackText: string;
}

export function CopyStackButton({ stackText }: CopyStackButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(stackText);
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
      aria-label="Copy full technology stack"
      className="print:hidden inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3.5 py-1.5 font-mono text-xs text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500" />
          <span>Stack Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>Copy Stack</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Technology stack copied to clipboard" : ""}
      </span>
    </button>
  );
}

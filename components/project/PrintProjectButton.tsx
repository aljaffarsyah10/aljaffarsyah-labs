"use client";

import { Printer } from "lucide-react";

export function PrintProjectButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      aria-label="Print or save case study as PDF"
      className="print:hidden inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 font-mono text-xs text-foreground transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Printer className="h-3.5 w-3.5" />
      <span>Print / Save PDF</span>
    </button>
  );
}

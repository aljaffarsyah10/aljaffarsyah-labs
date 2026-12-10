"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Root error boundary:", error.digest || error.message);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-6 font-sans antialiased">
        <div className="max-w-lg w-full rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center space-y-6 shadow-2xl">
          <div className="mx-auto inline-flex p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-rose-400">
            <AlertTriangle className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Application Error
            </h1>
            <p className="text-sm leading-relaxed text-slate-400">
              A critical error occurred while rendering the application. You can
              try recovering or return to the homepage.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <RotateCcw className="h-4 w-4" />
              Try Again
            </button>
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-100 transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}

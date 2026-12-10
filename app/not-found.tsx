import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-6 py-24 sm:px-8 overflow-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none -z-10" />
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 h-[450px] w-[450px] blur-[120px] glow-accent pointer-events-none -z-10" />

      <div className="glass-card max-w-lg w-full rounded-3xl border border-border p-10 sm:p-14 text-center space-y-8">
        <div className="mx-auto inline-flex p-4 rounded-2xl bg-indigo-500/10 dark:bg-sky-400/10 border border-indigo-500/20 dark:border-sky-400/20 text-indigo-600 dark:text-sky-300">
          <Compass className="h-8 w-8" />
        </div>

        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-sky-300">
            Error 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Page or Project Not Found
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            The case study or page you are looking for does not exist, has been
            relocated, or is currently unpublished.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/projects"
            className="gradient-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Explore Projects
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/80 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

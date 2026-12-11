export default function ProjectDetailLoading() {
  return (
    <div className="relative min-h-screen pt-28 pb-24 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 pb-8 space-y-4">
        <div className="h-4 w-72 rounded-md bg-muted animate-pulse motion-reduce:animate-none" />
        <div className="h-4 w-40 rounded-md bg-muted/70 animate-pulse motion-reduce:animate-none" />
      </div>

      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-16">
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-7 w-28 rounded-full bg-muted animate-pulse motion-reduce:animate-none" />
            <div className="h-7 w-36 rounded-full bg-muted/70 animate-pulse motion-reduce:animate-none" />
          </div>

          <div className="space-y-3">
            <div className="h-12 sm:h-14 w-full max-w-2xl rounded-2xl bg-muted animate-pulse motion-reduce:animate-none" />
            <div className="h-7 w-full max-w-xl rounded-xl bg-muted/70 animate-pulse motion-reduce:animate-none" />
          </div>

          <div className="space-y-2 max-w-3xl">
            <div className="h-4 w-full rounded bg-muted/60 animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-5/6 rounded bg-muted/60 animate-pulse motion-reduce:animate-none" />
          </div>

          <div className="flex gap-3 pt-2">
            <div className="h-10 w-32 rounded-full bg-muted animate-pulse motion-reduce:animate-none" />
            <div className="h-10 w-32 rounded-full bg-muted/70 animate-pulse motion-reduce:animate-none" />
          </div>
        </section>

        <div className="aspect-video max-h-[640px] w-full rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none" />

        <section className="grid gap-8 md:grid-cols-2">
          <div className="h-64 rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none" />
          <div className="h-64 rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none" />
        </section>
      </div>
    </div>
  );
}

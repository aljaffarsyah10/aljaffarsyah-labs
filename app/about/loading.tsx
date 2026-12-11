export default function AboutLoading() {
  return (
    <div className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-20">
        <section className="space-y-6 max-w-3xl">
          <div className="h-7 w-32 rounded-full bg-muted animate-pulse motion-reduce:animate-none" />
          <div className="h-14 w-full max-w-2xl rounded-2xl bg-muted animate-pulse motion-reduce:animate-none" />
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-muted/70 animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-5/6 rounded bg-muted/70 animate-pulse motion-reduce:animate-none" />
          </div>
        </section>

        <section className="space-y-8">
          <div className="h-9 w-64 rounded-xl bg-muted animate-pulse motion-reduce:animate-none" />
          <div className="grid gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-48 rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none"
              />
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div className="h-9 w-72 rounded-xl bg-muted animate-pulse motion-reduce:animate-none" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-56 rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none"
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

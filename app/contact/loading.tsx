export default function ContactLoading() {
  return (
    <div className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-16">
        <section className="space-y-4 max-w-2xl">
          <div className="h-7 w-32 rounded-full bg-muted animate-pulse motion-reduce:animate-none" />
          <div className="h-12 w-full max-w-lg rounded-2xl bg-muted animate-pulse motion-reduce:animate-none" />
          <div className="h-5 w-full max-w-xl rounded-xl bg-muted/70 animate-pulse motion-reduce:animate-none" />
        </section>

        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="h-[540px] rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none" />
          <div className="space-y-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-28 rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

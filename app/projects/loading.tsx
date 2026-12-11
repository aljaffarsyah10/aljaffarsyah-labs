export default function ProjectsLoading() {
  return (
    <div className="relative min-h-screen pt-28 pb-24 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-12">
        <div className="space-y-4">
          <div className="h-7 w-36 rounded-full bg-muted animate-pulse motion-reduce:animate-none" />
          <div className="h-12 w-72 rounded-2xl bg-muted animate-pulse motion-reduce:animate-none" />
          <div className="h-5 w-full max-w-xl rounded-xl bg-muted/70 animate-pulse motion-reduce:animate-none" />
        </div>

        <div className="h-36 w-full rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none" />

        <div className="flex items-center justify-between px-2">
          <div className="h-4 w-44 rounded bg-muted/70 animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-44 rounded-full border border-border bg-muted/40 animate-pulse motion-reduce:animate-none" />
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[380px] rounded-3xl border border-border bg-muted/40 animate-pulse motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

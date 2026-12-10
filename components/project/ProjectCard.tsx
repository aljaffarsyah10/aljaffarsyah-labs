import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Images, Sparkles } from "lucide-react";
import type { Project } from "@/types/project";
import { TechBadge } from "@/components/project/TechBadge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const summary = project.description || project.tagline || "";
  const galleryCount = project.gallery?.length ?? 0;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 dark:hover:border-sky-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="space-y-4">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-slate-900/95 dark:bg-zinc-950">
          {project.heroImage?.src ? (
            <Image
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-wider text-slate-400">
              No Preview
            </div>
          )}

          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 pr-12">
            <span className="rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-100 shadow-sm backdrop-blur-md">
              {project.numberLabel
                ? `${project.numberLabel} · ${project.category}`
                : project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/20 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200 shadow-sm backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                Featured
              </span>
            )}
          </div>

          <div className="absolute top-3 right-3 rounded-full border border-white/15 bg-slate-950/75 p-1.5 text-slate-200 opacity-0 transition-all group-hover:opacity-100 backdrop-blur-md">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>

          {galleryCount > 0 && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] text-slate-100 shadow-sm backdrop-blur-md">
              <Images className="h-3 w-3" />+{galleryCount}{" "}
              {galleryCount === 1 ? "view" : "views"}
            </span>
          )}
        </div>

        <div>
          <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-indigo-600 dark:group-hover:text-sky-300">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {summary}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
        {project.tags.slice(0, 3).map((tag) => (
          <TechBadge key={tag} label={tag} />
        ))}
      </div>
    </Link>
  );
}

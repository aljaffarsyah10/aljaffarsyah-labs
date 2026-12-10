import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { TechBadge } from "@/components/project/TechBadge";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const visibleTags = project.tags.slice(0, 3);
  const summary = project.description || project.tagline || "";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 p-5 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      <div className="space-y-4">
        {/* Thumbnail Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
          {project.heroImage?.src ? (
            <Image
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-wider text-slate-500">
              Preview Unavailable
            </div>
          )}

          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 to-transparent" />

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-200 backdrop-blur-md shadow-sm">
              {project.numberLabel && (
                <>
                  <span className="text-slate-400">{project.numberLabel}</span>
                  <span className="text-white/25" aria-hidden="true">
                    /
                  </span>
                </>
              )}
              <span>{project.category}</span>
            </span>
          </div>
        </div>

        {/* Title & Summary */}
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-slate-100">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm font-normal leading-relaxed text-slate-300">
            {summary}
          </p>
        </div>
      </div>

      {/* Footer: Tech Badges & Affordance */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <TechBadge key={tag} label={tag} />
          ))}
        </div>
        <span
          aria-hidden="true"
          className="shrink-0 rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

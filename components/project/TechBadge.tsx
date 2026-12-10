interface TechBadgeProps {
  label: string;
}

export function TechBadge({ label }: TechBadgeProps) {
  return (
    <span className="rounded-full border border-indigo-500/15 dark:border-sky-400/20 bg-indigo-500/5 dark:bg-sky-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:text-sky-200">
      {label}
    </span>
  );
}

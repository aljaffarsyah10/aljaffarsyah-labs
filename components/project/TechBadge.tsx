import Link from "next/link";

interface TechBadgeProps {
  label: string;
  href?: string;
}

const badgeClassName =
  "inline-flex items-center rounded-full border border-indigo-500/15 dark:border-sky-400/20 bg-indigo-500/5 dark:bg-sky-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:text-sky-200";

export function TechBadge({ label, href }: TechBadgeProps) {
  if (href) {
    return (
      <Link
        href={href}
        className={`${badgeClassName} transition hover:border-indigo-500/40 dark:hover:border-sky-400/40 hover:bg-indigo-500/10 dark:hover:bg-sky-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
      >
        {label}
      </Link>
    );
  }

  return <span className={badgeClassName}>{label}</span>;
}

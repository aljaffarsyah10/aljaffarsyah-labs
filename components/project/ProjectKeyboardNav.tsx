"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface ProjectKeyboardNavProps {
  previousSlug?: string;
  nextSlug?: string;
}

export function ProjectKeyboardNav({
  previousSlug,
  nextSlug,
}: ProjectKeyboardNavProps) {
  const router = useRouter();

  useEffect(() => {
    if (previousSlug) {
      router.prefetch(`/projects/${previousSlug}`);
    }
    if (nextSlug) {
      router.prefetch(`/projects/${nextSlug}`);
    }
  }, [previousSlug, nextSlug, router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "[" && previousSlug) {
        e.preventDefault();
        router.push(`/projects/${previousSlug}`);
      } else if (e.key === "]" && nextSlug) {
        e.preventDefault();
        router.push(`/projects/${nextSlug}`);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previousSlug, nextSlug, router]);

  return null;
}

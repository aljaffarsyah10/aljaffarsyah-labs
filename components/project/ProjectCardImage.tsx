"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface ProjectCardImageProps {
  src?: string;
  alt: string;
}

export function ProjectCardImage({ src, alt }: ProjectCardImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
        <ImageOff className="h-6 w-6" />
        <span>{src ? "Preview unavailable" : "No Preview"}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      onError={() => setHasError(true)}
      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
    />
  );
}

import { ImageResponse } from "next/og";
import { getAllPublishedProjectSlugs, getProjectBySlug } from "@/lib/projects";

export const alt = "Aljaffarsyah Labs Project Case Study";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPublishedProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title || "Aljaffarsyah Labs Project";
  const tagline =
    project?.tagline ||
    project?.description ||
    "Software Engineering & SaaS Case Study";
  const badge = project?.numberLabel
    ? `PROJECT ${project.numberLabel} · ${project.category.toUpperCase()}`
    : (project?.category || "CASE STUDY").toUpperCase();
  const tags = project?.tags.slice(0, 4) || [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 18% 15%, #1e1b4b 0%, #050816 55%, #06282a 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#38bdf8",
            }}
          >
            ALJAFFARSYAH.LABS
          </span>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#a5b4fc",
              border: "1px solid rgba(165, 180, 252, 0.35)",
              borderRadius: "9999px",
              padding: "8px 18px",
            }}
          >
            {badge}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: "980px",
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#cbd5e1",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            {tagline}
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "20px",
                color: "#e2e8f0",
                background: "rgba(56, 189, 248, 0.14)",
                border: "1px solid rgba(56, 189, 248, 0.3)",
                borderRadius: "9999px",
                padding: "8px 18px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

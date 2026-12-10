import { ImageResponse } from "next/og";

export const alt = "Aljaffarsyah Labs | Software & SaaS Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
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
            "radial-gradient(circle at 20% 20%, #1e1b4b 0%, #050816 55%, #06282a 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "#38bdf8",
          }}
        >
          <span>ALJAFFARSYAH.LABS</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: "960px",
              color: "#ffffff",
            }}
          >
            Engineering-Led SaaS, Monitoring &amp; Desktop Systems
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#cbd5e1",
              maxWidth: "860px",
              lineHeight: 1.4,
            }}
          >
            16 shipped software projects across Next.js 16, Rust, Tauri,
            PostgreSQL, Redis, and Docker.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>SaaS &amp; Productivity</span>
          <span>•</span>
          <span>Monitoring &amp; DevOps</span>
          <span>•</span>
          <span>Rust &amp; Tauri</span>
          <span>•</span>
          <span>GovTech &amp; Data</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

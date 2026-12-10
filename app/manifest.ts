import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aljaffarsyah Labs | Software & SaaS Portfolio",
    short_name: "Aljaffarsyah Labs",
    description:
      "Engineering-led portfolio showcasing 16 shipped SaaS platforms, monitoring tools, Rust/Tauri desktop utilities, and web systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#4f46e5",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

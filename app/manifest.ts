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
    categories: ["developer tools", "productivity", "portfolio"],
    shortcuts: [
      {
        name: "All Projects",
        short_name: "Projects",
        url: "/projects",
        description: "Browse all 16 shipped software projects",
      },
      {
        name: "About the Lab",
        short_name: "About",
        url: "/about",
        description: "Engineering philosophy and core technologies",
      },
      {
        name: "Contact",
        short_name: "Contact",
        url: "/contact",
        description: "Send a project inquiry",
      },
    ],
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

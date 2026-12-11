import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { ScrollToTop } from "@/components/shared/ScrollToTop";
import { AnimatedLinesBackground } from "@/components/shared/AnimatedLinesBackground";
import { getPublishedProjects } from "@/lib/projects";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com"
  ),
  title: {
    default: "Aljaffarsyah Labs | Software & SaaS Portfolio",
    template: "%s | Aljaffarsyah Labs",
  },
  description:
    "Engineering-led portfolio and showcase of high-performance SaaS products, Rust desktop utilities, monitoring platforms, and modern web architectures.",
  keywords: [
    "SaaS",
    "Software Engineering",
    "Next.js",
    "React",
    "TypeScript",
    "Rust",
    "Tauri",
    "Portfolio",
  ],
  authors: [{ name: "Aljaffarsyah" }],
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Aljaffarsyah Labs",
    title: "Aljaffarsyah Labs | Software & SaaS Portfolio",
    description:
      "Engineering-led portfolio and showcase of high-performance SaaS products, Rust desktop utilities, monitoring platforms, and modern web architectures.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aljaffarsyah Labs | Software & SaaS Portfolio",
    description:
      "Engineering-led portfolio and showcase of high-performance SaaS products, Rust desktop utilities, monitoring platforms, and modern web architectures.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const paletteProjects = getPublishedProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    tagline: p.tagline,
    numberLabel: p.numberLabel,
    tags: p.tags,
  }));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Aljaffarsyah Labs",
    url: siteUrl,
    description:
      "Engineering-led portfolio and showcase of 16 shipped SaaS products, monitoring platforms, Rust/Tauri desktop utilities, and web systems.",
    author: {
      "@type": "Person",
      name: "Aljaffarsyah",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/projects?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-indigo-500/20 selection:text-indigo-900 dark:selection:bg-sky-400/25 dark:selection:text-white transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Navbar projects={paletteProjects} />
          <AnimatedLinesBackground />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}

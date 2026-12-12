import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MessageSquare, Clock, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Aljaffarsyah Labs for project inquiries, software architecture, and collaboration.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Aljaffarsyah Labs",
    description:
      "Get in touch with Aljaffarsyah Labs for project inquiries, software architecture, and collaboration.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Aljaffarsyah Labs",
    description:
      "Get in touch with Aljaffarsyah Labs for project inquiries, software architecture, and collaboration.",
  },
};

export default function ContactPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aljaffarsyah.com";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact | Aljaffarsyah Labs",
    description:
      "Get in touch with Aljaffarsyah Labs for project inquiries, software architecture, and collaboration.",
    url: `${siteUrl}/contact`,
    mainEntity: {
      "@type": "Person",
      name: "Aljaffarsyah",
      email: "contact@aljaffarsyah.com",
      url: siteUrl,
    },
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 space-y-16">
        {/* Header */}
        <section className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 dark:border-sky-400/25 bg-indigo-500/10 dark:bg-sky-400/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-indigo-700 dark:text-sky-200">
            Get in Touch
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Let&apos;s build something <span className="gradient-text">exceptional.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            Have a project in mind or looking for technical collaboration? Send
            a public inquiry below or reach out directly via email.
          </p>
        </section>

        {/* Content Layout: Form & Info */}
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Suspense
              fallback={
                <div className="glass-card rounded-3xl border border-border p-8 sm:p-10 h-[520px] animate-pulse" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-3xl border border-border p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 dark:bg-sky-400/10 border border-indigo-500/20 dark:border-sky-400/20 text-indigo-600 dark:text-sky-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Direct Email
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    For direct inquiries and project briefs:
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2.5">
                    <a
                      href="mailto:contact@aljaffarsyah.com"
                      className="inline-block text-sm text-indigo-600 dark:text-sky-300 font-mono underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      contact@aljaffarsyah.com
                    </a>
                    <CopyEmailButton email="contact@aljaffarsyah.com" />
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl border border-border p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 dark:bg-sky-400/10 border border-indigo-500/20 dark:border-sky-400/20 text-indigo-600 dark:text-sky-300">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Response Window
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Typically responds within 1–2 business days.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl border border-border p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 dark:bg-sky-400/10 border border-indigo-500/20 dark:border-sky-400/20 text-indigo-600 dark:text-sky-300">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Collaboration Scope
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    SaaS product engineering, monitoring &amp; DevOps dashboards,
                    local-first Rust/Tauri desktop utilities, and data
                    automation pipelines.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl border border-border p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Privacy Notice
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Your name, email, and message are transmitted solely to
                    respond to your inquiry. No inquiry data is stored in a
                    public database or shared with third parties.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

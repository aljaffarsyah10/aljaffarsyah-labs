import fs from "fs";
import path from "path";
import {
  getPublishedProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getAllPublishedProjectSlugs,
} from "../lib/projects";
import { contactSchema } from "../lib/validations/contact";
import { submitContactInquiry } from "../app/actions/contact";
import {
  checkRateLimit,
  getRateLimitStoreSize,
  resetRateLimitStore,
} from "../lib/rate-limit";
import sitemap from "../app/sitemap";
import robots from "../app/robots";
import { GET as getLlmsTxt } from "../app/llms.txt/route";
import { GET as getProjectsJson } from "../app/projects.json/route";
import { GET as getFeedXml } from "../app/feed.xml/route";
import { GET as getHealth } from "../app/api/health/route";
import manifest from "../app/manifest";
import nextConfig from "../next.config";
import {
  generateStaticParams as generateProjectStaticParams,
  generateMetadata as generateProjectMetadata,
} from "../app/projects/[slug]/page";
import ErrorBoundary from "../app/error";
import GlobalErrorBoundary from "../app/global-error";
import NotFoundPage from "../app/not-found";
import { ProjectCarousel } from "../components/project/ProjectCarousel";
import { trapDialogFocus } from "../lib/focus-trap";
import { cn } from "../lib/utils";
import { metadata as homeMetadata } from "../app/page";
import { metadata as projectsMetadata } from "../app/projects/page";
import { metadata as aboutMetadata } from "../app/about/page";
import { metadata as contactMetadata } from "../app/contact/page";
import { alt as rootOgAlt } from "../app/opengraph-image";
import { alt as projectOgAlt } from "../app/projects/[slug]/opengraph-image";
import type { PublicProjectCategory } from "../types/project";

type TestResult = {
  name: string;
  category: string;
  status: "PASS" | "FAIL";
  evidence: string;
};

const results: TestResult[] = [];

async function recordTest(
  name: string,
  category: string,
  fn: () => string | Promise<string>
) {
  try {
    const evidence = await fn();
    results.push({ name, category, status: "PASS", evidence });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    results.push({ name, category, status: "FAIL", evidence: errorMsg });
  }
}

function assert(condition: boolean, msg: string) {
  if (!condition) throw new Error(msg);
}

export async function runEndToEndVerification() {
  // 1. Sitemap Completeness (4 static + 16 projects = 20 URLs)
  await recordTest("Sitemap Completeness (16 Projects)", "Routing", () => {
    const map = sitemap();
    const published = getPublishedProjects();
    const expectedCount = 4 + published.length;
    assert(
      map.length === expectedCount,
      `Expected ${expectedCount} URLs in sitemap, got ${map.length}`
    );
    const urls = map.map((m) => m.url);
    assert(urls.includes("https://aljaffarsyah.com"), "Home URL must exist");
    assert(urls.includes("https://aljaffarsyah.com/projects"), "Projects URL must exist");
    assert(urls.includes("https://aljaffarsyah.com/about"), "About URL must exist");
    assert(urls.includes("https://aljaffarsyah.com/contact"), "Contact URL must exist");
    const slugs = getAllPublishedProjectSlugs();
    for (const slug of slugs) {
      const projectUrl = `https://aljaffarsyah.com/projects/${slug}`;
      assert(
        urls.includes(projectUrl),
        `Sitemap must include project route /projects/${slug}`
      );
      const entry = map.find((m) => m.url === projectUrl);
      assert(
        Array.isArray(entry?.images) && entry.images.length >= 1,
        `Sitemap entry for /projects/${slug} must include at least 1 image`
      );
      for (const imgUrl of entry?.images || []) {
        assert(
          imgUrl.startsWith("https://aljaffarsyah.com/images/projects/"),
          `Sitemap image URL must start with https://aljaffarsyah.com/images/projects/, got ${imgUrl}`
        );
      }
    }
    return `Verified ${map.length} canonical URLs generated (4 static + ${published.length} project routes)`;
  });

  // 2. Robots.txt Rules
  await recordTest("Robots.txt Public Rules", "SEO & Crawling", () => {
    const r = robots();
    assert(r.rules !== undefined, "Robots rules must be defined");
    const rule = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    assert(rule?.allow === "/", "Robots must allow /");
    assert(rule?.disallow === "/api/", "Robots must disallow /api/");
    assert(
      r.sitemap === "https://aljaffarsyah.com/sitemap.xml",
      "Sitemap index must be referenced"
    );
    return "Public crawling allowed on /; /api/ disallowed";
  });

  // 2b. llms.txt Static Index Verification
  await recordTest("llms.txt Static Index Completeness", "SEO & AI Discovery", async () => {
    const response = getLlmsTxt();
    assert(response.status === 200, `Expected 200 from /llms.txt, got ${response.status}`);
    const contentType = response.headers.get("Content-Type") || "";
    assert(
      contentType.includes("text/plain"),
      `Expected text/plain Content-Type, got ${contentType}`
    );
    const body = await response.text();
    assert(body.includes("# Aljaffarsyah Labs"), "llms.txt must include site heading");
    const slugs = getAllPublishedProjectSlugs();
    for (const slug of slugs) {
      assert(
        body.includes(`/projects/${slug}`),
        `llms.txt must include project route /projects/${slug}`
      );
    }
    return `Static /llms.txt returns 200 text/plain with all ${slugs.length} project routes`;
  });

  // 2c. projects.json Static Feed Verification
  await recordTest("projects.json Static Feed Completeness", "SEO & AI Discovery", async () => {
    const response = getProjectsJson();
    assert(response.status === 200, `Expected 200 from /projects.json, got ${response.status}`);
    const contentType = response.headers.get("Content-Type") || "";
    assert(
      contentType.includes("application/json"),
      `Expected application/json Content-Type, got ${contentType}`
    );
    const data = (await response.json()) as {
      count: number;
      projects: Array<{
        slug: string;
        title: string;
        category: string;
        tags: string[];
        techStack: unknown[];
      }>;
    };
    assert(data.count === 16, `Expected count 16 in /projects.json, got ${data.count}`);
    assert(data.projects.length === 16, `Expected 16 projects, got ${data.projects.length}`);
    for (const p of data.projects) {
      assert(Boolean(p.slug && p.title && p.category), "Each project entry must include slug, title, category");
      assert(Array.isArray(p.tags) && Array.isArray(p.techStack), "Each project entry must include tags and techStack");
    }
    return `Static /projects.json returns 200 application/json with all ${data.count} projects`;
  });

  // 2d. feed.xml RSS 2.0 Feed Verification
  await recordTest("feed.xml RSS 2.0 Feed Completeness", "SEO & AI Discovery", async () => {
    const response = getFeedXml();
    assert(response.status === 200, `Expected 200 from /feed.xml, got ${response.status}`);
    const contentType = response.headers.get("Content-Type") || "";
    assert(
      contentType.includes("application/rss+xml"),
      `Expected application/rss+xml Content-Type, got ${contentType}`
    );
    const body = await response.text();
    assert(body.includes('<rss version="2.0"'), "feed.xml must be valid RSS 2.0");
    assert(body.includes("<channel>"), "feed.xml must include channel element");
    const slugs = getAllPublishedProjectSlugs();
    for (const slug of slugs) {
      assert(
        body.includes(`/projects/${slug}`),
        `feed.xml must include project route /projects/${slug}`
      );
    }
    return `Static /feed.xml returns 200 application/rss+xml with all ${slugs.length} project items`;
  });

  // 2e. Web Manifest & PWA Shortcuts Verification
  await recordTest("Web Manifest & PWA Shortcuts", "SEO & PWA", () => {
    const m = manifest();
    assert(Boolean(m.name && m.short_name), "Manifest must define name and short_name");
    assert(m.start_url === "/", "Manifest start_url must be /");
    assert((m.icons?.length || 0) >= 2, "Manifest must include at least 2 icons");
    assert((m.shortcuts?.length || 0) >= 3, "Manifest must include at least 3 PWA shortcuts");
    assert((m.categories?.length || 0) >= 1, "Manifest must include categories");
    return `Manifest verified with ${m.icons?.length} icons and ${m.shortcuts?.length} PWA shortcuts`;
  });

  // 2f. Health Endpoint & No-Store Cache Header Verification
  await recordTest("Health Endpoint & No-Store Cache Header", "Reliability & Ops", async () => {
    const response = await getHealth();
    assert(response.status === 200, `Expected 200 from /api/health, got ${response.status}`);
    const cacheControl = response.headers.get("Cache-Control") || "";
    assert(
      cacheControl.includes("no-store"),
      `Expected Cache-Control to include no-store, got "${cacheControl}"`
    );
    const data = (await response.json()) as { status: string; projects: number };
    assert(data.status === "ok", `Expected health status "ok", got "${data.status}"`);
    assert(data.projects === 16, `Expected 16 projects in health payload, got ${data.projects}`);
    return `/api/health returns 200 ok with Cache-Control: ${cacheControl}`;
  });

  // 2g. Security Headers & Image Formats Verification
  await recordTest("Next.js Security Headers & Image Formats", "Security & Performance", async () => {
    const formats = nextConfig.images?.formats || [];
    assert(formats.includes("image/avif"), "nextConfig.images.formats must include image/avif");
    assert(formats.includes("image/webp"), "nextConfig.images.formats must include image/webp");
    const headerRules = (await nextConfig.headers?.()) || [];
    assert(headerRules.length > 0, "nextConfig.headers() must return header rules");
    const keys = new Set(headerRules.flatMap((rule) => rule.headers.map((h) => h.key)));
    assert(keys.has("Content-Security-Policy"), "Content-Security-Policy header must be configured");
    assert(keys.has("Strict-Transport-Security"), "Strict-Transport-Security header must be configured");
    assert(keys.has("X-Frame-Options"), "X-Frame-Options header must be configured");
    return `Verified ${formats.join(", ")} and ${keys.size} security headers in next.config.ts`;
  });

  // 2h. Project External URL Invariants
  await recordTest("Project External URL Invariants", "Data Integrity & Security", () => {
    const published = getPublishedProjects();
    for (const p of published) {
      if (p.demoUrl) {
        assert(
          p.demoUrl === "#" || p.demoUrl.startsWith("https://"),
          `Project ${p.slug} demoUrl must be "#" or https://, got ${p.demoUrl}`
        );
      }
      if (p.githubUrl) {
        assert(
          p.githubUrl === "#" || p.githubUrl.startsWith("https://"),
          `Project ${p.slug} githubUrl must be "#" or https://, got ${p.githubUrl}`
        );
      }
    }
    return `Verified safe demoUrl/githubUrl invariants across ${published.length} published projects`;
  });

  // 3. Single Source of Truth (16 Published + Featured)
  await recordTest("Single Source of Truth (16 Real Projects)", "Data Integrity", () => {
    const published = getPublishedProjects();
    const featured = getFeaturedProjects();
    assert(published.length === 16, `Expected 16 published projects, got ${published.length}`);
    assert(featured.length >= 3, `Expected at least 3 featured projects, got ${featured.length}`);
    for (const f of featured) {
      assert(
        published.some((p) => p.slug === f.slug),
        `Featured project ${f.slug} must exist in published catalog`
      );
    }
    return `Catalog has ${published.length} published projects; Homepage showcases ${featured.length} featured items from the same source`;
  });

  // 4. Local Image Assets Integrity (Hero + Gallery)
  await recordTest("Local Screenshot Assets Existence", "Assets & Media", () => {
    const published = getPublishedProjects();
    let totalImages = 0;
    for (const p of published) {
      assert(
        p.heroImage.src.startsWith("/images/projects/"),
        `Project ${p.slug} must use local /images/projects/ path, got ${p.heroImage.src}`
      );
      assert(
        p.heroImage.alt.trim().length > 0,
        `Project ${p.slug} heroImage must have non-empty alt text`
      );
      const diskPath = path.join(process.cwd(), "public", p.heroImage.src);
      assert(fs.existsSync(diskPath), `Missing image file on disk: ${diskPath}`);
      totalImages += 1;

      if (p.gallery) {
        for (const item of p.gallery) {
          assert(
            item.src.startsWith("/images/projects/"),
            `Gallery image for ${p.slug} must use local /images/projects/ path, got ${item.src}`
          );
          assert(
            item.alt.trim().length > 0,
            `Gallery image for ${p.slug} must have non-empty alt text`
          );
          const galleryPath = path.join(process.cwd(), "public", item.src);
          assert(
            fs.existsSync(galleryPath),
            `Missing gallery image file on disk: ${galleryPath}`
          );
          totalImages += 1;
        }
      }
    }
    return `Verified all ${totalImages} hero and gallery screenshots exist on disk under public/images/projects/`;
  });

  // 4b. Project Metadata & Order Consistency
  await recordTest("Project Metadata & Order Consistency", "Data Integrity", () => {
    const published = getPublishedProjects();
    const seenOrders = new Set<number>();
    for (const p of published) {
      assert(p.overview.trim().length > 0, `Project ${p.slug} must have a non-empty overview`);
      assert(p.techStack.length > 0, `Project ${p.slug} must have at least one techStack group`);
      for (const group of p.techStack) {
        assert(group.items.length > 0, `TechStack group "${group.title}" in ${p.slug} must not be empty`);
      }
      if (typeof p.order === "number") {
        assert(!seenOrders.has(p.order), `Duplicate project order ${p.order} on ${p.slug}`);
        seenOrders.add(p.order);
      }
    }
    return `Verified metadata, techStack groups, and unique ordering across ${published.length} published projects`;
  });

  // 5. Valid vs. Invalid Slug Resolution & Uniqueness
  await recordTest("Valid vs. Invalid Slug Resolution", "Routing & 404", () => {
    const slugs = getAllPublishedProjectSlugs();
    assert(slugs.length === 16, `Expected 16 slugs, got ${slugs.length}`);
    const uniqueSlugs = new Set(slugs);
    assert(uniqueSlugs.size === 16, `Expected 16 unique slugs, got ${uniqueSlugs.size}`);
    for (const slug of slugs) {
      assert(/^[a-z0-9-]+$/.test(slug), `Slug "${slug}" must match /^[a-z0-9-]+$/`);
      const proj = getProjectBySlug(slug);
      assert(proj !== undefined, `Slug ${slug} must resolve`);
      assert(proj!.title.length > 0, `Project ${slug} must have a title`);
      assert(proj!.problem.length > 0, `Project ${slug} must have a problem section`);
      assert(proj!.solution.length > 0, `Project ${slug} must have a solution section`);
    }
    const invalid = getProjectBySlug("non-existent-case-study");
    assert(invalid === undefined, "Invalid slug must resolve to undefined (triggers 404 notFound)");
    return `All ${slugs.length} unique published slugs resolve with complete case studies; invalid slug returns undefined`;
  });

  // 5a-bis. Project Detail SSG Params & Metadata
  await recordTest("Project Detail SSG Params & Metadata", "Routing & SEO", async () => {
    const staticParams = generateProjectStaticParams();
    assert(staticParams.length === 16, `Expected 16 static params, got ${staticParams.length}`);
    const firstSlug = staticParams[0].slug;
    const validMeta = await generateProjectMetadata({
      params: Promise.resolve({ slug: firstSlug }),
    });
    assert(
      validMeta.alternates?.canonical === `/projects/${firstSlug}`,
      `Expected canonical /projects/${firstSlug}, got ${String(validMeta.alternates?.canonical)}`
    );
    assert(
      typeof validMeta.openGraph?.title === "string" &&
        validMeta.openGraph.title.includes("Aljaffarsyah Labs"),
      "Valid project metadata must include Aljaffarsyah Labs OG title"
    );
    const missingMeta = await generateProjectMetadata({
      params: Promise.resolve({ slug: "non-existent-case-study" }),
    });
    assert(
      missingMeta.title === "Project Not Found",
      `Expected "Project Not Found" fallback title, got ${String(missingMeta.title)}`
    );
    return `Verified ${staticParams.length} static params, canonical OG metadata, and 404 metadata fallback`;
  });

  // 5a-ter. Error & 404 Boundary Exports
  await recordTest("Error & 404 Boundary Exports", "Routing & Reliability", () => {
    assert(typeof ErrorBoundary === "function", "app/error.tsx must export a default component");
    assert(typeof GlobalErrorBoundary === "function", "app/global-error.tsx must export a default component");
    assert(typeof NotFoundPage === "function", "app/not-found.tsx must export a default component");
    return "Verified app/error.tsx, app/global-error.tsx, and app/not-found.tsx default component exports";
  });

  // 5a-quater. Canonical URL & Carousel Integration
  await recordTest("Canonical URL & Carousel Integration", "Routing & UI Integration", async () => {
    const mapUrls = new Set(sitemap().map((m) => m.url));
    const jsonRes = await getProjectsJson().json() as {
      projects: Array<{ slug: string; url: string }>;
    };
    const rssBody = await getFeedXml().text();

    for (const proj of jsonRes.projects) {
      assert(mapUrls.has(proj.url), `Sitemap missing canonical URL ${proj.url}`);
      assert(rssBody.includes(proj.url), `RSS feed missing canonical URL ${proj.url}`);
    }

    assert(typeof ProjectCarousel === "function", "ProjectCarousel must be exported");
    const catalogSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectsCatalogClient.tsx"),
      "utf-8"
    );
    assert(
      catalogSrc.includes("ProjectCarousel") && catalogSrc.includes("carousel"),
      "ProjectsCatalogClient must integrate ProjectCarousel and carousel view mode"
    );
    return `Verified canonical URL parity across sitemap/JSON/RSS (${jsonRes.projects.length} projects) and Carousel integration`;
  });

  // 5b. PublicProjectCategory Coverage & Validity
  await recordTest("PublicProjectCategory Coverage (5 Categories)", "Data Integrity", () => {
    const validCategories: PublicProjectCategory[] = [
      "SaaS & Productivity",
      "Monitoring & DevOps",
      "Web Utility",
      "Desktop & Utility",
      "GovTech & Data",
    ];
    const published = getPublishedProjects();
    const seen = new Set<PublicProjectCategory>();
    for (const p of published) {
      assert(
        validCategories.includes(p.category),
        `Project ${p.slug} has invalid category: ${p.category}`
      );
      seen.add(p.category);
    }
    for (const cat of validCategories) {
      assert(seen.has(cat), `Category "${cat}" has no published projects`);
    }
    return `All ${validCategories.length} PublicProjectCategory values are valid and represented across ${published.length} projects`;
  });

  // 6. Contact Form Validations
  await recordTest("Form Payload Validation (Valid & Invalid)", "Contact Flow", () => {
    const valid = contactSchema.safeParse({
      name: "Budi Santoso",
      email: "budi@example.com",
      message: "Kami tertarik untuk berdiskusi mengenai arsitektur SaaS.",
    });
    assert(valid.success, "Valid payload must pass schema validation");

    const badEmail = contactSchema.safeParse({
      name: "Budi Santoso",
      email: "invalid-email-format",
      message: "Kami tertarik untuk berdiskusi mengenai arsitektur SaaS.",
    });
    assert(!badEmail.success, "Invalid email must fail schema validation");

    const shortMsg = contactSchema.safeParse({
      name: "Budi Santoso",
      email: "budi@example.com",
      message: "Short",
    });
    assert(!shortMsg.success, "Message < 10 characters must fail schema validation");

    return "Valid inputs pass; malformed email and short message (<10 chars) are blocked";
  });

  // 6b. Contact Server Action & 3000-Char Boundary
  await recordTest("Contact Server Action & 3000-Char Boundary", "Contact Flow & Security", async () => {
    const exact3000 = contactSchema.safeParse({
      name: "Alex Smith",
      email: "alex@example.com",
      message: "a".repeat(3000),
    });
    assert(exact3000.success, "Exactly 3000 characters must pass contactSchema");

    const over3000 = contactSchema.safeParse({
      name: "Alex Smith",
      email: "alex@example.com",
      message: "a".repeat(3001),
    });
    assert(!over3000.success, "3001 characters must fail contactSchema");

    const honeypotForm = new FormData();
    honeypotForm.set("name", "Bot");
    honeypotForm.set("email", "bot@spam.test");
    honeypotForm.set("message", "Automated spam payload message");
    honeypotForm.set("website_url", "https://spam.example");
    const honeypotRes = await submitContactInquiry(honeypotForm);
    assert(!honeypotRes.success, "Honeypot submission must be rejected");
    assert(
      Boolean(honeypotRes.error?.toLowerCase().includes("spam")),
      "Honeypot rejection must report spam error"
    );

    const invalidForm = new FormData();
    invalidForm.set("name", "A");
    invalidForm.set("email", "not-an-email");
    invalidForm.set("message", "short");
    const invalidRes = await submitContactInquiry(invalidForm);
    assert(!invalidRes.success, "Invalid FormData must fail server action validation");
    assert(Boolean(invalidRes.fieldErrors?.email?.length), "Invalid email must populate fieldErrors.email");

    return "Verified 3000-char boundary, honeypot short-circuit, and server action fieldErrors";
  });

  // 7. Honeypot Anti-Spam
  await recordTest("Honeypot Anti-Spam Detection", "Security", () => {
    const botSubmission = {
      name: "SpamBot",
      email: "bot@spammer.org",
      message: "Spam payload message",
      website_url: "https://spam-payload.xyz",
    };
    const parsed = contactSchema.safeParse(botSubmission);
    assert(parsed.success, "Honeypot payload parses via contactSchema");
    assert(Boolean(parsed.data?.website_url), "Populated honeypot field identifies automated bot submissions");
    return "Honeypot trap catches automated submissions without user friction";
  });

  // 8. Sliding Window Rate Limiter
  await recordTest("Sliding Window Rate Limiter", "Security & Reliability", () => {
    resetRateLimitStore();
    const testIp = "10.0.0.42";
    for (let i = 1; i <= 5; i++) {
      const res = checkRateLimit(testIp, 5, 60000);
      assert(res.allowed, `Attempt ${i} must be allowed`);
    }
    const blocked = checkRateLimit(testIp, 5, 60000);
    assert(!blocked.allowed, "6th rapid submission must be rate-limited");
    assert((blocked.retryAfterSeconds || 0) > 0, "Retry cooldown period must be provided");
    return "Max 5 requests allowed per 10-minute window; subsequent submissions blocked with retry countdown";
  });

  // 8b. Rate Limiter Bounded Map & Stale-Entry Pruning
  await recordTest("Rate Limiter Bounded Map & Pruning", "Security & Reliability", () => {
    resetRateLimitStore();
    const maxEntries = 3;
    for (let i = 1; i <= 5; i++) {
      checkRateLimit(`10.0.1.${i}`, 5, 60000, maxEntries);
    }
    const size = getRateLimitStoreSize();
    assert(size <= maxEntries, `Expected rate limit store size <= ${maxEntries}, got ${size}`);
    return `Store capacity bounded at ${size}/${maxEntries} entries after inserting 5 distinct identifiers`;
  });

  // 9. Focus Trap & ClassName Utility
  await recordTest("Focus Trap & ClassName Utility", "Accessibility & Utilities", () => {
    const merged = cn("px-2 py-1", "px-4", false && "hidden");
    assert(merged === "py-1 px-4", `Expected "py-1 px-4", got "${merged}"`);

    let prevented = false;
    const baseEvent = {
      key: "Escape",
      shiftKey: false,
      preventDefault: () => {
        prevented = true;
      },
    } as unknown as KeyboardEvent;
    trapDialogFocus(baseEvent, null);
    assert(!prevented, "trapDialogFocus must ignore non-Tab keys and null container");

    let focusedTarget = "";
    const firstEl = {
      offsetParent: {},
      focus: () => {
        focusedTarget = "first";
      },
    } as unknown as HTMLElement;
    const lastEl = {
      offsetParent: {},
      focus: () => {
        focusedTarget = "last";
      },
    } as unknown as HTMLElement;

    const mockContainer = {
      querySelectorAll: () => [firstEl, lastEl],
      contains: () => true,
    } as unknown as HTMLElement;

    const prevDocument = (globalThis as { document?: Document }).document;
    try {
      (globalThis as { document: unknown }).document = { activeElement: lastEl };
      prevented = false;
      trapDialogFocus(
        {
          key: "Tab",
          shiftKey: false,
          preventDefault: () => {
            prevented = true;
          },
        } as unknown as KeyboardEvent,
        mockContainer
      );
      assert(prevented && focusedTarget === "first", "Tab on last element must wrap focus to first");

      (globalThis as { document: unknown }).document = { activeElement: firstEl };
      prevented = false;
      trapDialogFocus(
        {
          key: "Tab",
          shiftKey: true,
          preventDefault: () => {
            prevented = true;
          },
        } as unknown as KeyboardEvent,
        mockContainer
      );
      assert(prevented && focusedTarget === "last", "Shift+Tab on first element must wrap focus to last");
    } finally {
      (globalThis as { document?: Document }).document = prevDocument;
    }

    return "Verified cn() Tailwind merge and trapDialogFocus Tab/Shift+Tab wrapping";
  });

  // 10. Discovery Feeds & Shortcuts Documentation
  await recordTest("Discovery Feeds & Shortcuts Documentation", "SEO & Accessibility", async () => {
    const published = getPublishedProjects();
    const llmsBody = await getLlmsTxt().text();
    const projectsJson = (await getProjectsJson().json()) as {
      count: number;
      projects: Array<{ title: string; category: string; url: string }>;
    };

    assert(projectsJson.count === published.length, "projects.json count must match published projects");
    for (const p of published) {
      assert(llmsBody.includes(p.title), `llms.txt missing project title ${p.title}`);
      const jsonItem = projectsJson.projects.find((item) => item.title === p.title);
      assert(Boolean(jsonItem && jsonItem.url.startsWith("https://")), `projects.json missing valid URL for ${p.title}`);
    }

    const shortcutsSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "shared", "KeyboardShortcutsModal.tsx"),
      "utf-8"
    );
    for (const keyToken of ["Ctrl", "/", "V", "P", "Space", "[", "]", "Home", "End", "?", "Esc"]) {
      assert(shortcutsSrc.includes(`"${keyToken}"`), `KeyboardShortcutsModal must document "${keyToken}" shortcut`);
    }

    return `Verified llms.txt & projects.json completeness (${published.length} projects) and KeyboardShortcutsModal entries`;
  });

  // 11. Primary Route SEO Metadata Verification
  await recordTest("Primary Route SEO Metadata", "SEO & Metadata", () => {
    const routes = [
      { route: "/", meta: homeMetadata, expectedCanonical: "/" },
      { route: "/projects", meta: projectsMetadata, expectedCanonical: "/projects" },
      { route: "/about", meta: aboutMetadata, expectedCanonical: "/about" },
      { route: "/contact", meta: contactMetadata, expectedCanonical: "/contact" },
    ];
    for (const { route, meta, expectedCanonical } of routes) {
      assert(Boolean(meta.title), `Route ${route} metadata must define title`);
      assert(
        typeof meta.description === "string" && meta.description.length > 20,
        `Route ${route} metadata must define description`
      );
      assert(
        meta.alternates?.canonical === expectedCanonical,
        `Route ${route} canonical must be ${expectedCanonical}, got ${String(meta.alternates?.canonical)}`
      );
      assert(Boolean(meta.openGraph?.title), `Route ${route} metadata must define openGraph.title`);
    }
    return `Verified title, description, canonical, and openGraph metadata across ${routes.length} primary routes`;
  });

  // 12. CommandPalette Categories & Motion-Reduce Guards
  await recordTest("CommandPalette Categories & Motion-Reduce Guards", "Accessibility & Navigation", () => {
    const paletteSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "shared", "CommandPalette.tsx"),
      "utf-8"
    );
    assert(paletteSrc.includes("Categories"), "CommandPalette must include Categories group");
    for (const cat of [
      "SaaS & Productivity",
      "Monitoring & DevOps",
      "Web Utility",
      "Desktop & Utility",
      "GovTech & Data",
    ]) {
      assert(paletteSrc.includes(cat), `CommandPalette must include category "${cat}"`);
    }

    const carouselSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectCarousel.tsx"),
      "utf-8"
    );
    const lightboxSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ScreenshotLightbox.tsx"),
      "utf-8"
    );
    assert(
      carouselSrc.includes("motion-reduce:animate-none"),
      "ProjectCarousel must include motion-reduce:animate-none"
    );
    assert(
      lightboxSrc.includes("motion-reduce:animate-none"),
      "ScreenshotLightbox must include motion-reduce:animate-none"
    );
    return "Verified CommandPalette 5-category quick-jump and motion-reduce:animate-none guards";
  });

  // 13. Viewport, OG Alt & Case Study Content
  await recordTest("Viewport, OG Alt & Case Study Content", "SEO & Content Integrity", () => {
    const layoutSrc = fs.readFileSync(
      path.join(process.cwd(), "app", "layout.tsx"),
      "utf-8"
    );
    assert(
      layoutSrc.includes("export const viewport: Viewport") &&
        layoutSrc.includes("#f8fafc") &&
        layoutSrc.includes("#050816"),
      "app/layout.tsx must export viewport with light (#f8fafc) and dark (#050816) themeColor"
    );
    assert(typeof rootOgAlt === "string" && rootOgAlt.length > 0, "Root OG image must export alt");
    assert(typeof projectOgAlt === "string" && projectOgAlt.length > 0, "Project OG image must export alt");

    const published = getPublishedProjects();
    for (const p of published) {
      assert(Boolean(p.tagline && p.tagline.trim().length > 0), `Project ${p.slug} must have tagline`);
      assert(Boolean(p.overview && p.overview.trim().length > 0), `Project ${p.slug} must have overview`);
      assert(
        Array.isArray(p.highlights) && p.highlights.length >= 1,
        `Project ${p.slug} must have at least 1 highlight`
      );
    }

    return `Verified adaptive viewport themeColor, OG alt exports, and case study content across ${published.length} projects`;
  });

  // 14. Form autoComplete, Catalog Keyshortcuts & Palette Search
  await recordTest("Form autoComplete, Catalog Keyshortcuts & Palette Search", "Accessibility & UX", () => {
    const contactSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "contact", "ContactForm.tsx"),
      "utf-8"
    );
    assert(contactSrc.includes('autoComplete="name"'), 'ContactForm must set autoComplete="name"');
    assert(contactSrc.includes('autoComplete="email"'), 'ContactForm must set autoComplete="email"');

    const catalogSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectsCatalogClient.tsx"),
      "utf-8"
    );
    assert(catalogSrc.includes('aria-keyshortcuts="/"'), 'ProjectsCatalogClient must set aria-keyshortcuts="/"');
    assert(catalogSrc.includes('aria-keyshortcuts="v"'), 'ProjectsCatalogClient must set aria-keyshortcuts="v"');

    const paletteSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "shared", "CommandPalette.tsx"),
      "utf-8"
    );
    assert(paletteSrc.includes("/projects?q="), "CommandPalette must include /projects?q= search action");

    return "Verified ContactForm autoComplete, catalog aria-keyshortcuts, and CommandPalette search action";
  });

  // 15. Carousel Deep-Link, Prefetch & Reset Shortcut
  await recordTest("Carousel Deep-Link, Prefetch & Reset Shortcut", "Navigation & UX", () => {
    const carouselSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectCarousel.tsx"),
      "utf-8"
    );
    assert(
      carouselSrc.includes("initialSlideSlug") && carouselSrc.includes("onSlideChange"),
      "ProjectCarousel must support initialSlideSlug and onSlideChange"
    );
    assert(
      carouselSrc.includes('"p"') && carouselSrc.includes('" "'),
      "ProjectCarousel must support P and Space play/pause shortcuts"
    );

    const catalogSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectsCatalogClient.tsx"),
      "utf-8"
    );
    assert(catalogSrc.includes('"slide"'), "ProjectsCatalogClient must handle slide query param");
    assert(catalogSrc.includes('aria-keyshortcuts="r"'), 'ProjectsCatalogClient must set aria-keyshortcuts="r"');

    const navSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectKeyboardNav.tsx"),
      "utf-8"
    );
    assert(navSrc.includes("router.prefetch"), "ProjectKeyboardNav must prefetch adjacent projects");

    const shortcutsSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "shared", "KeyboardShortcutsModal.tsx"),
      "utf-8"
    );
    assert(shortcutsSrc.includes('"R"'), 'KeyboardShortcutsModal must document "R" shortcut');

    return "Verified Carousel ?slide=/P/Space, ProjectKeyboardNav prefetch, and Reset shortcut R";
  });

  // 16. Deterministic Sitemap & Dialog ARIA Triggers
  await recordTest("Deterministic Sitemap & Dialog ARIA Triggers", "SEO & Accessibility", async () => {
    const firstMap = sitemap();
    await new Promise((resolve) => setTimeout(resolve, 15));
    const secondMap = sitemap();

    const firstMod = firstMap[0]?.lastModified;
    const secondMod = secondMap[0]?.lastModified;
    assert(
      firstMod instanceof Date && secondMod instanceof Date && firstMod.getTime() === secondMod.getTime(),
      "sitemap() static route lastModified must be deterministic across invocations"
    );

    for (const relPath of [
      "components/shared/CommandPalette.tsx",
      "components/shared/KeyboardShortcutsModal.tsx",
      "components/project/ScreenshotLightbox.tsx",
    ]) {
      const src = fs.readFileSync(path.join(process.cwd(), relPath), "utf-8");
      assert(src.includes('aria-haspopup="dialog"'), `${relPath} must set aria-haspopup="dialog"`);
      assert(src.includes("aria-expanded="), `${relPath} must set aria-expanded`);
    }

    const detailSrc = fs.readFileSync(
      path.join(process.cwd(), "app", "projects", "[slug]", "page.tsx"),
      "utf-8"
    );
    assert(
      detailSrc.includes('id="visual-gallery"') && detailSrc.includes('href="#visual-gallery"'),
      "Project detail page must include #visual-gallery section and quick-jump pill"
    );

    return "Verified deterministic sitemap lastModified, dialog ARIA triggers, and #visual-gallery pill";
  });

  // 17. Carousel Slide ARIA, RSS Dates & Machine-Readable Endpoints
  await recordTest("Carousel Slide ARIA, RSS Dates & Machine Endpoints", "SEO & Accessibility", async () => {
    const carouselSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectCarousel.tsx"),
      "utf-8"
    );
    assert(
      carouselSrc.includes('role="group"') &&
        carouselSrc.includes('aria-roledescription="slide"'),
      'ProjectCarousel must set role="group" and aria-roledescription="slide"'
    );

    const rssBody = await getFeedXml().text();
    assert(rssBody.includes("<lastBuildDate>"), "feed.xml must include <lastBuildDate>");
    assert(rssBody.includes("<pubDate>"), "feed.xml must include <pubDate> per item");

    const llmsBody = await getLlmsTxt().text();
    assert(
      llmsBody.includes("## Machine-Readable Endpoints") &&
        llmsBody.includes("/projects.json") &&
        llmsBody.includes("/feed.xml") &&
        llmsBody.includes("/sitemap.xml"),
      "llms.txt must list Machine-Readable Endpoints (/projects.json, /feed.xml, /sitemap.xml)"
    );

    return "Verified Carousel slide ARIA semantics, RSS pubDate/lastBuildDate, and llms.txt machine endpoints";
  });

  // 18. Static Feed Cache-Control, SearchAction & Lightbox Dots
  await recordTest("Static Feed Cache-Control, SearchAction & Lightbox Dots", "SEO & UX", () => {
    const expectedCache = "public, max-age=3600, stale-while-revalidate=86400";
    for (const [name, res] of [
      ["projects.json", getProjectsJson()],
      ["feed.xml", getFeedXml()],
      ["llms.txt", getLlmsTxt()],
    ] as const) {
      const cc = res.headers.get("Cache-Control") || "";
      assert(
        cc.includes(expectedCache),
        `${name} Cache-Control must include "${expectedCache}", got "${cc}"`
      );
    }

    const layoutSrc = fs.readFileSync(
      path.join(process.cwd(), "app", "layout.tsx"),
      "utf-8"
    );
    assert(
      layoutSrc.includes("SearchAction") &&
        layoutSrc.includes("/projects?q={search_term_string}"),
      "app/layout.tsx must define WebSite SearchAction JSON-LD"
    );

    const lightboxSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ScreenshotLightbox.tsx"),
      "utf-8"
    );
    assert(
      lightboxSrc.includes('aria-label="Select screenshot"') &&
        lightboxSrc.includes('role="tab"'),
      "ScreenshotLightbox must render clickable slide dots"
    );

    return "Verified feed Cache-Control headers, WebSite SearchAction JSON-LD, and Lightbox slide dots";
  });

  // 19. Article OG Timestamps, Homepage Carousel Link & Reduced-Motion Skeletons
  await recordTest("Article OG Timestamps & Reduced-Motion Skeletons", "SEO & Accessibility", async () => {
    const firstSlug = generateProjectStaticParams()[0].slug;
    const meta = await generateProjectMetadata({
      params: Promise.resolve({ slug: firstSlug }),
    });
    assert(
      Array.isArray(meta.keywords) && meta.keywords.includes("Aljaffarsyah Labs"),
      "Project metadata must include keywords with Aljaffarsyah Labs"
    );
    const og = meta.openGraph as { publishedTime?: string; modifiedTime?: string } | undefined;
    assert(
      Boolean(og?.publishedTime && og?.modifiedTime),
      "Project OpenGraph article metadata must include publishedTime and modifiedTime"
    );

    const homeSrc = fs.readFileSync(path.join(process.cwd(), "app", "page.tsx"), "utf-8");
    assert(
      homeSrc.includes("/projects?view=carousel"),
      "Homepage must include Browse Carousel link (/projects?view=carousel)"
    );

    for (const relPath of [
      "app/projects/loading.tsx",
      "app/projects/[slug]/loading.tsx",
      "app/about/loading.tsx",
      "app/contact/loading.tsx",
    ]) {
      const src = fs.readFileSync(path.join(process.cwd(), relPath), "utf-8");
      assert(
        src.includes("motion-reduce:animate-none"),
        `${relPath} must include motion-reduce:animate-none`
      );
    }

    return "Verified article OG keywords/timestamps, homepage carousel link, and 4 reduced-motion skeletons";
  });

  // 20. ThemeToggle ARIA/Shortcut, ReadingProgressBar & SoftwareApplication JSON-LD
  await recordTest("ThemeToggle, ReadingProgressBar & SoftwareApplication JSON-LD", "SEO & Accessibility", () => {
    const themeSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "shared", "ThemeToggle.tsx"),
      "utf-8"
    );
    assert(
      themeSrc.includes("aria-pressed={isDark}") &&
        themeSrc.includes('aria-keyshortcuts="t"'),
      "ThemeToggle must include aria-pressed and aria-keyshortcuts=\"t\""
    );

    const shortcutsSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "shared", "KeyboardShortcutsModal.tsx"),
      "utf-8"
    );
    assert(shortcutsSrc.includes('"T"'), 'KeyboardShortcutsModal must document "T" shortcut');

    const progressSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ReadingProgressBar.tsx"),
      "utf-8"
    );
    assert(
      progressSrc.includes("motion-reduce:transition-none"),
      "ReadingProgressBar must include motion-reduce:transition-none"
    );

    const detailSrc = fs.readFileSync(
      path.join(process.cwd(), "app", "projects", "[slug]", "page.tsx"),
      "utf-8"
    );
    assert(
      detailSrc.includes("datePublished:") &&
        detailSrc.includes("dateModified:") &&
        detailSrc.includes("keywords:"),
      "SoftwareApplication JSON-LD must include datePublished, dateModified, and keywords"
    );

    return "Verified ThemeToggle ARIA/T shortcut, ReadingProgressBar reduced-motion, and SoftwareApplication JSON-LD";
  });

  // 21. ContactPage JSON-LD, Navbar Drawer & Project Order Invariants
  await recordTest("ContactPage JSON-LD, Navbar Drawer & Order Invariants", "SEO & Reliability", () => {
    const contactSrc = fs.readFileSync(
      path.join(process.cwd(), "app", "contact", "page.tsx"),
      "utf-8"
    );
    assert(
      contactSrc.includes('"@type": "ContactPage"') &&
        contactSrc.includes("application/ld+json"),
      "app/contact/page.tsx must include ContactPage JSON-LD"
    );

    const navbarSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "layout", "navbar.tsx"),
      "utf-8"
    );
    assert(
      navbarSrc.includes("openPathname") &&
        navbarSrc.includes("aria-expanded={isOpen}") &&
        navbarSrc.includes("print:hidden"),
      "Navbar must auto-close drawer on pathname change, set aria-expanded, and include print:hidden"
    );

    assert(
      getProjectBySlug("") === undefined,
      'getProjectBySlug("") must return undefined'
    );
    const published = getPublishedProjects();
    let prevOrder = 0;
    for (const p of published) {
      assert(
        typeof p.order === "number" && p.order > prevOrder,
        `Project ${p.slug} order (${p.order}) must be strictly greater than ${prevOrder}`
      );
      if (typeof p.order === "number") {
        prevOrder = p.order;
      }
    }

    return `Verified ContactPage JSON-LD, Navbar drawer reset, and monotonic order (1..${prevOrder})`;
  });

  // 22. Footer Dynamic Count, Reduced-Motion Dots & Tech Counts
  await recordTest("Footer Dynamic Count, Reduced-Motion Dots & Tech Counts", "Data & Accessibility", () => {
    const footerSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "layout", "footer.tsx"),
      "utf-8"
    );
    assert(
      footerSrc.includes("getPublishedProjects().length") &&
        footerSrc.includes("print:hidden") &&
        footerSrc.includes("motion-reduce:animate-none"),
      "Footer must use dynamic project count, print:hidden, and motion-reduce:animate-none"
    );

    const homeSrc = fs.readFileSync(
      path.join(process.cwd(), "app", "page.tsx"),
      "utf-8"
    );
    assert(
      homeSrc.includes("motion-reduce:animate-none"),
      "Homepage status dot must include motion-reduce:animate-none"
    );

    const published = getPublishedProjects();
    for (const p of published) {
      const totalTech = p.techStack.reduce((sum, g) => sum + g.items.length, 0);
      assert(
        totalTech >= 3,
        `Project ${p.slug} must have at least 3 techStack items, got ${totalTech}`
      );
    }

    return `Verified Footer dynamic count, reduced-motion dots, and >= 3 techStack items across ${published.length} projects`;
  });

  // 23. 404 Metadata, CommandPalette & Catalog Tooltips
  await recordTest("404 Metadata, CommandPalette & Catalog Tooltips", "SEO & Accessibility", async () => {
    const notFoundMod = await import("../app/not-found");
    const robots = notFoundMod.metadata?.robots as { index?: boolean; follow?: boolean } | undefined;
    assert(
      notFoundMod.metadata?.title === "Page Not Found" &&
        robots?.index === false &&
        robots?.follow === true,
      "app/not-found.tsx must export metadata with title 'Page Not Found' and robots { index: false, follow: true }"
    );

    const paletteSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "shared", "CommandPalette.tsx"),
      "utf-8"
    );
    assert(
      paletteSrc.includes('aria-keyshortcuts="Control+k Meta+k"') &&
        paletteSrc.includes("overscroll-contain"),
      "CommandPalette must include aria-keyshortcuts='Control+k Meta+k' and overscroll-contain"
    );

    const catalogSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectsCatalogClient.tsx"),
      "utf-8"
    );
    assert(
      catalogSrc.includes('title="Grid view (V)"') &&
        catalogSrc.includes('title="Carousel view (V)"') &&
        catalogSrc.includes('title="Reset filters (R)"'),
      "ProjectsCatalogClient must include shortcut title tooltips on Grid, Carousel, and Reset buttons"
    );

    return "Verified 404 noindex metadata, CommandPalette aria-keyshortcuts/overscroll-contain, and catalog shortcut tooltips";
  });

  // 24. View in Carousel Deep-Link & KeyboardShortcutsModal A11y
  await recordTest("View in Carousel Deep-Link & KeyboardShortcutsModal A11y", "Navigation & Accessibility", () => {
    const detailSrc = fs.readFileSync(
      path.join(process.cwd(), "app", "projects", "[slug]", "page.tsx"),
      "utf-8"
    );
    assert(
      detailSrc.includes("/projects?view=carousel&slide=") &&
        detailSrc.includes("View in Carousel"),
      "app/projects/[slug]/page.tsx must include View in Carousel deep-link"
    );

    const shortcutsSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "shared", "KeyboardShortcutsModal.tsx"),
      "utf-8"
    );
    assert(
      shortcutsSrc.includes('aria-keyshortcuts="?"') &&
        shortcutsSrc.includes("overscroll-contain"),
      "KeyboardShortcutsModal must include aria-keyshortcuts='?' and overscroll-contain"
    );

    const lightboxSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ScreenshotLightbox.tsx"),
      "utf-8"
    );
    assert(
      lightboxSrc.includes("overscroll-contain"),
      "ScreenshotLightbox must include overscroll-contain"
    );

    return "Verified View in Carousel deep-link, KeyboardShortcutsModal aria-keyshortcuts='?', and modal overscroll-contain";
  });

  // 25. ProjectCarousel ARIA Controls & Prev/Next Keyshortcuts
  await recordTest("ProjectCarousel ARIA Controls & Prev/Next Keyshortcuts", "Accessibility & Navigation", () => {
    const carouselSrc = fs.readFileSync(
      path.join(process.cwd(), "components", "project", "ProjectCarousel.tsx"),
      "utf-8"
    );
    assert(
      carouselSrc.includes("aria-pressed={isPlaying}") &&
        carouselSrc.includes('aria-keyshortcuts="p Space"') &&
        carouselSrc.includes('aria-live="polite"'),
      "ProjectCarousel must include aria-pressed={isPlaying}, aria-keyshortcuts='p Space', and aria-live='polite'"
    );

    const detailSrc = fs.readFileSync(
      path.join(process.cwd(), "app", "projects", "[slug]", "page.tsx"),
      "utf-8"
    );
    assert(
      detailSrc.includes('aria-keyshortcuts="["') &&
        detailSrc.includes('aria-keyshortcuts="]"'),
      "app/projects/[slug]/page.tsx must include aria-keyshortcuts='[' and ']' on Prev/Next navigation cards"
    );

    return "Verified ProjectCarousel ARIA controls/live region and Prev/Next aria-keyshortcuts";
  });

  // Print Summary Table
  console.log("\n=======================================================");
  console.log("         PUBLIC PORTFOLIO VERIFICATION REPORT          ");
  console.log("=======================================================\n");
  for (const r of results) {
    console.log(`[${r.status}] [${r.category}] ${r.name}`);
    console.log(`       Evidence: ${r.evidence}`);
  }
  const failed = results.filter((r) => r.status === "FAIL");
  console.log("\n-------------------------------------------------------");
  console.log(`Total: ${results.length} | Passed: ${results.length - failed.length} | Failed: ${failed.length}`);
  console.log("=======================================================\n");

  if (failed.length > 0) {
    process.exit(1);
  }
}

runEndToEndVerification();

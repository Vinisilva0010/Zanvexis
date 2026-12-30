import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

// Indexable static routes. /simbolo and /team are noindex and deliberately left out.
// /web-services is indexable and belongs here (it was missing).
const STATIC_ROUTES = [
  "/",
  "/services",
  "/services/agentic-ai",
  "/services/backend-security",
  "/services/crypto-security",
  "/services/defi-protocols",
  "/services/enterprise-blockchain",
  "/services/frontend-domain-security",
  "/services/incident-response",
  "/services/smart-contract-audits",
  "/services/trading-bots",
  "/services/wallet-treasury-security",
  "/plataforma-industrial-dados-energeticos",
  "/cryptographic-telemetry",
  "/smart-water-metering",
  "/circular-economy",
  "/mcp-fiscal",
  "/pulso-tendencia",
  "/web-services",
  "/blog",
  "/about",
  "/profile-vinicius",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost = posts
    .map((post) => post.updated || post.date)
    .filter(Boolean)
    .sort()
    .pop();

  // Static pages carry an explicit lastModified date, bumped by hand when the
  // site-wide metadata/footer/content actually changes (2026-12-29: hreflang,
  // Organization schema and footer link changed on every page). Never use the
  // build timestamp: it would mark every page changed on every deploy and
  // teach crawlers to ignore lastmod. The blog index follows its newest post.
  const STATIC_LAST_MODIFIED = new Date("2026-12-29");
  const alternatesFor = (url: string) => ({
    languages: { en: url, "x-default": url },
  });
  const staticPages: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => {
    const url = route === "/" ? SITE_URL : `${SITE_URL}${route}`;
    return {
      url,
      lastModified:
        route === "/blog" && latestPost ? new Date(latestPost) : STATIC_LAST_MODIFIED,
      alternates: alternatesFor(url),
    };
  });

  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => {
    const url = `${SITE_URL}/blog/${post.slug}`;
    return {
      url,
      ...(post.updated || post.date
        ? { lastModified: new Date(post.updated || post.date) }
        : {}),
      alternates: alternatesFor(url),
    };
  });

  return [...staticPages, ...blogPosts];
}

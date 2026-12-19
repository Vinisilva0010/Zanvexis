import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

// Indexable static routes. /simbolo and /team are noindex and deliberately left out.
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

  // Static pages carry no lastModified: a build timestamp would mark every page as
  // changed on every deploy, which teaches crawlers to ignore lastmod entirely.
  const staticPages: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: route === "/" ? SITE_URL : `${SITE_URL}${route}`,
    ...(route === "/blog" && latestPost ? { lastModified: new Date(latestPost) } : {}),
  }));

  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    ...(post.updated || post.date
      ? { lastModified: new Date(post.updated || post.date) }
      : {}),
  }));

  return [...staticPages, ...blogPosts];
}

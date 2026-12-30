import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// AI crawlers are named explicitly so the allow is unambiguous. A crawler that matches
// a named group ignores the "*" group, so each group repeats the disallow list.
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];
// /_next/ is disallowed so build assets (woff2 fonts, JS/CSS chunks) stop filling
// Search Console's "crawled - currently not indexed" bucket. Pages themselves stay allowed.
const DISALLOW = ["/api/", "/_next/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

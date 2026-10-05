import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// AI crawlers are named explicitly so the allow is unambiguous. A crawler that matches
// a named group ignores the "*" group, so each group repeats the disallow list.
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];
const DISALLOW = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

import type { Metadata } from "next";

export const SITE_URL = "https://www.zanvexis.com";
export const SITE_NAME = "Zanvexis";
export const DEFAULT_OG_IMAGE = "/og-default.png";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

interface PageMetadataInput {
  /** Page title without the brand suffix; the root layout template appends " | Zanvexis". */
  title: string;
  description: string;
  /** Path relative to the site root, e.g. "/services/trading-bots". */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const images = [
    {
      url: absoluteUrl(image),
      alt: imageAlt ?? title,
      ...(image === DEFAULT_OG_IMAGE ? { width: 1200, height: 630 } : {}),
    },
  ];

  return {
    title,
    description,
    keywords,
    // EN is the server-rendered default. PT is a client-side toggle on the same URL
    // (no /pt routes exist), so there is no separate PT URL to declare: hreflang
    // advertises en + x-default on the canonical itself instead of inventing a /pt path.
    alternates: {
      canonical: url,
      languages: { en: url, "x-default": url },
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images,
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}

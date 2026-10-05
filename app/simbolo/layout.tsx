import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// Internal logo study page: kept reachable but out of search indexes.
export const metadata: Metadata = pageMetadata({
  title: "Seventh Arc Logo Study",
  description: "Internal design study of the Zanvexis Seventh Arc brand mark across palettes and 2D/3D forms.",
  path: "/simbolo",
  noIndex: true,
});

export default function SimboloLayout({ children }: { children: React.ReactNode }) {
  return children;
}

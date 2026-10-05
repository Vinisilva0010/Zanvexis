import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact: Hire Zanvexis for Your Project",
  description:
    "Request a quote for trading bots, crypto security, smart contract audits, AI automation, dApps, or web development. Replies within 24 hours.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

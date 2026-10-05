import Script from "next/script";
import Header from "./components/sections/Header";
import type { Metadata } from "next";
import { Inter, Fira_Code, Anton } from "next/font/google";
import "./globals.css";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { siteGraph } from "@/lib/jsonld";
import JsonLd from "./components/JsonLd";


// NOTE: these font variables are not applied anywhere yet (<body className="..."> below),
// so font-title / font-mono / font-body currently fall back to the browser default font.
// Preloading is disabled so pages stop downloading ~3 unused font files at high priority.
// To actually use the fonts, set the body className to
// `${inter.variable} ${firaCode.variable} ${anton.variable}` and remove `preload: false`.
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  preload: false,
});


const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: "--font-fira-code",
  weight: ["400", "500", "700"],
  preload: false,
});


const anton = Anton({ 
  subsets: ["latin"],
  variable: "--font-anton",
  weight: ["400"],
  preload: false,
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zanvexis | Crypto Security, Trading Bots & AI Automation",
    template: "%s | Zanvexis",
  },
  description:
    "Zanvexis is an engineering studio building crypto security, trading bots, AI automation, and high-performance web platforms for companies in the US and Brazil.",
  applicationName: SITE_NAME,
  authors: [{ name: "Vinicius da Silva Pontual", url: `${SITE_URL}/profile-vinicius` }],
  creator: "Vinicius da Silva Pontual",
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Zanvexis" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="...">
        <JsonLd data={siteGraph()} />
        <Header />
        {children}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1429963021988092"
          crossOrigin="anonymous"
          // Auto ads only (no ad slots in the markup): load after the page is idle so the
          // ~200 kB AdSense bundle does not compete with LCP or block interactions.
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
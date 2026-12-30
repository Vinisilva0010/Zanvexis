import Script from "next/script";
import Header from "./components/sections/Header";
import type { Metadata } from "next";
import { Inter, Fira_Code, Anton } from "next/font/google";
import "./globals.css";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { siteGraph } from "@/lib/jsonld";
import JsonLd from "./components/JsonLd";
import LanguageProvider from "./components/i18n/LanguageProvider";


// Fonts are applied on <body> below, so font-title / font-mono / font-body
// render with Anton, Fira Code and Inter.
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});


const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: "--font-fira-code",
  weight: ["400", "500", "700"],
});


const anton = Anton({ 
  subsets: ["latin"],
  variable: "--font-anton",
  weight: ["400"],
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zanvexis | AI Agents, Crypto Security & Trading Systems",
    template: "%s | Zanvexis",
  },
  description:
    "Zanvexis is an engineering studio building AI agents, crypto security and trading systems — including the Fiscal de MCP custody inspector and Pulso de Tendência (Trend Pulse).",
  alternates: {
    canonical: SITE_URL,
    languages: { en: SITE_URL, "x-default": SITE_URL },
  },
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
    title: "Zanvexis | AI Agents, Crypto Security & Trading Systems",
    description:
      "Zanvexis is an engineering studio building AI agents, crypto security and trading systems — including the Fiscal de MCP custody inspector and Pulso de Tendência (Trend Pulse).",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Zanvexis" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zanvexis | AI Agents, Crypto Security & Trading Systems",
    description:
      "Zanvexis is an engineering studio building AI agents, crypto security and trading systems.",
    images: [DEFAULT_OG_IMAGE],
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${firaCode.variable} ${anton.variable}`}>
        <JsonLd data={siteGraph()} />
        <LanguageProvider>
          <Header />
          {children}
        </LanguageProvider>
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
// app/page.tsx
import HeroSection from "@/app/components/sections/HeroSection";
import ExpertiseSection from "@/app/components/sections/ProjectsTerminal";
import BotsArch from "./components/sections/BotsArch";
import SystemReveal from "./components/sections/SystemReveal";
import FaqSection from "./components/sections/FaqSection";
import BlogPreview from "./components/sections/BlogPreview";
import Footer from "./components/sections/Footer";
import HowItWorks from "./components/sections/HowItWorks";
import McpFiscalTool from "./components/mcp-fiscal/McpFiscalTool";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Zanvexis | Crypto Security, Trading Bots & AI Automation",
    description:
      "Zanvexis builds crypto security, trading bots, AI automation, and high-performance web platforms for companies in the US and Brazil. Rust, Solana, Go, Next.js.",
    path: "/",
  }),
  title: { absolute: "Zanvexis | Crypto Security, Trading Bots & AI Automation" },
};
export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-base">
      <HeroSection />
      <HowItWorks />
      <ExpertiseSection />
      <McpFiscalTool compact />
      <BotsArch />
      <SystemReveal />
      <FaqSection />
      <BlogPreview />
     <Footer />
    </main>
  );
}
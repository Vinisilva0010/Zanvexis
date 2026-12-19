// app/page.tsx
import HeroSection from "@/app/components/sections/HeroSection";
import ExpertiseSection from "@/app/components/sections/ProjectsTerminal";
import BotsArch from "./components/sections/BotsArch";
import SystemReveal from "./components/sections/SystemReveal";
import FaqSection from "./components/sections/FaqSection";
import PulsoHome from "./components/sections/PulsoHome";
import BlogPreview from "./components/sections/BlogPreview";
import Footer from "./components/sections/Footer";
import HowItWorks from "./components/sections/HowItWorks";
import McpFiscalHome from "./components/mcp-fiscal/McpFiscalHome";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Zanvexis | AI Agents, Crypto Security & Trading Systems",
    description:
      "Zanvexis builds AI agents, crypto security and trading systems in Rust, Solana, Python and TypeScript — including the Fiscal de MCP custody inspector and Pulso de Tendência (Trend Pulse). Short projects and consulting: zanvexistech@gmail.com.",
    path: "/",
    keywords: ["AI agent engineering", "crypto security", "Solana", "Rust", "MCP custody inspector", "Fiscal de MCP", "Pulso de Tendência", "Trend Pulse", "Zanvexis"],
  }),
  title: { absolute: "Zanvexis | AI Agents, Crypto Security & Trading Systems" },
};
export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-base">
      <HeroSection />
      <McpFiscalHome />
      <HowItWorks />
      <ExpertiseSection />
      <BotsArch />
      <SystemReveal />
      <PulsoHome />
      <FaqSection />
      <BlogPreview />
     <Footer />
    </main>
  );
}
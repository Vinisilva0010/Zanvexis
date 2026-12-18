import type { Metadata } from "next";
import McpFiscalTool from "@/app/components/mcp-fiscal/McpFiscalTool";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  title: "MCP Fiscal — Custody Chart for Money-Touching MCP Servers",
  description: "Check who holds the key before an AI agent touches money. Dated public-source custody seals for Solana MCP servers.",
  path: "/mcp-fiscal",
});
export default function McpFiscalPage(){return <main><McpFiscalTool/><Footer/></main>}

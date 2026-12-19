import type { Metadata } from "next";
import McpFiscalTool from "@/app/components/mcp-fiscal/McpFiscalTool";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  title: "Fiscal de MCP — MCP Custody Inspector for Money-Touching MCP Servers",
  description: "Fiscal de MCP is Zanvexis' MCP custody inspector: a daily-collected registry of money-touching MCP servers. Check who holds the key before an AI agent touches money; inspected servers carry dated custody seals (docs-evidence scan, not an audit).",
  path: "/mcp-fiscal",
  keywords: ["MCP custody inspector", "Fiscal de MCP", "MCP server security", "AI agent wallet custody", "money-touching MCP servers", "MCP registry", "Zanvexis"],
});
export default function McpFiscalPage(){return <main><McpFiscalTool/><Footer/></main>}

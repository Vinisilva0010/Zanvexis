import type { Metadata } from "next";
import McpFiscalTool from "@/app/components/mcp-fiscal/McpFiscalTool";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  title: "MCP Fiscal — Custody Chart for Money-Touching MCP Servers",
  description: "Daily-collected registry of money-touching MCP servers. Check who holds the key before an AI agent touches money; inspected servers carry dated custody seals.",
  path: "/mcp-fiscal",
});
export default function McpFiscalPage(){return <main><McpFiscalTool/><Footer/></main>}

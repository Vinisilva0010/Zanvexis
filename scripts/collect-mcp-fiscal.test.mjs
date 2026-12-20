import assert from "node:assert/strict";
import test from "node:test";
import { capEvidenceSeal, classify, extractControlTypes, mergeRecords, normalizeRepo, recordKey } from "./collect-mcp-fiscal.mjs";

test("classifies a signing Solana wallet as executes", () => {
  const verdict = classify("Solana MCP wallet that signs and sends transfers and swaps on Jupiter");
  assert.equal(verdict.tier, "executes");
  assert.ok(verdict.networks.includes("solana"));
  assert.ok(verdict.actions.includes("sign"));
});

test("read-only wallet data is adjacent, never executes", () => {
  const verdict = classify("Read-only Solana wallet balances and token prices. No keys.");
  assert.equal(verdict.tier, "adjacent");
});

test("unsigned transaction builders do not claim execution", () => {
  const verdict = classify("DeFi MCP that returns unsigned transactions for swaps");
  assert.notEqual(verdict.tier, "executes");
});

test("Apple Wallet passes and loyalty cards are excluded", () => {
  assert.equal(classify("Create Apple Wallet passes and loyalty cards, pay by card"), null);
});

test("non-money servers are excluded", () => {
  assert.equal(classify("MCP server for weather forecasts and calendar events"), null);
});

test("normalizeRepo extracts owner/repo", () => {
  assert.equal(normalizeRepo("git+https://github.com/SendAIFun/solana-mcp.git"), "sendaifun/solana-mcp");
  assert.equal(normalizeRepo("https://example.com/x"), null);
});

test("mergeRecords deduplicates by repo and unions sources", () => {
  const base = {
    name: "x", maker: "a", description: "short", registryName: null,
    repo: "owner/repo", packageName: null, version: "1", website: null,
    updatedAt: "2026-01-01", tier: "adjacent", category: "wallet",
    networks: ["solana"], actions: [], sources: [{ kind: "npm", url: "https://npm.example/x" }],
    id: "x-1",
  };
  const other = {
    ...base, description: "a much longer description", version: "2",
    updatedAt: "2026-02-01", tier: "executes", actions: ["sign"],
    sources: [{ kind: "github", url: "https://github.com/owner/repo" }], id: "x-2",
  };
  const merged = mergeRecords([base, other]);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].tier, "executes");
  assert.equal(merged[0].version, "2");
  assert.equal(merged[0].sources.length, 2);
  assert.equal(recordKey(merged[0]), "repo:owner/repo");
});

test("pre-trade safety checks are not executors", () => {
  const verdict = classify("Solana token safety check for agents before they swap: sellability and honeypot score, paid per call in USDC via x402");
  assert.notEqual(verdict.tier, "executes");
});

test("signing an analysis is not signing money", () => {
  const verdict = classify("Crypto market analysis MCP: every engine signs its analysis with SHA-256");
  assert.notEqual(verdict.tier, "executes");
});

test("a seal never lands on a lookalike server", async () => {
  const { applyInspections } = await import("./collect-mcp-fiscal.mjs");
  const inspection = {
    id: "phantom", name: "Phantom MCP", maker: "Phantom", aliases: ["phantom mcp"],
    networks: ["solana"], category: "wallet", seal: "guarded", depth: 18,
    checkedAt: "2026-12-18", rawPrivateKey: false, spendLimitDocumented: false,
    custody: { en: "c", pt: "c" }, signing: { en: "s", pt: "s" },
    guardrail: { en: "g", pt: "g" }, verdict: { en: "v", pt: "v" },
    source: "https://docs.phantom.com/phantom-mcp-server",
  };
  const lookalike = {
    id: "x", name: "idphantom-mcp-server", repo: "arbromagency-sato/idphantom-mcp-server",
    packageName: "@phantomid/mcp-server", registryName: null, description: "wallet",
    networks: [], sources: [], tier: "adjacent", category: "wallet",
  };
  const records = applyInspections([lookalike], [inspection], "2026-12-18T00:00:00Z");
  assert.equal(records[0].status, "discovered");
  assert.equal(records[0].seal, "pending");
  assert.equal(records.filter((r) => r.status === "inspected").length, 1);
  assert.equal(records.find((r) => r.status === "inspected").name, "Phantom MCP");
});

test("curated evidence seal attaches by exact repo and pending stays unsealed", async () => {
  const { mergeCuratedUniverse } = await import("./collect-mcp-fiscal.mjs");
  const discovered = [{
    id: "a", name: "owner/repo", repo: "owner/repo", packageName: null, registryName: null,
    description: "wallet", networks: [], sources: [], tier: "adjacent", category: "wallet",
  }];
  const curated = [
    { name: "owner/repo", url: "https://github.com/owner/repo", repoUrl: "https://github.com/owner/repo",
      packageUrl: null, sources: ["github"], sourceUrls: ["https://github.com/owner/repo"],
      description: "Solana wallet MCP", chains: ["solana"], category: "wallet",
      custody: "raw private key", seal: "high", tier: "inspected",
      evidenceUrl: "https://github.com/owner/repo", evidenceSnippet: "SOLANA_PRIVATE_KEY=...",
      guardEvidenceSnippet: null, checkedDate: "2026-12-18", version: "1.0.0", popularity: 10 },
    { name: "unknown-pay", url: "https://example.com/pay", repoUrl: null, packageUrl: null,
      sources: ["awesome"], sourceUrls: ["https://example.com/pay"], description: "x402 payment MCP",
      chains: ["unknown"], category: "payment", custody: "unknown", seal: "pending", tier: "pending",
      evidenceUrl: "https://example.com/pay", evidenceSnippet: null, guardEvidenceSnippet: null,
      checkedDate: "2026-12-18", version: null, popularity: null },
  ];
  const result = mergeCuratedUniverse(discovered, curated, "2026-12-18T00:00:00Z");
  assert.deepEqual(result, { matched: 1, added: 1 });
  assert.equal(discovered[0].status, "inspected");
  assert.equal(discovered[0].seal, "high");
  assert.equal(discovered[0].evidence.kind, "automated-evidence-scan");
  assert.equal(discovered[1].status, "discovered");
  assert.equal(discovered[1].seal, "pending");
  assert.equal(discovered[1].evidence, null);
});

test("awesome list parser keeps money repos and drops the rest", async () => {
  const { parseAwesomeList, packageNameFromUrl } = await import("./collect-mcp-fiscal.mjs");
  const md = [
    "- [solana-wallet](https://github.com/acme/solana-wallet) - Solana MCP wallet that signs and sends transfers",
    "- [weather](https://github.com/acme/weather) - MCP weather forecasts",
    "- [docs](https://example.com/docs) - Solana wallet signing docs",
  ].join("\n");
  const records = parseAwesomeList(md, "awesome:test");
  assert.equal(records.length, 1);
  assert.equal(records[0].repo, "acme/solana-wallet");
  assert.equal(packageNameFromUrl("https://www.npmjs.com/package/@scope/pkg"), "@scope/pkg");
  assert.equal(packageNameFromUrl("https://pypi.org/project/Foo-MCP/"), "pypi:foo-mcp");
});

test("human inspections never erase curated evidence seals", async () => {
  const { applyInspections, mergeCuratedUniverse } = await import("./collect-mcp-fiscal.mjs");
  const records = [{
    id: "a", name: "owner/repo", repo: "owner/repo", packageName: null, registryName: null,
    description: "wallet", networks: [], sources: [], tier: "executes", category: "wallet",
  }];
  mergeCuratedUniverse(records, [{
    name: "owner/repo", url: "https://github.com/owner/repo", repoUrl: "https://github.com/owner/repo",
    packageUrl: null, sources: ["github"], sourceUrls: ["https://github.com/owner/repo"],
    description: "wallet", chains: ["solana"], category: "wallet", custody: "dedicated wallet",
    seal: "guarded", tier: "inspected", evidenceUrl: "https://github.com/owner/repo",
    evidenceSnippet: "multisig approval", guardEvidenceSnippet: null,
    checkedDate: "2026-12-18", version: null, popularity: null,
  }], "2026-12-18T00:00:00Z");
  applyInspections(records, [], "2026-12-18T00:00:00Z");
  assert.equal(records[0].status, "inspected");
  assert.equal(records[0].seal, "guarded");
});


test("typed controls are extracted from collected evidence", () => {
  assert.deepEqual(
    extractControlTypes("Per-payment caps, daily caps, human approval bands and a recipient allowlist"),
    ["human-approval", "spend-limit", "policy"],
  );
  assert.deepEqual(
    extractControlTypes("It never holds keys. Build tools return unsigned transactions only."),
    ["unsigned-only", "read-only"],
  );
  assert.deepEqual(extractControlTypes("A weekly draw and an allowlist for an NFT"), ["policy"]);
  assert.deepEqual(extractControlTypes("No documented spend limit or value approval found"), ["unknown"]);
  assert.deepEqual(extractControlTypes("", "dedicated wallet"), ["dedicated-wallet"]);
  assert.deepEqual(extractControlTypes("", "signing service"), ["signing-service"]);
});

test("typed-control cap never loosens an automated seal", () => {
  assert.equal(capEvidenceSeal("guarded", "unknown", ["unknown"]), "elevated");
  assert.equal(capEvidenceSeal("guarded", "dedicated wallet", ["spend-limit", "dedicated-wallet"]), "elevated");
  assert.equal(capEvidenceSeal("guarded", "signing service", ["policy", "signing-service"]), "elevated");
  assert.equal(capEvidenceSeal("guarded", "unknown", ["unsigned-only"]), "guarded");
  assert.equal(capEvidenceSeal("guarded", "unknown", ["human-approval"]), "guarded");
  assert.equal(capEvidenceSeal("guarded", "raw private key", ["unsigned-only"]), "high");
  assert.equal(capEvidenceSeal("guarded", "raw private key", ["spend-limit", "policy"]), "high");
  assert.equal(capEvidenceSeal("guarded", "raw private key", ["human-approval"]), "guarded");
  assert.equal(
    capEvidenceSeal(
      "guarded", "raw private key", ["human-approval", "spend-limit"],
      "The agent autonomously signs and sends transfers; human approval bands and spend limits are documented.",
    ),
    "elevated",
  );
  assert.equal(
    capEvidenceSeal(
      "guarded", "raw private key", ["human-approval"],
      "The agent autonomously signs and sends transfers.",
    ),
    "high",
  );
  assert.equal(capEvidenceSeal("high", "unknown", ["human-approval"]), "high");
  assert.equal(capEvidenceSeal("pending", "unknown", ["human-approval"]), "pending");
});

test("curated merge stores control types and pending remains unknown", async () => {
  const { mergeCuratedUniverse } = await import("./collect-mcp-fiscal.mjs");
  const records = [];
  mergeCuratedUniverse(records, [
    { name: "guarded-unknown", url: "https://example.com/a", repoUrl: null, packageUrl: null,
      sources: ["awesome"], sourceUrls: ["https://example.com/a"], description: "wallet MCP",
      chains: ["solana"], category: "wallet", custody: "unknown", seal: "guarded", tier: "inspected",
      evidenceUrl: "https://example.com/a", evidenceSnippet: "A wallet for agents",
      guardEvidenceSnippet: null, checkedDate: "2026-12-20", version: null, popularity: null },
    { name: "pending-one", url: "https://example.com/b", repoUrl: null, packageUrl: null,
      sources: ["awesome"], sourceUrls: ["https://example.com/b"], description: "payment MCP",
      chains: ["unknown"], category: "payment", custody: "unknown", seal: "pending", tier: "pending",
      evidenceUrl: "https://example.com/b", evidenceSnippet: "Human approval required",
      guardEvidenceSnippet: null, checkedDate: "2026-12-20", version: null, popularity: null },
  ], "2026-12-20T00:00:00Z");
  assert.equal(records[0].seal, "elevated");
  assert.deepEqual(records[0].controlTypes, ["unknown"]);
  assert.equal(records[0].evidence.controlType, "unknown");
  assert.equal(records[1].status, "discovered");
  assert.equal(records[1].seal, "pending");
  assert.deepEqual(records[1].controlTypes, ["unknown"]);
  assert.equal(records[1].evidence, null);
});

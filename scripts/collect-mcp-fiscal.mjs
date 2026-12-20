#!/usr/bin/env node
/**
 * Fiscal de MCP collector.
 *
 * Discovers money-touching MCP servers from public registries every day,
 * deduplicates them, preserves first/last seen, records what changed, and
 * merges the hand-written Zanvexis inspections. Discovery is NOT inspection:
 * a discovered server gets no safety seal until a human inspection exists in
 * inspections.json.
 *
 * Sources (no key required; GITHUB_TOKEN is used when present to raise the
 * GitHub Search rate limit inside GitHub Actions):
 *   1. Official MCP Registry  registry.modelcontextprotocol.io
 *   2. npm registry search    registry.npmjs.org
 *   3. GitHub repository search api.github.com
 *   4. crates.io search
 *   5. Awesome-list READMEs (punkpeye, hive-intel, metatool-ai, wong2, appcypher)
 *   6. PyPI recent-releases RSS (name-filtered, then JSON metadata)
 * Plus the curated universe seed (curated-universe.json): 807 deduped
 * money-touching servers, 349 with an automated docs-evidence scan and a
 * seal. That scan is regex evidence from README/docs, NOT a code audit:
 * "guarded" means the docs claim an affirmative typed control. The collector
 * stores that control type as structured data; an unknown control never
 * sustains "guarded". Glama/Smithery need an API key
 * (Glama also a data licence with attribution); PulseMCP/mcp.so are manual
 * seed only, so none of them are harvested here.
 */
import { createHash } from "node:crypto";
import { readFile, writeFile, rename } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIR = join(ROOT, "app/components/mcp-fiscal");
const REGISTRY_PATH = join(ROOT, "public/mcp-fiscal-registry.json");
const SUMMARY_PATH = join(DATA_DIR, "summary.json");
const HISTORY_PATH = join(DATA_DIR, "history.json");
const INSPECTIONS_PATH = join(DATA_DIR, "inspections.json");
const CURATED_PATH = join(DATA_DIR, "curated-universe.json");
const UA = "zanvexis-mcp-fiscal-collector/1.0 (+https://zanvexis.com/mcp-fiscal)";

/* ---------------- classification ---------------- */

const MONEY_CONTEXT =
  /\b(solana|ethereum|bitcoin|lightning|crypto|wallet|usdc|usdt|stablecoin|token|defi|stripe|paypal|x402|coinbase|binance|hyperliquid|jupiter|drift|evm|blockchain|onchain|on-chain|perp|perpetual|futures|exchange|dex|staking|yield|lending)\b/i;

const ACTION_PATTERNS = [
  ["sign", /\b(sign|signs|signing)\b[^.]{0,40}\b(transaction|transactions|message|order|orders|payment|swap|transfer|transfers|wallet)\b|\bwallet\b[^.]{0,30}\b(signs|signing)\b|\bsigning (wallet|key|service)\b/i],
  ["transfer", /\b(transfer|transfers|transferred|sends? funds|sends? money|sends? tokens?|sends? sol|sends? eth|sends? btc|remittance)\b/i],
  ["swap", /\b(swap|swaps|swapping)\b/i],
  ["trade", /\b(trade|trades|trading|places? orders?|executes? orders?|buy and sell|buy\/sell)\b/i],
  ["pay", /\b(pay|pays|paid|payment|payments|checkout|pay-per-call|pay per call|micropayment|x402)\b/i],
  ["stake", /\b(stake|staking|unstake)\b/i],
  ["withdraw", /\b(withdraw|withdrawal|withdrawals)\b/i],
  ["deposit", /\b(deposit|deposits)\b/i],
  ["mint", /\b(mint|minting)\b/i],
  ["bridge", /\b(bridge|bridging|cross-chain transfer)\b/i],
  ["lend", /\b(lend|lending|borrow|borrowing)\b/i],
  ["claim", /\b(claim|claiming)\b/i],
  ["approve", /\b(approve|approval|allowance|allowances)\b/i],
  ["custody", /\b(private key|seed phrase|mnemonic|keypair|hd wallet|agent wallet|create wallet|wallet creation|self-custody wallet|non-custodial wallet|spending limit|spend cap|holds? (the )?keys?)\b/i],
];

const EXECUTION_ACTIONS = new Set([
  "sign", "transfer", "swap", "trade", "pay", "stake", "withdraw",
  "deposit", "mint", "bridge", "lend", "claim",
]);

const EXCLUDED =
  /\b(apple wallet pass|google wallet pass|wallet pass|wallet passes|loyalty card|loyalty cards|boarding pass|eudi|eidas|identity wallet|hardware wallet comparison|wallet guide|setup guide|not affiliated|comparison shopping|air conditioner)\b/i;

const READ_ONLY =
  /\b(read-only|read only|no keys|no private key|does not (sign|trade|hold|execute)|no trading|unsigned transactions? only|returns unsigned|analytics only|data only|price only|prices only|news only)\b/i;

const NETWORK_PATTERNS = [
  ["solana", /\b(solana|spl token|jupiter|drift protocol|raydium|orca)\b/i],
  ["ethereum", /\b(evm|ethereum|erc-20|erc20)\b/i],
  ["base", /\bbase (chain|network|l2)\b|\bon base\b/i],
  ["bitcoin", /\b(bitcoin|lightning network|btc)\b/i],
  ["arbitrum", /\barbitrum\b/i],
  ["polygon", /\bpolygon\b/i],
  ["bnb-chain", /\b(bnb chain|binance smart chain|bsc)\b/i],
  ["hyperliquid", /\bhyperliquid\b/i],
  ["xrp", /\b(xrp|xrpl)\b/i],
  ["near", /\bnear protocol\b|\bnear wallet\b/i],
  ["sui", /\bsui (network|chain|wallet)\b/i],
  ["aptos", /\baptos\b/i],
  ["tron", /\b(tron|trc-20|trc20)\b/i],
  ["offchain-payment", /\b(stripe|paypal|checkout|fiat payment|card payment)\b/i],
];

export function classify(text) {
  const haystack = String(text || "");
  if (EXCLUDED.test(haystack)) return null;
  if (!MONEY_CONTEXT.test(haystack)) return null;
  const actions = ACTION_PATTERNS.filter(([, re]) => re.test(haystack)).map(([name]) => name);
  const networks = NETWORK_PATTERNS.filter(([, re]) => re.test(haystack)).map(([name]) => name);
  const readOnly = READ_ONLY.test(haystack);
  const hardExecution = actions.some((a) => EXECUTION_ACTIONS.has(a) && a !== "pay");
  const fiatExecution = /\b(create|issue|process|send|execute)[^.]{0,40}\b(checkout|refund|payout|charge|invoice|payment link)\b/i.test(haystack);
  const explicitExecution = /\b(executes?|executing)\b[^.]{0,40}\b(swap|swaps|trade|trades|order|orders|transaction|transactions|payment|payments|transfer|transfers)\b|\b(place|places|placing) orders?\b|\b(sign|signs|signing) transactions?\b|\b(send|transfer|withdraw|stake|mint|bridge|swap|trade)\b[^.]{0,40}\b(funds|tokens?|sol|eth|btc|usdc|usdt|on solana|on ethereum|on base|perpetuals?|futures)\b|\btrading bot\b|\bagent wallet\b[^.]{0,60}\b(sign|send|transfer|swap|pay|trade)\b/i.test(haystack);
  const guardOnly = /\b(safety check|risk check|pre-trade|pre-sign|token safety|rug|honeypot|simulation|simulator|quote|quotes|estimate|estimates|research|signals?|journal|analytics|score|scoring|screening)\b/i.test(haystack);
  const executes = !readOnly && (explicitExecution || fiatExecution || (hardExecution && !guardOnly));
  let tier = "adjacent";
  if (executes) tier = "executes";
  else if (actions.includes("custody") && !readOnly) tier = "custody";
  else if (actions.includes("pay")) tier = "payment";
  // Pure market data / news / research with no wallet, payment or action
  // surface is not money-touching and only pollutes the chart.
  if (tier === "adjacent" && !actions.length
      && /\b(price|prices|news|trends|research|analytics|intelligence|market data|ohlcv|sentiment)\b/i.test(haystack)
      && !/\b(wallet|payment|x402|stripe|paypal|checkout)\b/i.test(haystack)) return null;
  let category = "other";
  if (/\b(stripe|paypal|checkout|invoice|payout|refund|payment|x402)\b/i.test(haystack)) category = "payments";
  else if (/\b(swap|dex|jupiter|raydium|orca|uniswap)\b/i.test(haystack)) category = "dex";
  else if (/\b(trade|trading|perp|perpetual|futures|drift|hyperliquid|exchange|binance|coinbase)\b/i.test(haystack)) category = "trading";
  else if (/\b(lend|lending|borrow|yield|stake|staking)\b/i.test(haystack)) category = "yield";
  else if (/\b(bridge|cross-chain)\b/i.test(haystack)) category = "bridge";
  else if (/\b(wallet|custody|private key|signing)\b/i.test(haystack)) category = "wallet";
  return { actions, networks, tier, category, readOnly };
}


/* ---------------- typed custody controls ---------------- */

export const CONTROL_TYPES = [
  "human-approval",
  "unsigned-only",
  "spend-limit",
  "policy",
  "dedicated-wallet",
  "signing-service",
  "read-only",
  "unknown",
];

const CONTROL_PATTERNS = [
  ["human-approval", /\b(?:human|manual|owner|user) approval\b|\bapproval (?:is )?(?:required|bands?|flow|gate)\b|\brequires? (?:human |manual |owner |user )?approval\b|\bapprove (?:each|every|the) transaction\b|\b(?:user|owner) confirmation\b|\bconfirm (?:each|every|the) transaction\b|\bhardware wallet\b|\bledger (?:device|wallet|approval|confirmation)\b|\bmulti-?sig\b|\bcaller (?:still )?confirms\b|\b(?:payment|spend|transaction) approval\b|\bapproval (?:is sent|before (?:broadcast|execution|signing))\b/i],
  ["unsigned-only", /\bunsigned transactions? only\b|\breturns? (?:an? )?unsigned\b|\bnever signs\b|\bdoes(?: not|n't) sign\b|\bno signing\b|\busers? (?:always )?sign (?:with )?their own\b|\bplayers sign their own\b|\byour (?:own )?wallet (?:signs|to sign)\b|\bsign (?:in|with) (?:your|their) own wallet\b|\bsign (?:them|it|transactions?) in (?:your|their) own wallet\b|\bnever sign\b|\bunsigned tx\b|\bhands? the signing request to (?:the )?user'?s wallet\b/i],
  ["spend-limit", /\bspend(?:ing)? (?:limits?|caps?)\b|\bper[- ](?:payment|transaction|call) caps?\b|\bdaily caps?\b|\bbudget (?:cap|limit)\b|\bmaximum (?:spend|amount)\b|\bcap per(?: (?:payment|transaction|call|day))?\b|\bspend caps?\b/i],
  ["policy", /\bspend(?:ing)? policy\b|\bpolicy (?:engine|rules?|verdict|gate)\b|\brecipient allowlist\b|\ballowlist\b|\ballow-list\b|\bsession key\b|\bscoped wallet\b|\bpre-sign (?:check|guard|policy)\b/i],
  ["dedicated-wallet", /\bdedicated wallet\b|\bagent wallet\b|\bsession key\b|\bscoped wallet\b|\bsub-account\b/i],
  ["signing-service", /\bsigning service\b|\bmpc signing\b|\bprivy\b|\bturnkey\b/i],
  ["read-only", /\bread[- ]only\b|\banalytics only\b|\bnever (?:holds|signs?|sends)\b|\bdoes(?: not|n't) (?:sign|trade|hold|execute)\b/i],
];

function hasAffirmativeMatch(text, pattern) {
  const flags = pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`;
  const regex = new RegExp(pattern.source, flags);
  for (const match of String(text || "").matchAll(regex)) {
    const before = String(text).slice(Math.max(0, match.index - 56), match.index);
    const after = String(text).slice(match.index + match[0].length, match.index + match[0].length + 32);
    const negatedBefore = /\b(?:no|not|without|never|lacks?|missing|absence of)(?:\s+[\w-]+){0,3}\s*$/i.test(before);
    const negatedAfter = /^\s*(?:is\s+)?(?:not|never)\s+(?:required|documented|found|present|enforced)\b/i.test(after);
    if (!negatedBefore && !negatedAfter) return true;
  }
  return false;
}

/**
 * Extract typed controls from evidence already collected. This is still a
 * documentation claim, never proof of behaviour. Custody-derived dedicated
 * wallet / signing service are recorded as mitigations, but neither one is
 * by itself an affirmative approval or unsigned-only control.
 */
export function extractControlTypes(text, custody = null) {
  const found = new Set();
  for (const [type, pattern] of CONTROL_PATTERNS) {
    if (hasAffirmativeMatch(text, pattern)) found.add(type);
  }
  if (custody === "dedicated wallet") found.add("dedicated-wallet");
  if (custody === "signing service") found.add("signing-service");
  const ordered = CONTROL_TYPES.filter((type) => type !== "unknown" && found.has(type));
  return ordered.length ? ordered : ["unknown"];
}

export function primaryControlType(controlTypes) {
  return CONTROL_TYPES.find((type) => (controlTypes || []).includes(type)) || "unknown";
}

const SIGNS_ALONE = /\b(?:autonomous(?:ly)?|automatically|unattended)\b[^.]{0,48}\b(?:sign|send|trade|execute|broadcast)\b|\bsigns? and (?:sends?|broadcasts?|transmits?)\b|\bwithout (?:human |manual )?approval\b|\bno (?:human |manual )?approval (?:is )?required\b/i;

/**
 * Cap an automated evidence seal using the typed controls. This function
 * only preserves or hardens a seal; it never upgrades one. Human
 * inspections are handled separately and are not passed through here.
 */
export function capEvidenceSeal(seal, custody, controlTypes, evidenceText = "") {
  if (seal !== "guarded") return seal;
  const types = new Set(controlTypes || []);
  const approval = types.has("human-approval");
  const unsignedOnly = types.has("unsigned-only");
  const limit = types.has("spend-limit");

  if (custody === "raw private key") {
    if (hasAffirmativeMatch(evidenceText, SIGNS_ALONE)) {
      return approval && limit ? "elevated" : "high";
    }
    return approval ? "guarded" : "high";
  }
  if (approval || unsignedOnly) return "guarded";
  if (custody === "api key trading") return "high";
  return "elevated";
}

/* ---------------- helpers ---------------- */

export function normalizeRepo(url) {
  if (!url) return null;
  const m = String(url).match(/github\.com[/:]([^/\s]+)\/([^/\s#?]+?)(?:\.git)?(?:[/#?]|$)/i);
  return m ? `${m[1]}/${m[2]}`.toLowerCase() : null;
}

export function slugify(value) {
  return String(value || "mcp")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "mcp";
}

function hash(value) {
  return createHash("sha256").update(String(value)).digest("hex").slice(0, 10);
}

export function recordKey(record) {
  if (record.repo) return `repo:${record.repo.toLowerCase()}`;
  if (record.packageName) return `pkg:${record.packageName.toLowerCase()}`;
  if (record.registryName) return `registry:${record.registryName.toLowerCase()}`;
  return `name:${slugify(record.name)}`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJson(url, { headers = {}, retries = 3 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": UA, accept: "application/json", ...headers },
        signal: AbortSignal.timeout(30000),
      });
      if (res.status === 429 && attempt < retries) { await sleep(6000 * attempt); continue; }
      if (res.status === 429 || res.status === 403) {
        const body = await res.text().catch(() => "");
        throw Object.assign(new Error(`HTTP ${res.status} ${url} ${body.slice(0, 160)}`), { status: res.status, noRetry: true });
      }
      if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
      return await res.json();
    } catch (error) {
      lastError = error;
      if (error.noRetry || attempt === retries) break;
      await sleep(1000 * attempt);
    }
  }
  throw lastError;
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { "user-agent": UA, accept: "text/plain, text/markdown, application/rss+xml" },
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status} ${url}`), { status: res.status });
  return res.text();
}

function baseRecord(partial) {
  const text = `${partial.name || ""} ${partial.description || ""} ${(partial.keywords || []).join(" ")}`;
  const verdict = classify(text);
  if (!verdict) return null;
  const record = {
    name: partial.name,
    maker: partial.maker || null,
    description: (partial.description || "").trim().slice(0, 600),
    registryName: partial.registryName || null,
    repo: partial.repo ? partial.repo.toLowerCase() : null,
    packageName: partial.packageName || null,
    version: partial.version || null,
    website: partial.website || null,
    updatedAt: partial.updatedAt || null,
    tier: verdict.tier,
    category: verdict.category,
    networks: verdict.networks,
    actions: verdict.actions,
    sources: partial.sources || [],
    controlTypes: ["unknown"],
  };
  record.id = `${slugify(record.repo || record.packageName || record.registryName || record.name)}-${hash(recordKey(record))}`;
  return record;
}

/* ---------------- sources ---------------- */

const REGISTRY_TERMS = [
  "wallet", "solana", "crypto", "payment", "trading", "defi", "bitcoin",
  "ethereum", "x402", "stripe", "paypal", "swap", "custody", "signing",
  "blockchain", "usdc", "coinbase", "binance", "hyperliquid", "jupiter",
  "drift", "evm", "lightning", "stablecoin", "checkout",
];

async function collectOfficialRegistry(stats) {
  const records = [];
  stats.partialRecords = records;
  for (const term of REGISTRY_TERMS) {
    let cursor = null;
    for (let page = 0; page < 25; page += 1) {
      const params = new URLSearchParams({ limit: "100", search: term, version: "latest" });
      if (cursor) params.set("cursor", cursor);
      const data = await fetchJson(`https://registry.modelcontextprotocol.io/v0.1/servers?${params}`);
      for (const entry of data.servers || []) {
        const meta = entry._meta?.["io.modelcontextprotocol.registry/official"] || {};
        if (!meta.isLatest || meta.status === "deleted") continue;
        stats.found += 1;
        const server = entry.server || {};
        const repo = normalizeRepo(server.repository?.url);
        const pkg = (server.packages || [])[0];
        const record = baseRecord({
          name: server.title || server.name,
          maker: server.name?.includes("/") ? server.name.split("/")[0] : null,
          description: server.description,
          registryName: server.name,
          repo,
          packageName: pkg?.identifier || null,
          version: server.version || pkg?.version || null,
          website: server.websiteUrl || null,
          updatedAt: meta.updatedAt || meta.publishedAt || null,
          sources: [{ kind: "official-registry", url: `https://registry.modelcontextprotocol.io/v0.1/servers?search=${encodeURIComponent(server.name)}&version=latest` }],
        });
        if (record) records.push(record);
      }
      cursor = data.metadata?.nextCursor || null;
      if (!cursor) break;
    }
  }
  return records;
}

const NPM_KEYWORDS = [
  "wallet", "crypto", "payments", "trading", "swap", "solana", "defi",
  "x402", "stripe", "stablecoin", "usdc", "bitcoin", "ethereum",
  "hyperliquid", "coinbase", "binance", "checkout", "lightning", "banking",
];

async function collectNpm(stats) {
  const records = [];
  stats.partialRecords = records;
  for (const keyword of NPM_KEYWORDS) {
    const params = new URLSearchParams({ text: `keywords:mcp keywords:${keyword}`, size: "250" });
    const data = await fetchJson(`https://registry.npmjs.org/-/v1/search?${params}`);
    for (const item of data.objects || []) {
      const pkg = item.package || {};
      const text = `${pkg.name} ${pkg.description || ""} ${(pkg.keywords || []).join(" ")}`;
      if (!/\b(mcp|modelcontextprotocol|model context protocol)\b/i.test(text)) continue;
      stats.found += 1;
      const record = baseRecord({
        name: pkg.name,
        maker: pkg.publisher?.username || pkg.scope || null,
        description: pkg.description,
        repo: normalizeRepo(pkg.links?.repository || pkg.links?.homepage),
        packageName: pkg.name,
        version: pkg.version,
        website: pkg.links?.homepage || pkg.links?.npm || null,
        updatedAt: pkg.date || item.updated || null,
        keywords: pkg.keywords,
        sources: [{ kind: "npm", url: pkg.links?.npm || `https://www.npmjs.com/package/${pkg.name}` }],
      });
      if (record) records.push(record);
    }
    await sleep(800);
  }
  return records;
}

const GITHUB_QUERIES = [
  "mcp solana wallet", "mcp solana trading", "mcp jupiter swap",
  "mcp crypto wallet signing", "mcp defi swap", "mcp ethereum wallet",
  "mcp bitcoin lightning payment", "mcp x402 payment", "mcp hyperliquid trading",
  "mcp stripe payment", "mcp coinbase wallet", "mcp drift trading",
  "\"model context protocol\" wallet crypto", "\"model context protocol\" trading defi",
];

async function collectGitHub(stats) {
  const records = [];
  stats.partialRecords = records;
  const headers = process.env.GITHUB_TOKEN
    ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {};
  for (const query of GITHUB_QUERIES) {
    for (let page = 1; page <= 3; page += 1) {
      const params = new URLSearchParams({
        q: query, per_page: "100", page: String(page), sort: "updated", order: "desc",
      });
      const data = await fetchJson(`https://api.github.com/search/repositories?${params}`, { headers });
      const items = data.items || [];
      for (const repo of items) {
        if (repo.fork || repo.archived) continue;
        stats.found += 1;
        const record = baseRecord({
          name: repo.full_name,
          maker: repo.owner?.login || null,
          description: repo.description || "",
          repo: repo.full_name,
          website: repo.homepage || repo.html_url,
          updatedAt: repo.pushed_at || repo.updated_at || null,
          keywords: repo.topics || [],
          sources: [{ kind: "github", url: repo.html_url }],
        });
        if (record) {
          record.stars = repo.stargazers_count ?? null;
          records.push(record);
        }
      }
      if (items.length < 100) break;
      await sleep(process.env.GITHUB_TOKEN ? 350 : 2100);
    }
    await sleep(process.env.GITHUB_TOKEN ? 350 : 2100);
  }
  return records;
}

const CRATES_QUERIES = ["wallet", "solana", "x402", "trading", "payment", "crypto"];

async function collectCrates(stats) {
  const records = [];
  stats.partialRecords = records;
  for (const term of CRATES_QUERIES) {
    const params = new URLSearchParams({ q: `mcp ${term}`, per_page: "100" });
    const data = await fetchJson(`https://crates.io/api/v1/crates?${params}`);
    for (const crate of data.crates || []) {
      const text = `${crate.name} ${crate.description || ""}`;
      if (!/\bmcp\b/i.test(text)) continue;
      stats.found += 1;
      const record = baseRecord({
        name: crate.name,
        maker: null,
        description: crate.description || "",
        repo: normalizeRepo(crate.repository),
        packageName: `crate:${crate.name}`,
        version: crate.default_version || crate.max_version || null,
        website: crate.homepage || `https://crates.io/crates/${crate.name}`,
        updatedAt: crate.updated_at || null,
        sources: [{ kind: "crates.io", url: `https://crates.io/crates/${crate.name}` }],
      });
      if (record) records.push(record);
    }
    await sleep(600);
  }
  return records;
}

const AWESOME_LISTS = [
  ["awesome:punkpeye", "https://raw.githubusercontent.com/punkpeye/awesome-mcp-servers/main/README.md"],
  ["awesome:hive-intel", "https://raw.githubusercontent.com/hive-intel/awesome-crypto-mcp-servers/main/README.md"],
  ["awesome:metatool-ai", "https://raw.githubusercontent.com/metatool-ai/awesome-mcp-servers/main/README.md"],
  ["awesome:wong2", "https://raw.githubusercontent.com/wong2/awesome-mcp-servers/main/README.md"],
  ["awesome:appcypher", "https://raw.githubusercontent.com/appcypher/awesome-mcp-servers/main/README.md"],
];

export function parseAwesomeList(markdown, kind) {
  const records = [];
  for (const line of String(markdown).split("\n")) {
    const link = line.match(/\[([^\]]{2,120})\]\((https?:\/\/[^)\s]+)\)\s*[-–—:]?\s*(.*)$/);
    if (!link) continue;
    const [, name, url, description] = link;
    const repo = normalizeRepo(url);
    if (!repo) continue;
    const record = baseRecord({
      name: repo, maker: repo.split("/")[0],
      description: `${name}. ${description.replace(/<[^>]+>/g, " ")}`,
      repo, website: url,
      sources: [{ kind, url }],
    });
    if (record) records.push(record);
  }
  return records;
}

async function collectAwesome(stats) {
  const records = [];
  stats.partialRecords = records;
  for (const [kind, url] of AWESOME_LISTS) {
    const markdown = await fetchText(url);
    const parsed = parseAwesomeList(markdown, kind);
    stats.found += parsed.length;
    records.push(...parsed);
  }
  return records;
}

async function collectPypi(stats) {
  const records = [];
  stats.partialRecords = records;
  const rss = await fetchText("https://pypi.org/rss/updates.xml");
  const names = [...new Set([...rss.matchAll(/<title>([^<]+)<\/title>/g)]
    .map((m) => m[1].trim().split(/\s+/)[0])
    .filter((name) => /mcp/i.test(name)
      && /(wallet|crypto|solana|ethereum|bitcoin|payment|trading|swap|defi|stripe|x402|binance|coinbase|hyperliquid|lightning|usdc)/i.test(name)))].slice(0, 60);
  for (const name of names) {
    stats.found += 1;
    try {
      const data = await fetchJson(`https://pypi.org/pypi/${encodeURIComponent(name)}/json`, { retries: 1 });
      const info = data.info || {};
      const urls = info.project_urls || {};
      const record = baseRecord({
        name: info.name || name, maker: null,
        description: info.summary || "",
        repo: normalizeRepo(urls.Repository || urls.Source || urls.Homepage || info.home_page),
        packageName: `pypi:${(info.name || name).toLowerCase()}`,
        version: info.version || null,
        website: `https://pypi.org/project/${info.name || name}/`,
        sources: [{ kind: "pypi", url: `https://pypi.org/project/${info.name || name}/` }],
      });
      if (record) records.push(record);
    } catch { /* one bad package never stops the source */ }
    await sleep(300);
  }
  return records;
}

/* ---------------- merge ---------------- */

export function mergeRecords(records) {
  const byKey = new Map();
  const tierRank = { executes: 3, custody: 2, payment: 2, adjacent: 1 };
  for (const record of records) {
    const key = recordKey(record);
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, { ...record, sources: [...record.sources] });
      continue;
    }
    if ((record.description || "").length > (existing.description || "").length) {
      existing.description = record.description;
      existing.name = record.name;
    }
    existing.maker = existing.maker || record.maker;
    existing.registryName = existing.registryName || record.registryName;
    existing.packageName = existing.packageName || record.packageName;
    existing.website = existing.website || record.website;
    existing.stars = existing.stars ?? record.stars ?? null;
    if ((record.updatedAt || "") > (existing.updatedAt || "")) {
      existing.updatedAt = record.updatedAt;
      existing.version = record.version || existing.version;
    }
    if (tierRank[record.tier] > tierRank[existing.tier]) existing.tier = record.tier;
    existing.networks = [...new Set([...existing.networks, ...record.networks])];
    existing.actions = [...new Set([...existing.actions, ...record.actions])];
    for (const source of record.sources) {
      if (!existing.sources.some((s) => s.kind === source.kind && s.url === source.url)) {
        existing.sources.push(source);
      }
    }
    existing.id = `${slugify(existing.repo || existing.packageName || existing.registryName || existing.name)}-${hash(key)}`;
  }
  const byNameAndDescription = new Map();
  for (const record of byKey.values()) {
    const key = `${slugify(record.name)}|${slugify((record.description || "").slice(0, 120))}`;
    const existing = byNameAndDescription.get(key);
    if (!existing || !(record.description || "").length) {
      byNameAndDescription.set(key, record);
      continue;
    }
    for (const source of record.sources) {
      if (!existing.sources.some((s) => s.kind === source.kind && s.url === source.url)) existing.sources.push(source);
    }
    existing.networks = [...new Set([...existing.networks, ...record.networks])];
    existing.actions = [...new Set([...existing.actions, ...record.actions])];
  }
  return [...byNameAndDescription.values()];
}

export function packageNameFromUrl(url) {
  if (!url) return null;
  const npm = String(url).match(/npmjs\.com\/package\/((?:@[^/]+\/)?[^/?#]+)/i);
  if (npm) return decodeURIComponent(npm[1]).toLowerCase();
  const pypi = String(url).match(/pypi\.org\/project\/([^/?#]+)/i);
  if (pypi) return `pypi:${decodeURIComponent(pypi[1]).toLowerCase()}`;
  const crate = String(url).match(/crates\.io\/crates\/([^/?#]+)/i);
  if (crate) return `crate:${decodeURIComponent(crate[1]).toLowerCase()}`;
  return null;
}

const CHAIN_ALIASES = { evm: "ethereum", bnb: "bnb-chain" };
const normalizeChains = (chains) => [...new Set((chains || []).map((c) => CHAIN_ALIASES[c] || c))];

/**
 * Merge the curated 807-server universe into the discovered records.
 * Exact repo/package/name match only; unmatched curated servers are added
 * so an evidence-scanned seal never disappears because a search missed it.
 * Automated seal = regex evidence in docs, not an audit.
 */
export function mergeCuratedUniverse(records, curated, nowIso) {
  const byRepo = new Map(), byPackage = new Map(), byName = new Map();
  for (const record of records) {
    if (record.repo) byRepo.set(record.repo.toLowerCase(), record);
    if (record.packageName) byPackage.set(record.packageName.toLowerCase(), record);
    const nameKey = String(record.name).toLowerCase();
    if (!byName.has(nameKey)) byName.set(nameKey, record);
  }
  const claimed = new Set();
  let matched = 0, added = 0;
  for (const item of curated) {
    const repo = normalizeRepo(item.repoUrl || item.url);
    const packageName = packageNameFromUrl(item.packageUrl);
    let record = (repo && byRepo.get(repo))
      || (packageName && byPackage.get(packageName))
      || byName.get(String(item.name).toLowerCase())
      || null;
    if (record && claimed.has(record)) record = null;
    if (!record) {
      added += 1;
      record = {
        id: `${slugify(repo || packageName || item.name)}-${hash(repo ? `repo:${repo}` : packageName ? `pkg:${packageName}` : `name:${slugify(item.name)}`)}`,
        name: item.name, maker: repo ? repo.split("/")[0] : null,
        description: (item.description || "").slice(0, 600),
        registryName: null, repo, packageName,
        version: item.version || null, website: item.url || null,
        updatedAt: item.checkedDate || null,
        tier: item.category === "payment" ? "payment" : "executes",
        category: item.category === "payment" ? "payments" : item.category || "other",
        networks: normalizeChains(item.chains), actions: [],
        sources: [], firstSeenAt: nowIso, lastSeenAt: nowIso,
      };
      records.push(record);
    } else {
      matched += 1;
      if (record.tier === "adjacent") record.tier = item.category === "payment" ? "payment" : "executes";
      if ((item.description || "").length > (record.description || "").length) {
        record.description = item.description.slice(0, 600);
      }
      record.version = record.version || item.version || null;
      record.category = (item.category === "payment" ? "payments" : item.category) || record.category;
      record.networks = normalizeChains([...record.networks, ...(item.chains || [])]);
    }
    claimed.add(record);
    record.curated = true;
    record.popularity = item.popularity ?? record.popularity ?? null;
    const inspected = item.tier === "inspected" && item.seal !== "pending";
    const evidenceText = [item.evidenceSnippet, item.guardEvidenceSnippet].filter(Boolean).join("\n");
    const controlTypes = inspected
      ? extractControlTypes(evidenceText, item.custody)
      : ["unknown"];
    record.controlTypes = controlTypes;
    record.status = inspected ? "inspected" : "discovered";
    record.seal = inspected
      ? capEvidenceSeal(item.seal, item.custody, controlTypes, evidenceText)
      : "pending";
    record.evidence = inspected ? {
      kind: "automated-evidence-scan",
      custody: item.custody, checkedDate: item.checkedDate,
      controlType: primaryControlType(controlTypes),
      controlTypes,
      url: item.evidenceUrl || item.url,
      snippet: item.evidenceSnippet || null,
      guardSnippet: item.guardEvidenceSnippet || null,
    } : null;
    const sourceUrls = item.sourceUrls?.length ? item.sourceUrls : [item.url].filter(Boolean);
    sourceUrls.forEach((url, index) => {
      const kind = (item.sources || [])[index] || "curated-universe";
      if (url && !record.sources.some((s) => s.url === url)) record.sources.push({ kind, url });
    });
  }
  return { matched, added };
}

export function applyInspections(records, inspections, nowIso) {
  // Exact identifier match only. Substring matching once gave the Phantom
  // seal to an unrelated "idphantom" server; a seal on the wrong server is
  // worse than no seal. Each inspection attaches to at most one record.
  const claimed = new Map();
  const matchScore = (record, inspection) => {
    const fields = [
      [record.repo, 3], [record.packageName, 2],
      [record.registryName, 2], [record.name, 1],
    ];
    let best = 0;
    for (const alias of inspection.aliases) {
      for (const [field, score] of fields) {
        if (field && field.toLowerCase() === alias.toLowerCase()) best = Math.max(best, score);
      }
    }
    return best;
  };
  for (const inspection of inspections) {
    let winner = null;
    let winnerScore = 0;
    for (const record of records) {
      const score = matchScore(record, inspection);
      if (score > winnerScore) { winner = record; winnerScore = score; }
    }
    if (winner) claimed.set(winner, inspection);
  }
  const used = new Set([...claimed.values()].map((item) => item.id));
  for (const record of records) {
    const inspection = claimed.get(record);
    if (!inspection) {
      // Keep any curated evidence seal; only default brand-new records.
      if (!record.status) {
        record.status = "discovered";
        record.seal = "pending";
        record.inspection = null;
      }
      continue;
    }
    const inspected = inspection.seal !== "pending";
    // A pending human note (e.g. Drift) must not erase an evidence seal.
    if (inspected || record.status !== "inspected") {
      record.status = inspected ? "inspected" : "discovered";
      record.seal = inspection.seal;
    }
    record.name = inspection.name;
    record.maker = inspection.maker;
    record.networks = [...new Set([...inspection.networks, ...record.networks])];
    record.category = inspection.category;
    if (inspected) {
      record.tier = "executes";
      record.description = `${inspection.custody.en}. ${inspection.signing.en}.`;
    }
    if (inspected) {
      const inspectionText = [
        inspection.custody?.en, inspection.signing?.en, inspection.guardrail?.en,
        inspection.spendLimitDocumented ? "spend limit documented" : "",
      ].filter(Boolean).join("\n");
      record.controlTypes = extractControlTypes(inspectionText);
    }
    record.inspection = inspected ? { ...inspection, aliases: undefined, kind: "human" } : record.inspection || null;
    if (!record.sources.some((s) => s.url === inspection.source)) {
      record.sources.push({ kind: "inspection-source", url: inspection.source });
    }
  }
  // Curated entries must never disappear just because a registry search
  // missed them on a given day.
  for (const inspection of inspections) {
    if (used.has(inspection.id)) continue;
    const inspected = inspection.seal !== "pending";
    records.push({
      id: inspection.id,
      name: inspection.name,
      maker: inspection.maker,
      description: `${inspection.custody.en}. ${inspection.signing.en}.`,
      registryName: null,
      repo: normalizeRepo(inspection.source),
      packageName: null,
      version: null,
      website: inspection.source,
      updatedAt: inspection.checkedAt,
      tier: "executes",
      category: inspection.category,
      networks: inspection.networks,
      actions: ["sign"],
      sources: [{ kind: "inspection-source", url: inspection.source }],
      status: inspected ? "inspected" : "discovered",
      seal: inspection.seal,
      controlTypes: inspected ? extractControlTypes([
        inspection.custody?.en, inspection.signing?.en, inspection.guardrail?.en,
        inspection.spendLimitDocumented ? "spend limit documented" : "",
      ].filter(Boolean).join("\n")) : ["unknown"],
      inspection: inspected ? { ...inspection, aliases: undefined, kind: "human" } : null,
      firstSeenAt: nowIso,
      lastSeenAt: nowIso,
    });
  }
  return records;
}

function recordFingerprint(record) {
  return hash(JSON.stringify([
    record.name, record.description, record.version, record.updatedAt,
    record.tier, record.seal, record.status, record.controlTypes || ["unknown"],
    [...record.networks].sort(), [...record.actions].sort(),
  ]));
}

async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return fallback;
  }
}

async function writeJsonAtomic(path, value) {
  const tmp = `${path}.tmp`;
  await writeFile(tmp, `${JSON.stringify(value, null, 1)}\n`, "utf8");
  await rename(tmp, path);
}

export async function collect({ now = new Date() } = {}) {
  const nowIso = now.toISOString();
  const previous = await readJson(REGISTRY_PATH, { records: [] });
  const previousById = new Map((previous.records || []).map((r) => [r.id, r]));
  const inspections = await readJson(INSPECTIONS_PATH, []);
  const curatedSeed = await readJson(CURATED_PATH, { records: [] });
  const curated = curatedSeed.records || [];

  const sourceDefs = [
    ["official-registry", "Official MCP Registry", collectOfficialRegistry],
    ["npm", "npm registry", collectNpm],
    ["github", "GitHub repository search", collectGitHub],
    ["crates.io", "crates.io (Rust)", collectCrates],
    ["awesome-lists", "Awesome MCP lists (punkpeye, hive-intel, metatool-ai, wong2, appcypher)", collectAwesome],
    ["pypi", "PyPI recent releases (name-filtered)", collectPypi],
  ];
  const sources = [];
  const found = [];
  let anySourceFailed = false;
  for (const [kind, label, fn] of sourceDefs) {
    const stats = { kind, label, queriedAt: nowIso, found: 0, kept: 0, error: null };
    try {
      const records = await fn(stats);
      stats.kept = records.length;
      found.push(...records);
    } catch (error) {
      anySourceFailed = true;
      stats.error = error.status ? `HTTP ${error.status} (source stopped early; partial records kept)` : "source unavailable (partial records kept)";
      const partial = stats.partialRecords || [];
      stats.kept = partial.length;
      stats.partial = true;
      found.push(...partial);
      console.error(`[mcp-fiscal] source ${kind} stopped early, keeping ${partial.length} partial records: ${stats.error}`);
    }
    delete stats.partialRecords;
    sources.push(stats);
    console.log(`[mcp-fiscal] ${kind}: found=${stats.found} kept=${stats.kept}${stats.error ? " ERROR" : ""}`);
  }
  if (!found.length) throw new Error("All discovery sources returned nothing; refusing to overwrite the registry.");

  let records = mergeRecords(found);
  const curatedMerge = mergeCuratedUniverse(records, curated, nowIso);
  sources.push({
    kind: "curated-universe", label: "Curated universe seed (807 deduped, evidence-scanned)",
    queriedAt: nowIso, found: curated.length, kept: curated.length, error: null,
  });
  console.log(`[mcp-fiscal] curated: matched=${curatedMerge.matched} added=${curatedMerge.added}`);
  records = applyInspections(records, inspections, nowIso);
  for (const record of records) {
    record.networks = normalizeChains(record.networks);
    if (!record.status) { record.status = "discovered"; record.seal = "pending"; record.inspection = null; }
    if (!Array.isArray(record.controlTypes) || !record.controlTypes.length) {
      record.controlTypes = ["unknown"];
    }
    if (record.status !== "inspected") {
      record.seal = "pending";
      record.controlTypes = ["unknown"];
    }
  }

  const changes = [];
  const seenIds = new Set();
  for (const record of records) {
    seenIds.add(record.id);
    const before = previousById.get(record.id);
    record.firstSeenAt = before?.firstSeenAt || record.firstSeenAt || nowIso;
    record.lastSeenAt = nowIso;
    record.missingSince = null;
    record.fingerprint = recordFingerprint(record);
    if (!before) {
      changes.push({ at: nowIso, type: "new", id: record.id, name: record.name, tier: record.tier });
    } else if (before.fingerprint && before.fingerprint !== record.fingerprint) {
      changes.push({
        at: nowIso, type: "changed", id: record.id, name: record.name,
        fromVersion: before.version || null, toVersion: record.version || null,
        fromSeal: before.seal || null, toSeal: record.seal || null,
      });
    }
  }
  // A source outage must never erase known servers. Only a clean full run
  // may mark a server as missing, and even then the record is kept.
  for (const before of previous.records || []) {
    if (seenIds.has(before.id)) continue;
    if (anySourceFailed) {
      records.push({ ...before, stale: true });
    } else {
      const missing = { ...before, missingSince: before.missingSince || nowIso };
      records.push(missing);
      if (!before.missingSince) {
        changes.push({ at: nowIso, type: "missing", id: before.id, name: before.name });
      }
    }
  }

  const active = records.filter((r) => !r.missingSince);
  const inspected = active.filter((r) => r.status === "inspected");
  const coverage = {
    total: active.length,
    inspected: inspected.length,
    discovered: active.length - inspected.length,
    executes: active.filter((r) => r.tier === "executes").length,
    custody: active.filter((r) => r.tier === "custody").length,
    payment: active.filter((r) => r.tier === "payment").length,
    adjacent: active.filter((r) => r.tier === "adjacent").length,
    missing: records.length - active.length,
    seals: {
      guarded: active.filter((r) => r.seal === "guarded").length,
      elevated: active.filter((r) => r.seal === "elevated").length,
      high: active.filter((r) => r.seal === "high").length,
      pending: active.filter((r) => r.seal === "pending").length,
    },
    controlTypes: Object.fromEntries(CONTROL_TYPES.map((type) => [
      type,
      inspected.filter((r) => (r.controlTypes || ["unknown"]).includes(type)).length,
    ])),
    curated: {
      total: active.filter((r) => r.curated).length,
      inspected: active.filter((r) => r.curated && r.status === "inspected").length,
      pending: active.filter((r) => r.curated && r.status !== "inspected").length,
    },
    humanInspected: active.filter((r) => r.inspection?.kind === "human").length,
    rawPrivateKeyAmongInspected: inspected.filter(
      (r) => r.inspection?.rawPrivateKey || r.evidence?.custody === "raw private key").length,
    spendLimitDocumentedAmongInspected: inspected.filter((r) => r.inspection?.spendLimitDocumented).length,
    networks: Object.fromEntries(
      [...new Set(active.flatMap((r) => r.networks))].sort().map((network) => [
        network, active.filter((r) => r.networks.includes(network)).length,
      ])),
    categories: Object.fromEntries(
      [...new Set(active.map((r) => r.category))].sort().map((category) => [
        category, active.filter((r) => r.category === category).length,
      ])),
  };

  const tierRank = { executes: 0, custody: 1, payment: 2, adjacent: 3 };
  records.sort((a, b) => {
    const statusRank = (r) => (r.status === "inspected" ? 0 : r.missingSince ? 2 : 1);
    return statusRank(a) - statusRank(b)
      || tierRank[a.tier] - tierRank[b.tier]
      || String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""))
      || a.name.localeCompare(b.name);
  });

  const registry = {
    generatedAt: nowIso,
    collector: "scripts/collect-mcp-fiscal.mjs",
    schedule: "daily via .github/workflows/mcp-fiscal-daily.yml (runs on the default branch after merge)",
    honesty: "Discovery is not inspection. Pending servers have no seal and unknown custody. Seals come from an automated evidence scan of README/docs (guarded = docs claim an affirmative typed control; unknown control never sustains guarded) plus a few human inspections; neither is a code audit.",
    sources,
    coverage,
    recentChanges: [...changes, ...(previous.recentChanges || [])].slice(0, 100),
    records,
  };

  if ((previous.records || []).length > 100 && coverage.total < previous.records.length * 0.9) {
    throw new Error(`Registry shrank from ${previous.records.length} to ${coverage.total}; refusing to overwrite.`);
  }
  const isBaseline = !(previous.records || []).length;
  const recordedChanges = isBaseline
    ? [{ at: nowIso, type: "baseline", count: coverage.total, inspected: coverage.inspected }]
    : changes;
  registry.recentChanges = [...recordedChanges, ...(previous.recentChanges || [])].slice(0, 500);
  const history = await readJson(HISTORY_PATH, { events: [] });
  history.events = [...recordedChanges, ...(history.events || [])].slice(0, 5000);
  history.updatedAt = nowIso;

  const summary = {
    generatedAt: registry.generatedAt,
    schedule: registry.schedule,
    honesty: registry.honesty,
    sources: registry.sources,
    coverage: registry.coverage,
    recentChanges: registry.recentChanges.slice(0, 20),
    // Home bundle stays light: featured = human-inspected first, then
    // guarded/high Solana evidence records. Full list loads on /mcp-fiscal.
    featuredRecords: [
      ...records.filter((r) => r.inspection?.kind === "human"),
      ...records.filter((r) => r.status === "inspected" && r.inspection?.kind !== "human"
        && r.networks.includes("solana")),
      ...records.filter((r) => r.status === "inspected" && r.inspection?.kind !== "human"
        && !r.networks.includes("solana")),
    ].slice(0, 24),
    fullRegistryUrl: "/mcp-fiscal-registry.json",
  };
  await writeJsonAtomic(REGISTRY_PATH, registry);
  await writeJsonAtomic(SUMMARY_PATH, summary);
  await writeJsonAtomic(HISTORY_PATH, history);
  console.log(`[mcp-fiscal] registry: total=${coverage.total} inspected=${coverage.inspected} pending=${coverage.discovered} seals=${JSON.stringify(coverage.seals)} curated=${JSON.stringify(coverage.curated)} solana=${coverage.networks.solana || 0} executes=${coverage.executes} adjacent=${coverage.adjacent} changes=${changes.length}`);
  return registry;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  collect().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

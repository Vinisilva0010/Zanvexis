import { getAllPosts, type PostData } from "@/lib/blog";

export interface PageLink {
  path: string;
  title: string;
  description: string;
}

export const SERVICE_LINKS: PageLink[] = [
  {
    path: "/services/trading-bots",
    title: "Trading Bot Development",
    description: "Low-latency Rust execution engines, Solana arbitrage, market making, and built-in risk controls.",
  },
  {
    path: "/services/crypto-security",
    title: "Full-Stack Crypto Security",
    description: "Security across smart contracts, wallets, backend, frontend, and on-chain monitoring.",
  },
  {
    path: "/services/smart-contract-audits",
    title: "Smart Contract Audits",
    description: "Manual review, invariant fuzzing, and exploit simulation for Solana and EVM protocols.",
  },
  {
    path: "/services/wallet-treasury-security",
    title: "Wallet & Treasury Security",
    description: "Multi-sig and MPC signing, key management, and spending policies for crypto treasuries.",
  },
  {
    path: "/services/backend-security",
    title: "Backend Security & CI/CD Hardening",
    description: "Zero-trust APIs, Rust and Go services, secrets management, and attested pipelines.",
  },
  {
    path: "/services/frontend-domain-security",
    title: "Frontend & Domain Security",
    description: "Wallet drainer defense, CSP and SRI, and DNS and domain takeover prevention.",
  },
  {
    path: "/services/incident-response",
    title: "Monitoring & Incident Response",
    description: "On-chain monitoring, circuit breakers, and response playbooks built before an incident.",
  },
  {
    path: "/services/defi-protocols",
    title: "DeFi Protocol Design",
    description: "AMMs, lending pools, escrow systems, and tokenomics on Solana and EVM.",
  },
  {
    path: "/services/enterprise-blockchain",
    title: "Enterprise Blockchain",
    description: "Permissioned ledgers, decentralized identity, digital product passports, and traceability.",
  },
  {
    path: "/services/agentic-ai",
    title: "Agentic AI & Workflow Automation",
    description: "Production AI agents that run authorized tools and automate real business workflows.",
  },
];

export const PROJECT_LINKS: PageLink[] = [
  {
    path: "/plataforma-industrial-dados-energeticos",
    title: "Industrial Energy Telemetry Platform",
    description: "BACnet/IP, Modbus, and MQTT edge acquisition with AI anomaly diagnostics.",
  },
  {
    path: "/cryptographic-telemetry",
    title: "Cryptographic Telemetry Validation Engine",
    description: "Zero-trust validation of IoT and industrial data before AI or on-chain use.",
  },
  {
    path: "/smart-water-metering",
    title: "Smart Water Metering Platform",
    description: "Remote readings, individual cost allocation, and real-time leak detection.",
  },
  {
    path: "/circular-economy",
    title: "Circular Economy & E-Waste Traceability",
    description: "Smart bins, computer vision sorting, and blockchain chain of custody.",
  },
];

/** Hand-picked blog posts for each service/project page, most relevant first. */
const RELATED_POSTS: Record<string, string[]> = {
  "/services/trading-bots": ["trading-bot-architecture", "rust-trading-execution-engines", "solana-mev-protection-execution", "trading-risk-engine-architecture"],
  "/services/crypto-security": ["crypto-security-attack-surface", "crypto-company-attack-surface", "crypto-teams-overprotected-on-chain"],
  "/services/smart-contract-audits": ["smart-contract-security-before-deployment", "authorization-pdas-rwa-vault", "rwa-vault-security-checklist"],
  "/services/wallet-treasury-security": ["crypto-treasury-wallet-security", "stablecoin-treasury-architecture", "crypto-custody-counterparty-exposure", "go-wallets-custody-platforms"],
  "/services/backend-security": ["crypto-backend-security", "go-api-layer-crypto-platforms", "rust-financial-security-infrastructure"],
  "/services/frontend-domain-security": ["crypto-security-policies", "crypto-company-attack-surface", "crypto-security-attack-surface"],
  "/services/incident-response": ["crypto-incident-response-off-chain", "rust-observability-financial-systems", "go-crypto-platform-observability"],
  "/services/defi-protocols": ["rust-blockchain-defi-infrastructure", "tranche-waterfall-rwa-vault", "senior-junior-rwa-yield-tranches", "rwa-vault-security-stack"],
  "/services/enterprise-blockchain": ["on-chain-kyc-ssi-rwa-compliance", "rwa-protocol-trust-problem", "depin-treasuries-rwa-yield"],
  "/services/agentic-ai": ["agentic-finance-architecture", "go-ai-agents-crypto-infrastructure", "go-ai-agent-integration-rules"],
  "/plataforma-industrial-dados-energeticos": ["rust-observability-production", "go-market-data-pipelines", "rust-correctness-engineering"],
  "/cryptographic-telemetry": ["depin-treasuries-rwa-yield", "rust-correctness-engineering", "rust-type-system-domain-rules"],
  "/smart-water-metering": ["rust-observability-production", "depin-treasuries-rwa-yield", "go-market-data-pipelines"],
  "/circular-economy": ["on-chain-kyc-ssi-rwa-compliance", "rwa-protocol-trust-problem", "depin-treasuries-rwa-yield"],
};

export function relatedPostsFor(path: string, limit = 3): PostData[] {
  const posts = getAllPosts();
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  return (RELATED_POSTS[path] ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((post): post is PostData => Boolean(post))
    .slice(0, limit);
}

/** Services whose hand-picked reading list includes this post, plus keyword fallbacks. */
export function servicesForPost(slug: string, limit = 2): PageLink[] {
  const linked = SERVICE_LINKS.filter((service) => RELATED_POSTS[service.path]?.includes(slug));
  const keywordFallbacks: [RegExp, string][] = [
    [/trading|execution|market-data|risk-limits|mev/, "/services/trading-bots"],
    [/rwa|tranche|defi|depin|vault/, "/services/defi-protocols"],
    [/treasury|wallet|custody|stablecoin/, "/services/wallet-treasury-security"],
    [/agent|ai-/, "/services/agentic-ai"],
    [/security|attack|incident|smart-contract/, "/services/crypto-security"],
    [/rust|go-|async|api|observability|backend/, "/services/backend-security"],
  ];
  for (const [pattern, path] of keywordFallbacks) {
    if (pattern.test(slug) && !linked.some((s) => s.path === path)) {
      const service = SERVICE_LINKS.find((s) => s.path === path);
      if (service) linked.push(service);
    }
  }
  return linked.slice(0, limit);
}

const STOPWORDS = new Set(["crypto", "the", "and", "part", "2"]);

/** Other posts ranked by shared slug terms, newest first among ties. */
export function relatedPostsForPost(slug: string, limit = 3): PostData[] {
  const posts = getAllPosts();
  const terms = (s: string) => new Set(s.split("-").filter((t) => !STOPWORDS.has(t)));
  const mine = terms(slug);
  return posts
    .filter((post) => post.slug !== slug)
    .map((post, index) => ({
      post,
      index,
      score: Array.from(terms(post.slug)).filter((t) => mine.has(t)).length,
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(({ post }) => post);
}

import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "24/7 Monitoring & Incident Response | Web3 Security Ops | Zanvexis",
  description:
    "Real-time on-chain and infrastructure telemetry monitoring, automated smart contract circuit breakers, mempool threat interception, and rapid forensic incident response for DeFi protocols and mission-critical systems.",
  keywords: [
    "Incident Response",
    "On-Chain Monitoring",
    "Smart Contract Circuit Breakers",
    "Mempool Threat Detection",
    "Web3 Security Operations",
    "Forensic Root Cause Analysis",
    "Exploit Mitigation",
    "Zanvexis",
  ],
  openGraph: {
    title: "24/7 Monitoring & Incident Response | Web3 Security Ops | Zanvexis",
    description:
      "Detect anomalies, neutralize live exploits, and trigger automated circuit breakers with real-time on-chain telemetry and rapid response war-rooms.",
    url: "https://zanvexis.com/services/incident-response",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/services/incident-response",
  },
};

const incidentResponseData: ServicePageProps = {
  h1: "Monitoring & Incident Response",
  intro:
    "We provide 24/7 on-chain and infrastructure telemetry monitoring, automated smart contract circuit breakers, threat interception pipelines, and rapid forensic response war-rooms to neutralize live exploits, prevent capital drain, and restore protocol invariants in real time.",
  heroImage: "/service/im8.png",
  heroMetrics: [
    { value: "<30s", label: "Automated Incident Containment" },
    { value: "24/7/365", label: "Telemetry Surveillance" },
    { value: "100%", label: "Root-Cause Traceability" },
  ],
  capabilities: [
    {
      title: "Real-Time On-Chain Anomaly Ingestion",
      items: [
        "Sub-second event streaming from dedicated Solana RPCs, Ethereum nodes, and indexers",
        "Deterministic tracking of irregular token minting, flash-loan volume spikes, and pool drains",
        "Mempool inspection detecting malicious front-running and flash-loan attack bundles",
        "Continuous verification of smart contract invariant states and collateralization ratios",
      ],
      image: "/service/p1.png",
    },
    {
      title: "Automated Smart Contract Circuit Breakers",
      items: [
        "Programmatic emergency pause hooks triggered immediately upon invariant violation",
        "Autonomous flash-loan and flash-borrow lockouts across vulnerable pool partitions",
        "Cryptographic multi-sig fallback interfaces for fast human-in-the-loop overrides",
        "Granular function-level pausing to preserve non-affected protocol operations",
      ],
      image: "/service/p2.png",
    },
    {
      title: "Rapid Response War-Rooms & White-Hat Counter-Ops",
      items: [
        "Dedicated security engineers standing by 24/7 for zero-day triage and incident management",
        "White-hat counter-exploit rescue capabilities to front-run attackers and secure at-risk funds",
        "Direct communication lines with major exchanges, bridges, and validator networks for blacklisting",
        "Pre-established operational playbooks minimizing time-to-containment under crisis conditions",
      ],
      image: "/service/p3.png",
    },
    {
      title: "Deep Bytecode Forensics & Root-Cause Reconstruction",
      items: [
        "Deterministic transaction replay and call trace decompilation down to the instruction level",
        "Extraction of precise attacker entry vectors, reentrancy loops, and oracle desync proofs",
        "Comprehensive post-mortem reporting with exact bytecode offsets and patch architectures",
        "Legal-grade evidence collection and asset recovery tracing across multi-hop mixers",
      ],
      image: "/service/p4.png",
    },
    {
      title: "Infrastructure & Telemetry Health Telemetry",
      items: [
        "Continuous health checks for RPC node latency, validator sync status, and oracle freshness",
        "Kernel-level logging and anomaly detection across backend API gateways and key managers",
        "Automated alerts for rate-limit saturation, DDoS activity, and unauthorized admin key actions",
        "Immutable audit logging anchored to append-only storage for post-incident review",
      ],
      image: "/service/p5.png",
    },
  ],
  process: [
    {
      step: 1,
      title: "Invariant Modeling & Probe Instrumentation",
      description:
        "We map out protocol boundaries, defining strict mathematical invariants, critical pool balance ratios, and custom monitoring probes for on-chain and off-chain layers.",
      image: "/service/p1.png",
    },
    {
      step: 2,
      title: "Telemetry Streaming & Detection Engine Setup",
      description:
        "We deploy high-frequency event listeners, RPC webhooks, and mempool scanners configured with tailored heuristic rules and machine learning anomaly detectors.",
      image: "/service/p2.png",
    },
    {
      step: 3,
      title: "Circuit Breaker & Emergency Trigger Deployment",
      description:
        "We integrate automated pause logic and programmatic execution bots capable of pausing vulnerable contract functions within milliseconds of detected exploits.",
      image: "/service/p3.png",
    },
    {
      step: 4,
      title: "Continuous 24/7 Operations & Triage",
      description:
        "Our security operations team continuously monitors protocol telemetry, triaging automated warnings, inspecting abnormal transaction clusters, and escalating critical alerts.",
      image: "/service/p4.png",
    },
    {
      step: 5,
      title: "Containment, Forensics & Patch Remediation",
      description:
        "During an active incident, we execute containment procedures, trace stolen assets, deliver a full technical post-mortem, and implement verified smart contract patches.",
      image: "/service/p5.png",
    },
  ],
  applications: [
    {
      title: "High-TVL DeFi Lending & AMM Protocols",
      description:
        "Continuous surveillance of pool balances, oracle price feeds, and liquidation invariants with autonomous circuit breakers preventing catastrophic drainage.",
      image: "/service/p1.png",
    },
    {
      title: "Cross-Chain Bridges & Relayer Infrastructure",
      description:
        "Real-time monitoring of cross-chain message queues, proof verifiers, and multi-sig signers to intercept bridge hacks and double-spend attacks.",
      image: "/service/p2.png",
    },
    {
      title: "High-Frequency Trading Vaults & Liquid Staking",
      description:
        "Protecting automated trading vaults and staking smart contracts against MEV manipulation, unexpected depegs, and malicious governance proposals.",
      image: "/service/p3.png",
    },
    {
      title: "Institutional Wallets & Treasury Custody",
      description:
        "Instant detection and alerting of unauthorized multi-sig signer changes, unexpected high-value outflows, and timelock contract manipulations.",
      image: "/service/p4.png",
    },
    {
      title: "Industrial DePIN & Telemetry Networks",
      description:
        "Monitoring thousands of connected hardware nodes and edge gateways for mass offline anomalies, fake telemetry flooding, and consensus desynchronization.",
      image: "/service/p5.png",
    },
  ],
  techStack: [
    { category: "Monitoring & Tracing", technologies: ["Tenderly", "Helius", "Prometheus", "Grafana"] },
    { category: "Security Automation", technologies: ["OpenZeppelin Defender", "Forta", "Rust Bots", "PagerDuty"] },
    { category: "Forensic Tools", technologies: ["Phalcon", "Slither", "Foundry Chisel", "Blocksec"] },
    { category: "Chains Monitored", technologies: ["Solana", "Ethereum", "Arbitrum", "Base", "Polygon"] },
  ],
  caseStudies: [
    {
      title: "Automated Circuit Breaker Saves $22M in DeFi Lending Hack",
      description:
        "An anomalous flash-loan oracle desync triggered our custom Anchor circuit breaker within 2 blocks on Solana, pausing deposit instructions and saving $22M in user collateral from total drainage.",
      link: "/case-studies/lending-circuit-breaker-rescue",
      image: "/service/p1.png",
      metric1Value: "$22M",
      metric1Label: "Capital Protected",
      metric2Value: "<800ms",
      metric2Label: "Incident Isolation",
    },
    {
      title: "Post-Mortem & Fund Recovery for Cross-Chain Bridge",
      description:
        "Conducted a comprehensive forensic bytecode reconstruction following a relayer signature exploit. Traced asset laundering pathways across three separate chains, enabling law enforcement and partner exchanges to freeze $4.5M in assets.",
      link: "/case-studies/cross-chain-bridge-forensics",
      image: "/service/p2.png",
      metric1Value: "$4.5M",
      metric1Label: "Frozen / Recovered",
      metric2Value: "100%",
      metric2Label: "Exploit Path Documented",
    },
  ],
  testimonials: [
    {
      quote:
        "When an unexpected flash loan attack targeted our liquidity pools, Zanvexis automated monitoring triggered an instant circuit breaker before the attacker could withdraw funds. Their system literally saved our company.",
      author: "Dmitri Volkov",
      role: "Chief Technology Officer",
      company: "Aura Capital Markets",
      image: "/service/p3.png",
    },
    {
      quote:
        "Their post-mortem analysis and forensic bytecode breakdown gave our community and institutional investors total clarity on the exact attack vector and verified our patched deployment.",
      author: "Rachel Lin",
      role: "Head of Protocol Security",
      company: "Synapse Yield Vaults",
      image: "/service/p4.png",
    },
  ],
  faq: [
    {
      question: "How fast can an automated circuit breaker halt a live exploit?",
      answer:
        "Our automated response bots submit emergency pause transactions directly to low-latency private RPCs and validator bundles (such as Jito on Solana or Flashbots on Ethereum) within milliseconds of an invariant violation, frequently containing exploits in the very next block.",
    },
    {
      question: "What is the difference between standard alerting and active incident response?",
      answer:
        "Standard alerting simply pings your team on Slack or PagerDuty when an issue arises. Active incident response combines automated on-chain execution (pausing smart contracts, rerouting RPCs) with 24/7 dedicated security engineers who take direct operational counter-measures.",
    },
    {
      question: "How do you prevent false positives from pausing the protocol during volatile markets?",
      answer:
        "We build multi-parameter verification algorithms that distinguish between normal high-volatility market volume and true invariant failures (such as mathematical underflows, arbitrary state mutations, or unauthorized signer invocations).",
    },
    {
      question: "What deliverables are provided in a post-incident forensic engagement?",
      answer:
        "We deliver a detailed post-mortem report containing complete transaction call traces, bytecode-level vulnerability breakdowns, financial loss reconciliation, fund tracking maps, and verified smart contract patches.",
    },
  ],
  relatedArticles: [
    {
      title: "Designing Fail-Safe Circuit Breakers for Solana Anchor Programs",
      link: "/blog/solana-circuit-breaker-design",
      tag: "SMART CONTRACT OPS",
      description:
        "How to architect state-pausing mechanics without compromising decentralization or introducing admin keys.",
    },
    {
      title: "Real-Time Mempool Monitoring and Front-Running Threat Detection",
      link: "/blog/mempool-threat-detection",
      tag: "THREAT INTEL",
      description:
        "Techniques for scanning unconfirmed transaction queues to intercept predatory arbitrage and exploit bundles.",
    },
    {
      title: "Conducting Institutional-Grade Post-Mortems for Web3 Exploits",
      link: "/blog/web3-incident-post-mortem-guide",
      tag: "INCIDENT RESPONSE",
      description:
        "A structured methodology for bytecode decompilation, trace reconstruction, and transparent investor communication.",
    },
  ],
  relatedServices: [
    {
      title: "Smart Contract Audits",
      slug: "/services/smart-contract-audits",
      image: "/service/im9.png",
      description:
        "Comprehensive smart contract audits and formal verification across Solana Rust and EVM Solidity codebases.",
    },
    {
      title: "Backend & CI/CD Hardening",
      slug: "/services/backend-security",
      image: "/service/im6.png",
      description:
        "Zero-trust API gateways, memory-safe Rust services, and cryptographically signed deployment pipelines.",
    },
    {
      title: "Wallet & Treasury Security",
      slug: "/services/wallet-treasury-security",
      image: "/service/im5.png",
      description:
        "Multi-signature governance, hardware security module enclaves, and programmatic treasury custody for enterprise protocols.",
    },
  ],
  ctaText: "Enable 24/7 Threat Monitoring",
  ctaLink: "/contact",
};

export default function IncidentResponsePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "24/7 Monitoring & Incident Response",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Security Operations & Incident Response Engineering",
    description:
      "Real-time on-chain telemetry surveillance, automated circuit breaker deployment, mempool threat interception, and forensic post-mortem analysis.",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Incident Response Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Real-Time On-Chain Telemetry & Anomaly Detection",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Automated Smart Contract Circuit Breakers",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Forensic Investigation & Post-Mortem Engineering",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePageTemplate {...incidentResponseData} />
    </>
  );
}
import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Wallet & Treasury Security | Multi-Sig Governance & MPC Enclaves | Zanvexis",
  description:
    "Engineering institutional multi-signature treasury architectures, Multi-Party Computation (MPC) enclaves, Hardware Security Module (HSM) key management, timelock governance, and programmatic spending policies for DAOs and crypto protocols.",
  keywords: [
    "Wallet Security",
    "Treasury Security",
    "Multi-Sig Governance",
    "Solana Squads Multi-Sig",
    "Safe Gnosis Multi-Sig",
    "MPC Key Management",
    "Hardware Security Module HSM",
    "Zanvexis",
  ],
  openGraph: {
    title: "Wallet & Treasury Security | Multi-Sig Governance & MPC Enclaves | Zanvexis",
    description:
      "Eliminate single-point-of-failure private key risks with institutional multi-sig architectures, MPC enclaves, and cryptographic treasury governance.",
    url: "https://zanvexis.com/services/wallet-treasury-security",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/services/wallet-treasury-security",
  },
};

const walletTreasurySecurityData: ServicePageProps = {
  h1: "Wallet & Treasury Security",
  intro:
    "We engineer institutional-grade multi-signature governance architectures, Multi-Party Computation (MPC) signing enclaves, Hardware Security Module (HSM) key management, and timelocked spending policies. We eliminate single-point-of-failure private key risks to ensure programmatic, auditable custody across Solana and EVM treasuries.",
  heroImage: "/service/im5.png",
  heroMetrics: [
    { value: "$100M+", label: "Treasury Value Secured" },
    { value: "0", label: "Unauthorized Key Signatures" },
    { value: "100%", label: "Multi-Sig Policy Attestation" },
  ],
  capabilities: [
    {
      title: "Multi-Signature Governance & Timelock Architecture",
      items: [
        "Threshold signature policies (M-of-N) on Solana (Squads Protocol) and EVM (Safe / Gnosis)",
        "Mandatory timelock delay vaults preventing malicious instantaneous governance takeovers",
        "Granular proposal lifecycles with programmatic veto hooks and multi-stakeholder checks",
        "Automated spending limits, whitelist address validation, and instruction-level access gating",
      ],
      image: "/service/p1.png",
    },
    {
      title: "MPC Signing & Hardware Security Enclaves",
      items: [
        "Multi-Party Computation (MPC) integration distributing key shards across isolated nodes",
        "Hardware Security Module (HSM) and AWS Nitro Enclave integration for private key generation[cite: 1]",
        "Zero-knowledge signing protocols ensuring raw private keys are never assembled in memory",
        "Air-gapped transaction signing pipelines for ultra-cold reserve storage",
      ],
      image: "/service/p2.png",
    },
    {
      title: "Programmatic Spending Policies & Role-Based Access",
      items: [
        "Role-Based Access Control (RBAC) separating administrative, operational, and execution roles[cite: 1]",
        "Automated daily, weekly, and monthly spending caps enforced on-chain via smart contracts",
        "Cryptographically signed authorization policies for automated trading bot execution[cite: 1]",
        "Non-custodial escrow and programmatic sub-account routing for team disbursements[cite: 1]",
      ],
      image: "/service/p3.png",
    },
    {
      title: "Automated Payroll, Vesting & Streaming Escrows",
      items: [
        "Continuous on-chain token vesting streams with programmatic cliff and clawback parameters",
        "Multi-token payroll pipelines executing automated batch disbursements with multi-sig verification",
        "Auditable milestone-gated escrow contracts releasing capital upon verified telemetric proof[cite: 1]",
        "Complete provenance tracing and cryptographic reporting for financial auditing compliance[cite: 1]",
      ],
      image: "/service/p4.png",
    },
    {
      title: "Key Lifecycle Management & Zero-Leakage Rotation",
      items: [
        "Automated dynamic key rotation protocols eliminating static credentials across systems[cite: 1]",
        "Zero-trust CI/CD deployment authentication with short-lived ephemeral signing tokens[cite: 1]",
        "Continuous anomaly detection monitoring signer behavior, IP geography, and signing frequency[cite: 1]",
        "Emergency multi-party key revocation and automated asset migration playbooks",
      ],
      image: "/service/p5.png",
    },
  ],
  process: [
    {
      step: 1,
      title: "Custody Modeling & Risk Profiling",
      description:
        "We assess your protocol's capital velocity, signer distribution, governance tiers, and threat models to define optimal threshold policies and timelock delays.",
      image: "/service/p1.png",
    },
    {
      step: 2,
      title: "Multi-Sig & MPC Policy Configuration",
      description:
        "We deploy multi-signature governance vaults, configure M-of-N threshold rules, and establish cryptographic MPC key generation ceremonies.",
      image: "/service/p2.png",
    },
    {
      step: 3,
      title: "Hardware Enclave & RBAC Integration",
      description:
        "We integrate Hardware Security Modules (HSM) and cloud enclaves, establishing strict Role-Based Access Control (RBAC) for all signing operations[cite: 1].",
      image: "/service/p3.png",
    },
    {
      step: 4,
      title: "Timelock Gating & Spending Limits",
      description:
        "We deploy on-chain spending limiters, destination whitelists, and emergency pause circuit breakers to protect reserves from unauthorized drainage.",
      image: "/service/p4.png",
    },
    {
      step: 5,
      title: "Mainnet Execution & Continuous Surveillance",
      description:
        "We execute the secure treasury asset migration, verify on-chain state invariants, and connect 24/7 telemetry monitoring for all signer activities.",
      image: "/service/p5.png",
    },
  ],
  applications: [
    {
      title: "Protocol Treasuries & DAO Reserves",
      description:
        "Securing multi-million dollar protocol treasuries with decentralized multi-sig threshold governance, timelock veto periods, and auditable reserves.",
      image: "/service/p1.png",
    },
    {
      title: "Institutional Asset Custody & Hedge Funds",
      description:
        "Hardware-backed MPC custody frameworks for crypto asset managers requiring strict corporate signing policies and zero key exposure.",
      image: "/service/p2.png",
    },
    {
      title: "Automated Contributor Vesting & Payroll",
      description:
        "Non-custodial smart contracts streaming linear token distributions to founders, advisors, and employees with programmatic governance controls.",
      image: "/service/p3.png",
    },
    {
      title: "DePIN Operator Rewards & Escrow",
      description:
        "Programmatic escrow vaults distributing micro-payments to physical hardware and sensor operators based on cryptographically verified uptime proofs[cite: 1].",
      image: "/service/p4.png",
    },
    {
      title: "Exchange & Market Maker Hot/Cold Wallets",
      description:
        "Tiered liquidity architectures with automated hot wallet refilling, cold reserve multi-sig isolation, and strict withdrawal rate-limiting.",
      image: "/service/p5.png",
    },
  ],
  techStack: [
    { category: "Multi-Sig & MPC", technologies: ["Squads Protocol", "Safe (Gnosis)", "Fireblocks", "Turnkey"] },
    { category: "Enclaves & HSM", technologies: ["AWS Nitro Enclaves", "YubiHSM", "Ledger Enterprise", "HashiCorp Vault"] },
    { category: "Languages", technologies: ["Rust", "Solidity", "TypeScript", "Go"] },
    { category: "Chains Supported", technologies: ["Solana", "Ethereum", "Arbitrum", "Base", "Polygon"] },
  ],
  caseStudies: [
    {
      title: "Multi-Sig Treasury Migration for $45M DeFi Protocol",
      description:
        "Architected and executed the non-custodial treasury migration of a Solana DeFi lending protocol to Squads Protocol. Implemented a 4-of-7 multi-sig threshold with a 48-hour timelock vault, securing $45M in reserve assets against insider collusion.",
      link: "/case-studies/defi-treasury-multisig-migration",
      image: "/service/p1.png",
      metric1Value: "$45M",
      metric1Label: "Treasury Secured",
      metric2Value: "48h",
      metric2Label: "Timelock Gating",
    },
    {
      title: "Zero-Trust MPC Enclave for High-Frequency Desk",
      description:
        "Integrated an AWS Nitro Enclave and MPC signing pipeline for an automated arbitrage trading desk. Enabled programmatic transaction signing at sub-millisecond speeds while ensuring private key material never existed in plaintext memory.",
      link: "/case-studies/mpc-signing-enclave",
      image: "/service/p2.png",
      metric1Value: "0",
      metric1Label: "Key Exfiltrations",
      metric2Value: "<2ms",
      metric2Label: "Signing Latency",
    },
  ],
  testimonials: [
    {
      quote:
        "Zanvexis designed a treasury governance architecture that gave our DAO absolute security without slowing down routine operations. The multi-sig timelock system eliminated all insider risk.",
      author: "Sebastian Meyer",
      role: "Governance Lead",
      company: "Aura Decentralized Reserve",
      image: "/service/p3.png",
    },
    {
      quote:
        "Their MPC enclave setup allowed our high-frequency bots to sign hundreds of transactions per minute without exposing private keys to our application servers.",
      author: "Vikram Malhotra",
      role: "Chief Technology Officer",
      company: "Kinetix Trading Partners",
      image: "/service/p4.png",
    },
  ],
  faq: [
    {
      question: "Why is a multi-signature wallet superior to a standard hardware wallet for treasury management?",
      answer:
        "A standard hardware wallet still relies on a single private key; if that device is lost, stolen, or coerced, all funds can be drained instantly. Multi-signature wallets distribute authorization across multiple independent parties (e.g., 4-of-7), requiring cryptographic consensus before any funds can move.",
    },
    {
      question: "How do timelock vaults protect protocol treasuries from malicious governance takeovers?",
      answer:
        "Timelocks enforce an unbypassable delay (e.g., 24 to 72 hours) between the moment a multi-sig proposal is approved and when it actually executes on-chain. This gives the community, liquidity providers, and security teams time to inspect the transaction, detect malicious changes, and exercise veto or exit mechanisms.",
    },
    {
      question: "What is Multi-Party Computation (MPC) and how does it differ from multi-sig?",
      answer:
        "Multi-sig operates on-chain via smart contracts that require multiple distinct signatures. MPC operates off-chain at the cryptographic level: a single private key is mathematically split into secret shares among multiple computers that collaboratively sign transactions without ever reconstructing the full key.",
    },
    {
      question: "Can programmatic spending limits be enforced for automated trading bots and microservices?",
      answer:
        "Yes. We configure smart contract spending controllers and session key policies that allow automated bots to spend up to a strictly defined dollar or token cap per day while preventing unauthorized transfers outside pre-whitelisted destination contracts.",
    },
  ],
  relatedArticles: [
    {
      title: "Designing Multi-Sig Governance Architectures on Solana with Squads",
      link: "/blog/solana-multisig-squads-architecture",
      tag: "TREASURY & GOVERNANCE",
      description:
        "A technical blueprint for deploying threshold vaults, timelocks, and spending limits on Solana.",
    },
    {
      title: "Securing High-Velocity Trading Bots with AWS Nitro MPC Enclaves",
      link: "/blog/mpc-enclaves-trading-bots",
      tag: "KEY MANAGEMENT",
      description:
        "How to isolate cryptographic signing operations in memory-safe hardware enclaves without adding latency.",
    },
    {
      title: "Best Practices for DAO Treasury Risk Management and Timelocks",
      link: "/blog/dao-treasury-risk-management",
      tag: "DEFI SECURITY",
      description:
        "Structuring multi-stakeholder governance policies to prevent rogue admin takeovers and malicious proposals.",
    },
  ],
  relatedServices: [
    {
      title: "DeFi Protocol Design",
      slug: "/services/defi-protocols",
      image: "/service/im4.png",
      description:
        "Engineering high-throughput decentralized finance protocols, concentrated liquidity AMMs, and algorithmic lending pools.",
    },
    {
      title: "Smart Contract Audits",
      slug: "/services/smart-contract-audits",
      image: "/service/im9.png",
      description:
        "Comprehensive smart contract audits and formal verification across Solana Rust and EVM Solidity codebases.",
    },
    {
      title: "Monitoring & Incident Response",
      slug: "/services/incident-response",
      image: "/service/im8.png",
      description:
        "24/7 telemetry monitoring, automated circuit breakers, and rapid containment protocols for live exploits.",
    },
  ],
  ctaText: "Secure Your Treasury",
  ctaLink: "/contact",
};

export default function WalletTreasurySecurityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Wallet & Treasury Security",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Digital Asset Custody & Treasury Governance Engineering",
    description:
      "Institutional multi-signature treasury architecture, MPC signing enclaves, HSM key management, and timelock governance policies.",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Wallet & Treasury Security Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Multi-Signature Governance & Timelock Vaults",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "MPC Signing & Hardware Security Enclaves",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Programmatic Spending Controls & Key Lifecycle Management",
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
      <ServicePageTemplate {...walletTreasurySecurityData} />
    </>
  );
}
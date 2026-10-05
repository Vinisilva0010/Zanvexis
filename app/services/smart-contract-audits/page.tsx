import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Smart Contract Audits & Formal Verification | Zanvexis",
  description:
    "Comprehensive line-by-line smart contract security audits, mathematical formal verification, invariant fuzzing, and adversarial exploit simulations across Solana Anchor and EVM Solidity protocols.",
  keywords: [
    "Smart Contract Audit",
    "Solana Anchor Security Audit",
    "Solidity Smart Contract Security",
    "Formal Verification",
    "Invariant Fuzz Testing",
    "Rust Smart Contract Audit",
    "DeFi Vulnerability Assessment",
    "Zanvexis",
  ],
  openGraph: {
    title: "Smart Contract Audits & Formal Verification | Zanvexis",
    description:
      "Eliminate reentrancy, arithmetic overflows, account validation bypasses, and flash loan attack vectors before mainnet deployment.",
    url: "https://zanvexis.com/services/smart-contract-audits",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/services/smart-contract-audits",
  },
};

const smartContractAuditsData: ServicePageProps = {
  h1: "Smart Contract Audits",
  intro:
    "We deliver rigorous manual line-by-line source code audits, automated symbolic execution, property-based invariant fuzzing, and mathematical formal verification for Solana (Rust/Anchor) and EVM (Solidity/Foundry) protocols to eliminate vulnerabilities prior to mainnet deployment.",
  heroImage: "/service/im9.png",
  heroMetrics: [
    { value: "100%", label: "Manual Line-by-Line Review" },
    { value: "0", label: "Post-Audit Exploits" },
    { value: "100k+", label: "Lines of Code Audited" },
  ],
  capabilities: [
    {
      title: "Deep Manual Code Review & Logic Analysis",
      items: [
        "Exhaustive line-by-line inspection of Rust (Anchor) and Solidity/Yul state machines",
        "Discovery of complex logical flaws, race conditions, and business invariant violations",
        "Auditing cross-program invocations (CPI), arbitrary account loading, and signer checks",
        "Analysis of precision loss, rounding directions, and arithmetic edge cases in token math",
      ],
      image: "/service/p1.png",
    },
    {
      title: "Property-Based Invariant Testing & Fuzzing",
      items: [
        "Automated invariant fuzzing using Foundry, Echidna, and custom Trident test harnesses",
        "Generation of millions of pseudorandom instruction sequences to break protocol bounds",
        "Stateful fuzz testing verifying constant collateralization ratios and pool balances",
        "Differential fuzzing comparing optimized Rust implementations against reference models",
      ],
      image: "/service/p2.png",
    },
    {
      title: "Formal Verification & Symbolic Execution",
      items: [
        "Mathematical specification and verification of protocol core state transition proofs",
        "Symbolic execution using Manticore and Certora Prover to detect unreachable paths",
        "Formal validation of liquidation curves, fee splits, and mint/burn invariant constraints",
        "Verification of cryptographic signature schemes and zero-knowledge circuit constraints",
      ],
      image: "/service/p3.png",
    },
    {
      title: "Adversarial Exploit & Flash-Loan Simulation",
      items: [
        "Development of executable Proof-of-Concept (PoC) exploit scripts for all discovered issues",
        "Simulation of complex multi-block flash loan borrowing, oracle desync, and pool drain attacks",
        "Testing protocol resilience against MEV sandwiching and transaction reordering vectors",
        "Validation of emergency pause mechanisms and circuit breaker responsiveness under attack",
      ],
      image: "/service/p4.png",
    },
    {
      title: "Remediation Guidance & Re-Audit Certification",
      items: [
        "Actionable code patch recommendations and architectural refactoring support",
        "Collaborative verification of remediated branches to ensure zero regression bugs",
        "Publication of an institutional-grade audit report with clear severity rankings (CVSS)",
        "Cryptographically signed on-chain verification certificate attesting to audit completion",
      ],
      image: "/service/p5.png",
    },
  ],
  process: [
    {
      step: 1,
      title: "Scoping & Threat Modeling",
      description:
        "We dissect protocol whitepapers, technical specifications, and smart contract interfaces to map all trust boundaries, user roles, external dependencies, and privileged keys.",
      image: "/service/p1.png",
    },
    {
      step: 2,
      title: "Automated Fuzzing & Static Analysis",
      description:
        "We run custom static analyzers and invariant fuzzers across the codebase to identify standard vulnerability classes, arithmetic overflow risks, and unchecked external calls.",
      image: "/service/p2.png",
    },
    {
      step: 3,
      title: "Manual Line-by-Line Inspection",
      description:
        "Our senior security engineers manually examine every line of code, validating business logic assumptions, account validation macros, and complex state transition mechanics.",
      image: "/service/p3.png",
    },
    {
      step: 4,
      title: "PoC Exploit Development & Remediation",
      description:
        "We write working exploit scripts to prove vulnerability severity and collaborate directly with your engineering team to implement precise, gas-efficient code fixes.",
      image: "/service/p4.png",
    },
    {
      step: 5,
      title: "Re-Audit & Cryptographic Certification",
      description:
        "We re-verify the patched codebase, mathematically confirm all invariant constraints hold, and deliver the final public report and signed audit attestation.",
      image: "/service/p5.png",
    },
  ],
  applications: [
    {
      title: "Lending, Borrowing & Collateral Markets",
      description:
        "Auditing interest rate curves, liquidation triggers, and multi-collateral vault architectures against price oracle manipulation and bad debt accumulation.",
      image: "/service/p1.png",
    },
    {
      title: "Automated Market Makers (AMMs) & DEXs",
      description:
        "Verifying concentrated liquidity math, tick-spacing logic, swap routing, and fee accumulation algorithms across high-throughput decentralized exchanges.",
      image: "/service/p2.png",
    },
    {
      title: "Cross-Chain Bridges & Message Relayers",
      description:
        "Auditing threshold signature verifiers, multi-sig consensus contracts, and deposit/withdrawal queues against double-spending and validator hijacking.",
      image: "/service/p3.png",
    },
    {
      title: "Liquid Staking & Yield Aggregators",
      description:
        "Inspecting epoch-based rewards compounding, unbonding queue logic, and validator delegation mechanics for non-custodial staking protocols.",
      image: "/service/p4.png",
    },
    {
      title: "Real-World Asset (RWA) & Escrow Vaults",
      description:
        "Ensuring compliance-gated tokenization vaults, programmatic escrow settlements, and multi-party governance timelocks execute without state deadlocks.",
      image: "/service/p5.png",
    },
  ],
  techStack: [
    { category: "Languages", technologies: ["Rust", "Solidity", "Yul", "TypeScript"] },
    { category: "Frameworks", technologies: ["Anchor", "Foundry", "Hardhat", "Trident"] },
    { category: "Analysis Tools", technologies: ["Slither", "Echidna", "Certora", "Manticore"] },
    { category: "Chains Audited", technologies: ["Solana", "Ethereum", "Arbitrum", "Base", "Polygon"] },
  ],
  caseStudies: [
    {
      title: "Solana Lending Protocol Security Audit ($60M TVL)",
      description:
        "Conducted a comprehensive security audit of a Solana Anchor lending protocol. Identified 8 vulnerabilities, including a critical arbitrary CPI signer exploit and a rounding-direction error in interest compounding, protecting $60M in assets.",
      link: "/case-studies/solana-lending-audit",
      image: "/service/p1.png",
      metric1Value: "8 Issues",
      metric1Label: "Identified & Remediated",
      metric2Value: "$60M",
      metric2Label: "TVL Secured",
    },
    {
      title: "Foundry Invariant Fuzzing for Concentrated Liquidity AMM",
      description:
        "Engineered an automated invariant testing suite running 500,000 fuzz runs. Discovered a subtle precision-loss vector during extreme single-tick liquidity imbalances that could have enabled zero-cost liquidity extraction.",
      link: "/case-studies/clmm-amm-invariant-audit",
      image: "/service/p2.png",
      metric1Value: "500k+",
      metric1Label: "Fuzz Sequences Run",
      metric2Value: "100%",
      metric2Label: "Math Invariants Proven",
    },
  ],
  testimonials: [
    {
      quote:
        "Zanvexis uncovered an architectural account-validation vulnerability in our Anchor program that two previous automated security tools completely missed. Their deep knowledge of the Solana runtime is exceptional.",
      author: "Nikolai Petrov",
      role: "Lead Smart Contract Engineer",
      company: "Vortex Perpetual Exchange",
      image: "/service/p3.png",
    },
    {
      quote:
        "The proof-of-concept exploits they provided made remediation straightforward for our dev team. The final audit report gave our institutional backers complete confidence prior to mainnet launch.",
      author: "Claire Sterling",
      role: "Co-Founder & CEO",
      company: "Hyperion Liquidity Network",
      image: "/service/p4.png",
    },
  ],
  faq: [
    {
      question: "What is the difference between automated scanning and a manual smart contract audit?",
      answer:
        "Automated tools quickly flag known syntactic patterns and common code smells, but they cannot comprehend complex business logic, game-theoretic economic attack vectors, or multi-contract race conditions. Our audits combine automated fuzzing with rigorous line-by-line manual code review by senior engineers.",
    },
    {
      question: "What specific vulnerability classes do you check for in Solana Anchor programs?",
      answer:
        "We audit missing signer checks, arbitrary CPI invocations, account type confusion, PDA bump seed canonicalization, duplicate mutable account injection, integer overflows/underflows, and closing account re-initialization vulnerabilities.",
    },
    {
      question: "How long does a comprehensive smart contract audit take?",
      answer:
        "A typical audit takes between 1 to 3 weeks depending on the total effective lines of code (nSLOC), instruction complexity, and protocol dependencies. We provide continuous updates and intermediate findings throughout the review period.",
    },
    {
      question: "What deliverables are included with the audit?",
      answer:
        "You receive an executive summary, a detailed vulnerability breakdown with CVSS severity scoring, working Proof-of-Concept exploit scripts, exact code refactoring recommendations, and a final verification certificate once fixes are verified.",
    },
  ],
  relatedArticles: [
    {
      title: "Common Account Validation Pitfalls in Solana Anchor Programs",
      link: "/blog/solana-anchor-account-validation-pitfalls",
      tag: "SOLANA SECURITY",
      description:
        "An in-depth guide to preventing missing signer exploits, arbitrary CPI calls, and duplicate account vulnerabilities.",
    },
    {
      title: "Property-Based Invariant Fuzzing with Foundry and Trident",
      link: "/blog/property-based-invariant-fuzzing",
      tag: "FUZZING & AUDITING",
      description:
        "How to design mathematical invariant tests that automatically uncover edge-case logic failures in DeFi smart contracts.",
    },
    {
      title: "Mitigating Flash Loan Attack Vectors in AMM Invariant Calculations",
      link: "/blog/flash-loan-amm-invariant-mitigation",
      tag: "DEFI SECURITY",
      description:
        "Architecting flash-loan resistant pricing models, TWAP checks, and state assertions for on-chain markets.",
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
      title: "Wallet & Treasury Security",
      slug: "/services/wallet-treasury-security",
      image: "/service/im5.png",
      description:
        "Multi-signature governance, hardware security module enclaves, and programmatic treasury custody for enterprise protocols.",
    },
    {
      title: "Monitoring & Incident Response",
      slug: "/services/incident-response",
      image: "/service/im8.png",
      description:
        "24/7 telemetry monitoring, automated circuit breakers, and rapid containment protocols for live exploits.",
    },
  ],
  ctaText: "Request a Smart Contract Audit",
  ctaLink: "/contact",
};

export default function SmartContractAuditsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Smart Contract Audits & Formal Verification",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Smart Contract Security Auditing & Code Verification",
    description:
      "Manual line-by-line smart contract audits, formal verification, and invariant fuzzing for Solana Rust and EVM Solidity protocols.",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Smart Contract Audit Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Manual Line-by-Line Source Code Auditing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Property-Based Invariant Fuzzing",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Formal Verification & PoC Exploit Engineering",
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
      <ServicePageTemplate {...smartContractAuditsData} />
    </>
  );
}
import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Enterprise Blockchain Infrastructure & Digital Passports | Zanvexis",
  description:
    "Architecting permissioned and public distributed ledger systems, decentralized identity networks (DIDs/VCs), digital product passports, and cryptographic supply chain traceability for multi-stakeholder consortiums.",
  keywords: [
    "Enterprise Blockchain",
    "Decentralized Identifiers DIDs",
    "Verifiable Credentials VCs",
    "Digital Product Passports DPP",
    "Supply Chain Traceability",
    "Chain of Custody Blockchain",
    "IIoT Telemetry Anchoring",
    "Zanvexis",
  ],
  openGraph: {
    title: "Enterprise Blockchain Infrastructure & Digital Passports | Zanvexis",
    description:
      "Connect physical assets, enterprise ERPs, and industrial telemetry to cryptographically verifiable, multi-party distributed ledgers.",
    url: "https://zanvexis.com/services/enterprise-blockchain",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/services/enterprise-blockchain",
  },
};

const enterpriseBlockchainData: ServicePageProps = {
  h1: "Enterprise Blockchain Infrastructure",
  intro:
    "We engineer production-grade distributed ledger architectures, decentralized identity registries, verifiable credential ecosystems, and digital product passports. We bridge physical assets, industrial machines, and corporate software into tamper-proof, auditable multi-organization networks.",
  heroImage: "/service/im22.png",
  heroMetrics: [
    { value: "100%", label: "Verifiable Chain of Custody" },
    { value: "<1s", label: "Consortium Consensus Finality" },
    { value: "0", label: "Single Points of Failure" },
  ],
  capabilities: [
    {
      title: "Decentralized Identifiers & Verifiable Credentials",
      items: [
        "W3C-compliant Decentralized Identifiers (DIDs) for organizations, operators, and physical machines[cite: 1]",
        "Verifiable Credential (VC) issuance, presentation, and instant cryptographic verification pipelines[cite: 1]",
        "Zero-Knowledge Proof (ZKP) circuits enabling selective disclosure and privacy-preserving compliance[cite: 1]",
        "On-chain revocation registries and dynamic cryptographic key lifecycle management[cite: 1]",
      ],
      image: "/service/p1.png",
    },
    {
      title: "Digital Product Passports & Asset Digital Twins",
      items: [
        "Persistent token-bound asset identities mapping origin, technical specifications, and serial numbers[cite: 1]",
        "End-to-end lifecycle recording from raw materials and manufacturing to maintenance and recycling[cite: 1]",
        "Circular economy verification and automated ESG compliance reporting for regulatory frameworks[cite: 1]",
        "Cryptographic proof of repair, parts replacement, and end-of-life material recovery[cite: 1]",
      ],
      image: "/service/p2.png",
    },
    {
      title: "Cryptographic Traceability & Chain of Custody",
      items: [
        "Multi-stakeholder responsibility handoffs sealed with verifiable digital signatures[cite: 1]",
        "Timestamped geospatial and telemetric evidence anchoring for transit validation[cite: 1]",
        "Elimination of counterparty disputes through shared, append-only operational event logs[cite: 1]",
        "Deterministic audit trail reconstruction for cross-border logistics and regulated goods[cite: 1]",
      ],
      image: "/service/p3.png",
    },
    {
      title: "High-Throughput Telemetry Anchoring",
      items: [
        "Hybrid architecture: high-frequency IIoT sensor streaming off-chain with periodic on-chain root proof anchoring[cite: 1]",
        "Hardware-level cryptographic signature verification for edge gateways and smart meters[cite: 1]",
        "Deterministic detection of telemetry tampering, sequence gaps, and replay attacks[cite: 1]",
        "Automated data quarantine and trust-score scoring prior to smart contract state commitment[cite: 1]",
      ],
      image: "/service/p4.png",
    },
    {
      title: "Consortium Ledgers & Custom Smart Contracts",
      items: [
        "Permissioned Byzantine Fault Tolerant (BFT) networks and high-performance public ledger integration[cite: 1]",
        "Strict Role-Based Access Control (RBAC) governing multi-enterprise read/write permissions[cite: 1]",
        "Automated multi-party escrow, conditional payments, and milestone settlement logic[cite: 1]",
        "Seamless bi-directional integration with SAP, Oracle, and enterprise ERP systems via secure APIs[cite: 1]",
      ],
      image: "/service/p5.png",
    },
  ],
  process: [
    {
      step: 1,
      title: "Consortium Governance & Threat Modeling",
      description:
        "We map out the multi-stakeholder ecosystem, defining validator permissions, privacy boundaries, consensus mechanisms, and compliance requirements.",
      image: "/service/p1.png",
    },
    {
      step: 2,
      title: "Identity & Credential Schema Design",
      description:
        "We architect DID methods, verifiable credential schemas, and cryptographic key management policies for all participating entities and physical assets[cite: 1].",
      image: "/service/p2.png",
    },
    {
      step: 3,
      title: "Smart Contract & State Machine Development",
      description:
        "We develop deterministic smart contracts in Rust or Solidity, implementing strict state transitions, access gating, and invariant validation.",
      image: "/service/p3.png",
    },
    {
      step: 4,
      title: "IoT Edge & Enterprise ERP Integration",
      description:
        "We build secure API bridges and edge gateway ingestion pipelines connecting physical telemetric sensors directly to the ledger validation layer[cite: 1].",
      image: "/service/p4.png",
    },
    {
      step: 5,
      title: "Consortium Deployment & Continuous Audit",
      description:
        "We deploy the distributed nodes, configure automated telemetry integrity monitors, and establish real-time cryptographic audit dashboards.",
      image: "/service/p5.png",
    },
  ],
  applications: [
    {
      title: "Circular Economy & E-Waste Tracking",
      description:
        "Tracking electronic components from initial manufacture through certified recycling and material recovery with auditable proof of green compliance[cite: 1].",
      image: "/service/p1.png",
    },
    {
      title: "Industrial Manufacturing & Supply Chain",
      description:
        "Unified chain-of-custody logging across suppliers, assembly plants, and freight carriers to eliminate counterfeit components and billing disputes[cite: 1].",
      image: "/service/p2.png",
    },
    {
      title: "Decentralized Physical Infrastructure (DePIN)",
      description:
        "Rewarding independent operators for providing verifiable physical utility infrastructure, bandwidth, or sensor telemetry using smart contracts[cite: 1].",
      image: "/service/p3.png",
    },
    {
      title: "Utility Metering & Verified Carbon Credits",
      description:
        "Anchoring verified water and electrical savings telemetry on-chain to mint auditable carbon credits and automated ESG certifications[cite: 1].",
      image: "/service/p4.png",
    },
    {
      title: "Cross-Organization Partner Verification",
      description:
        "Instant cryptographic verification of vendor certifications, employee authorizations, and regulatory compliance without central database bottlenecks[cite: 1].",
      image: "/service/p5.png",
    },
  ],
  techStack: [
    { category: "Ledgers", technologies: ["Solana", "Hyperledger Fabric", "Polygon", "Substrate"] },
    { category: "Identity & ZK", technologies: ["W3C DIDs", "Verifiable Credentials", "Circom", "SnarkJS"] },
    { category: "Languages", technologies: ["Rust", "Go", "TypeScript", "Solidity"] },
    { category: "Integration", technologies: ["MQTT", "gRPC", "PostgreSQL", "Kafka"] },
  ],
  caseStudies: [
    {
      title: "Industrial E-Waste Digital Passport Ecosystem",
      description:
        "Architected an end-to-end digital product passport network connecting smart bins, optical sorting sensors, and recycling facilities. Recorded over 80,000 verified recycling events with complete chain-of-custody proofs on-chain[cite: 1].",
      link: "/case-studies/digital-product-passport-ewaste",
      image: "/service/p1.png",
      metric1Value: "80,000+",
      metric1Label: "Verified Assets",
      metric2Value: "100%",
      metric2Label: "Audit Compliance",
    },
    {
      title: "Multi-Enterprise Utility Telemetry Anchoring",
      description:
        "Implemented a cryptographic validation layer for a consortium of industrial parks. Ingested continuous BACnet/IP and Modbus energy telemetry, anchoring cryptographic proof roots to resolve multi-tenant energy billing disputes[cite: 1].",
      link: "/case-studies/utility-telemetry-anchoring",
      image: "/service/p2.png",
      metric1Value: "0",
      metric1Label: "Billing Disputes",
      metric2Value: "<500ms",
      metric2Label: "Proof Generation",
    },
  ],
  testimonials: [
    {
      quote:
        "Zanvexis built a decentralized identity and product passport architecture that seamlessly integrated with our existing industrial hardware. The cryptographic proof layer completely solved our partner verification bottlenecks[cite: 1].",
      author: "Henrik Lindqvist",
      role: "Chief Digital Officer",
      company: "Nordic Industrial Logistics",
      image: "/service/p3.png",
    },
    {
      quote:
        "Their approach of anchoring high-frequency telemetry roots on-chain while keeping raw data off-chain gave us enterprise-grade auditability without prohibitive network fees[cite: 1].",
      author: "Beatriz Mendoza",
      role: "Head of ESG Technology",
      company: "TerraCycle Solutions",
      image: "/service/p4.png",
    },
  ],
  faq: [
    {
      question: "Why should an enterprise use blockchain instead of a centralized database?",
      answer:
        "Centralized databases create single points of failure, single-party control, and audit vulnerabilities in multi-stakeholder environments[cite: 1]. Enterprise blockchain provides shared, cryptographically immutable state that prevents any single participant from altering historical operational logs or forging certifications[cite: 1].",
    },
    {
      question: "How do Decentralized Identifiers (DIDs) and Verifiable Credentials work?",
      answer:
        "DIDs are globally unique identifiers anchored cryptographically without central registries[cite: 1]. Verifiable Credentials are tamper-evident digital attestations issued to a DID[cite: 1]. Holders can present these credentials to third parties who verify digital signatures instantly against the ledger without contacting the original issuer[cite: 1].",
    },
    {
      question: "How do you handle privacy and confidential business data on a shared ledger?",
      answer:
        "We implement zero-knowledge proofs (ZKPs), state hashing, and permissioned sub-channels[cite: 1]. Sensitive commercial terms, personal data, and raw telemetry remain encrypted off-chain, while only cryptographic hashes, zero-knowledge proofs, and public verification keys are recorded on-chain[cite: 1].",
    },
    {
      question: "Can this infrastructure interface directly with legacy ERP and SCADA systems?",
      answer:
        "Yes. We design secure API bridges, message brokers (MQTT/gRPC), and enterprise connector gateways that translate legacy ERP records and industrial sensor streams into ledger-compatible signed transactions in real time[cite: 1].",
    },
  ],
  relatedArticles: [
    {
      title: "Architecting Digital Product Passports for Circular Economy Compliance",
      link: "/blog/digital-product-passports-architecture",
      tag: "BLOCKCHAIN & ESG",
      description:
        "How to design immutable asset lifecycles and verifiable component tracking using token-bound accounts[cite: 1].",
    },
    {
      title: "Verifiable Credentials vs. Centralized IAM in Industrial IoT",
      link: "/blog/verifiable-credentials-industrial-iot",
      tag: "IDENTITY & IOT",
      description:
        "Replacing brittle API keys with decentralized cryptographic machine identities and W3C DIDs[cite: 1].",
    },
    {
      title: "Off-Chain IIoT Telemetry Anchoring with Cryptographic Proofs",
      link: "/blog/iiot-telemetry-blockchain-anchoring",
      tag: "SYSTEM DESIGN",
      description:
        "Achieving line-rate sensor processing while ensuring cryptographic proof immutability on distributed ledgers[cite: 1].",
    },
  ],
  relatedServices: [
    {
      title: "Autonomous Agentic AI",
      slug: "/services/agentic-ai",
      image: "/service/im3.png",
      description:
        "Autonomous AI agents engineered to ingest physical telemetry, execute deterministic toolchains, and enforce zero-trust policies[cite: 1].",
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
  ctaText: "Deploy Enterprise Ledger Infrastructure",
  ctaLink: "/contact",
};

export default function EnterpriseBlockchainPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Enterprise Blockchain Infrastructure & Digital Passports",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Distributed Ledger Technology & Decentralized Identity Engineering",
    description:
      "Enterprise blockchain systems, decentralized identifiers (DIDs), verifiable credentials, digital product passports, and supply chain traceability networks[cite: 1].",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Enterprise Blockchain Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Decentralized Identifiers & Verifiable Credentials (DIDs/VCs)[cite: 1]",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Product Passports & Circular Economy Passports[cite: 1]",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Consortium Ledger Engineering & Telemetry Anchoring[cite: 1]",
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
      <ServicePageTemplate {...enterpriseBlockchainData} />
    </>
  );
}
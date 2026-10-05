import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../services/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Circular Economy, Smart Waste Bins & E-Waste Traceability | Zanvexis",
  description:
    "Enterprise circular economy and reverse logistics platform integrating intelligent waste receptacles, optical computer vision sorting, digital product passports (DPPs), decentralized identity (DIDs), and blockchain chain of custody.",
  keywords: [
    "Circular Economy Infrastructure",
    "Smart Waste Bins IoT",
    "E-Waste Traceability",
    "Digital Product Passports DPP",
    "Reverse Logistics Blockchain",
    "Computer Vision Material Sorting",
    "ESG Environmental Attestation",
    "Zanvexis",
  ],
  openGraph: {
    title: "Circular Economy, Smart Waste Bins & E-Waste Traceability | Zanvexis",
    description:
      "Transform e-waste management and reverse logistics into cryptographically verifiable material recovery and automated ESG compliance.",
    url: "https://zanvexis.com/projects/circular-economy-traceability",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/projects/circular-economy-traceability",
  },
};

const circularEconomyData: ServicePageProps = {
  h1: "Circular Economy & E-Waste Traceability",
  intro:
    "An integrated hardware and software infrastructure engineered to track manufactured products and electronic waste from origin to recovery, repair, and certified recycling[cite: 1]. Combining intelligent sensor-equipped bins, edge computer vision, decentralized digital identities, and distributed ledger chain-of-custody logging, our platform generates tamper-proof evidence for reverse logistics and automated ESG compliance[cite: 1].",
  heroImage: "/service/pe4.png",
  heroMetrics: [
    { value: "100%", label: "Chain of Custody Verifiability" },
    { value: "<200ms", label: "Edge Material Classification" },
    { value: "0", label: "Untracked Material Handoffs" },
  ],
  capabilities: [
    {
      title: "Intelligent Waste Receptacles & Edge Computer Vision",
      items: [
        "Smart collection bins equipped with multi-spectral optical cameras and ultrasonic fill-level sensors[cite: 1]",
        "Real-time edge machine learning models classifying electronic components and material composition[cite: 1]",
        "Continuous monitoring of internal container volume, gross weight, and hazardous battery thermal states[cite: 1]",
        "Encrypted cellular/LoRa telemetry streaming status and collection alerts to municipal logistics servers[cite: 1]",
      ],
    },
    {
      title: "Digital Product Passports & Token-Bound Asset Twins",
      items: [
        "Unique W3C Decentralized Identifiers (DIDs) mapped to individual electronics and physical components[cite: 1]",
        "Comprehensive tracking of manufacturer origin, technical specifications, and hazardous material bills[cite: 1]",
        "Dynamic updates recording inspection records, repair logs, component swaps, and end-of-life status[cite: 1]",
        "Interoperable schemas compliant with European Digital Product Passport (DPP) and global ESG standards[cite: 1]",
      ],
    },
    {
      title: "Cryptographic Chain of Custody & Logistics Handoffs",
      items: [
        "Multi-stakeholder responsibility transfers sealed with verifiable cryptographic signatures[cite: 1]",
        "Timestamped geospatial coordinates and weight telemetry anchored at every physical handoff point[cite: 1]",
        "Elimination of counterfeit reclamation claims and untracked recycling leaks across transport chains[cite: 1]",
        "Deterministic reconstruction of asset custody histories for environmental audits and regulators[cite: 1]",
      ],
    },
    {
      title: "Verifiable ESG & Certified Material Recovery Attestation",
      items: [
        "On-chain minting of certified recycling and material recovery tokens tied to verified telemetric proof[cite: 1]",
        "Automated cross-reconciliation between initial component mass and recovered raw material yields[cite: 1]",
        "Direct export of cryptographically signed compliance datasets for corporate sustainability reporting[cite: 1]",
        "Programmable deposit-refund and incentive distribution via non-custodial escrow smart contracts[cite: 1]",
      ],
    },
    {
      title: "Agentic AI Routing & Circularity Optimization",
      items: [
        "Autonomous agents evaluating discarded components to determine repair vs. material recycling paths[cite: 1]",
        "Dynamic logistics route optimization based on real-time fill levels and hazardous material priorities[cite: 1]",
        "Automated valuation of recoverable critical minerals and secondary market component pricing[cite: 1]",
        "Natural language operational queries on material flows, regional recycling quotas, and lifecycle metrics[cite: 1]",
      ],
    },
  ],
  process: [
    {
      step: 1,
      title: "Smart Receptacle Deployment & Sensor Calibration",
      description:
        "We deploy sensor-enabled smart collection bins equipped with edge computer vision cameras, load cells, and encrypted MQTT communication gateways[cite: 1].",
    },
    {
      step: 2,
      title: "Optical Material Classification & Intake Logging",
      description:
        "When e-waste is deposited, embedded computer vision models identify component types, record weights, capture visual evidence, and generate an intake DID[cite: 1].",
    },
    {
      step: 3,
      title: "Cryptographic Chain-of-Custody Handoffs",
      description:
        "Collection drivers, transport logistics hubs, and regional sorting centers sign custody handoffs cryptographically with timestamped telemetric evidence[cite: 1].",
    },
    {
      step: 4,
      title: "Dismantling, Repair & Recovery Validation",
      description:
        "Certified recycling and repair facilities record component refurbishment, precious metal extraction, and final material destining directly into the asset passport[cite: 1].",
    },
    {
      step: 5,
      title: "Ledger Anchoring & Automated ESG Certification",
      description:
        "Lifecycle milestones are anchored to a distributed ledger, generating audit-ready environmental compliance proofs and triggering programmatic producer incentives[cite: 1].",
    },
  ],
  applications: [
    {
      title: "Enterprise E-Waste & IT Asset Disposition (ITAD)",
      description:
        "Securing the retirement of enterprise hardware, servers, and consumer electronics with auditable proof of physical destruction and certified recycling[cite: 1].",
    },
    {
      title: "Manufacturer Extended Producer Responsibility (EPR)",
      description:
        "Automating reverse logistics and regulatory compliance tracking for consumer electronics brands subject to mandatory take-back legislation[cite: 1].",
    },
    {
      title: "Municipal Smart Waste & Resource Recovery",
      description:
        "Optimizing municipal collection logistics, preventing hazardous lithium battery fires, and tracking municipal recycling efficiency in real time[cite: 1].",
    },
    {
      title: "Critical Mineral & Battery Lifecycle Passports",
      description:
        "Tracking electric vehicle and industrial battery packs from initial manufacturing through second-life energy storage and certified raw element recovery[cite: 1].",
    },
    {
      title: "Deposit-Refund & Circular Incentive Networks",
      description:
        "Rewarding commercial and consumer participants with instant tokenized payouts or vouchers upon cryptographically verified return of high-value components[cite: 1].",
    },
  ],
  techStack: [
    { category: "Hardware & Vision", technologies: ["OpenCV", "YOLOv8 Edge", "Ultrasonic Fill Sensors", "Load Cells"] },
    { category: "Edge & Gateways", technologies: ["Rust Embedded", "MQTT", "ESP32", "NVIDIA Jetson"] },
    { category: "Ledger & Identity", technologies: ["W3C DIDs", "Verifiable Credentials", "Solana Anchor", "Polygon"] },
    { category: "Data & Storage", technologies: ["PostgreSQL", "TimescaleDB", "IPFS", "Redis"] },
  ],
  caseStudies: [
    {
      title: "Smart E-Waste Collection & Digital Passport Network",
      description:
        "Deployed 60 intelligent collection receptacles integrated with optical sorting across regional transit hubs. Processed over 80,000 verified electronic assets, generating immutable digital product passports and cutting unrecovered reverse logistics losses by 44%[cite: 1].",
      link: "/case-studies/digital-product-passport-ewaste",
      metric1Value: "80,000+",
      metric1Label: "Assets Processed",
      metric2Value: "44%",
      metric2Label: "Logistics Loss Reduction",
    },
    {
      title: "Automated EPR Compliance & Chain-of-Custody Tracking",
      description:
        "Architected an end-to-end material recovery traceability system for an industrial electronics manufacturer. Provided mathematically verifiable documentation of secondary material recovery for ESG regulatory reporting across three jurisdictions[cite: 1].",
      link: "/case-studies/industrial-epr-traceability",
      metric1Value: "100%",
      metric1Label: "Regulatory Compliance",
      metric2Value: "0",
      metric2Label: "Disputed Handoffs",
    },
  ],
  faq: [
    {
      question: "How do intelligent waste bins classify electronics at the moment of intake?",
      answer:
        "The smart bin is equipped with edge cameras running lightweight neural network models (such as optimized YOLO variants) that identify the device category (e.g., smartphone, PCB, battery, power supply), while integrated load cells measure gross weight to verify the item before sealing the intake chamber[cite: 1].",
    },
    {
      question: "What information is stored in a Digital Product Passport (DPP)?",
      answer:
        "A DPP contains immutable records of the original manufacturer, material composition, serial numbers, user ownership handoffs, repair records, parts replacements, and certified recycling destining, structured in W3C-compliant Verifiable Credential formats[cite: 1].",
    },
    {
      question: "How is chain of custody verified during transportation and logistics?",
      answer:
        "Every transfer of physical material between logistics handlers, regional hubs, and recycling plants requires mutual cryptographic authorization using mobile digital wallets or hardware scanners, capturing GPS coordinates, timestamps, and weight differentials[cite: 1].",
    },
    {
      question: "How does blockchain prevent fraudulent greenwashing claims?",
      answer:
        "By binding recycling certificates to cryptographically signed sensor inputs, physical weight logs, and optical sorting verification from certified edge hardware, the platform prevents double-counting and ensures that environmental claims are backed by physical evidence[cite: 1].",
    },
  ],
  relatedArticles: [
    {
      title: "Architecting Digital Product Passports for European Union DPP Compliance",
      link: "/blog/digital-product-passports-dpp-compliance",
      tag: "CIRCULAR ECONOMY",
      description:
        "A technical breakdown of token-bound accounts, W3C DIDs, and decentralized lifecycle tracking for electronics[cite: 1].",
    },
    {
      title: "Deploying Edge Computer Vision on Embedded Smart Waste Gateways",
      link: "/blog/edge-computer-vision-smart-waste",
      tag: "EDGE AI & IOT",
      description:
        "How to optimize real-time neural network inference on low-power microprocessors for material classification[cite: 1].",
    },
    {
      title: "Cryptographic Chain of Custody in Reverse Logistics Networks",
      link: "/blog/cryptographic-chain-of-custody-logistics",
      tag: "BLOCKCHAIN & SUPPLY CHAIN",
      description:
        "Eliminating counterparty disputes and material leakage using multi-signature handoffs and immutable ledgers[cite: 1].",
    },
  ],
  relatedServices: [
    {
      title: "Enterprise Blockchain",
      slug: "/services/enterprise-blockchain",
      image: "/service/im22.png",
      description:
        "Decentralized ledger architectures, verifiable digital credentials, and immutable audit trails for multi-stakeholder operations[cite: 1].",
    },
    {
      title: "Cryptographic Telemetry Validation Engine",
      slug: "/projects/telemetry-validation-layer",
      image: "/service/pe2.png",
      description:
        "Zero-trust physical data verification engine enforcing hardware signatures and physical coherence checks[cite: 1].",
    },
    {
      title: "Autonomous Agentic AI",
      slug: "/services/agentic-ai",
      image: "/service/im3.png",
      description:
        "Autonomous AI agents engineered to ingest physical telemetry, execute deterministic toolchains, and enforce zero-trust policies[cite: 1].",
    },
  ],
  ctaText: "Deploy Circular Traceability Platform",
  ctaLink: "/contact",
};

export default function CircularEconomyProjectPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Circular Economy, Smart Waste Bins & E-Waste Traceability Platform",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Circular Economy & Reverse Logistics Engineering",
    description:
      "Enterprise e-waste tracking platform integrating intelligent collection bins, edge computer vision, digital product passports, and blockchain chain of custody[cite: 1].",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Circular Economy Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Smart Waste Bins & Edge Computer Vision Sorting[cite: 1]",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Product Passports & Decentralized Identifiers (DIDs)[cite: 1]",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cryptographic Chain of Custody & Reverse Logistics Attestation[cite: 1]",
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
      <ServicePageTemplate {...circularEconomyData} />
    </>
  );
}
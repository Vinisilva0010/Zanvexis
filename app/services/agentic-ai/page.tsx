import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Autonomous Agentic AI & Enterprise Workflows | Zanvexis",
  description:
    "Production-grade autonomous AI agents engineered to ingest physical telemetry, query enterprise systems, execute authorized deterministic tools, and enforce strict zero-trust governance.",
  keywords: [
    "Agentic AI",
    "Autonomous AI Agents",
    "Enterprise AI Workflows",
    "IIoT Telemetry AI",
    "Human-in-the-Loop Governance",
    "Deterministic AI Execution",
    "Zanvexis",
  ],
  openGraph: {
    title: "Autonomous Agentic AI & Enterprise Workflows | Zanvexis",
    description:
      "Deploy secure, sandboxed multi-agent architectures that connect physical IoT/IIoT telemetry to corporate systems and automated execution pipelines.",
    url: "https://zanvexis.com/services/agentic-ai",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/services/agentic-ai",
  },
};

const agenticAiData: ServicePageProps = {
  h1: "Autonomous Agentic AI",
  intro:
    "We architect production-grade autonomous agent systems capable of interpreting heterogeneous data streams, querying enterprise databases, invoking authorized toolchains, and executing mission-critical workflows under strict cryptographic governance.",
  heroImage: "/service/im3.png",
  heroMetrics: [
    { value: "99.98%", label: "Execution Determinism" },
    { value: "<120ms", label: "Inference-to-Action Latency" },
    { value: "100%", label: "Audited Tool Invocations" },
  ],
  capabilities: [
    {
      title: "Heterogeneous Data Ingestion",
      items: [
        "Real-time processing of IIoT/IoT streams (MQTT, BACnet/IP, Modbus)",
        "Automated parsing of unstructured enterprise documents and schematics",
        "Deterministic event-driven triggering from database transaction logs",
        "Continuous context ingestion with hybrid vector and graph indexing",
      ],
      image: "/service/im3.png",
    },
    {
      title: "Sandboxed Tool Calling",
      items: [
        "Hardened runtime execution environments for third-party API invocation",
        "Strict input/output sanitization preventing prompt injection attacks",
        "Fine-grained parameter validation against predefined OpenAPI schemas",
        "Fail-safe execution timeouts and automated rollback mechanics",
      ],
      image: "/service/im3.png",
    },
    {
      title: "Contextual Memory & RAG",
      items: [
        "Dual short-term and long-term memory retrieval architectures",
        "Hierarchical knowledge indexing via high-density vector databases",
        "Deterministic entity extraction and semantic query routing",
        "Real-time dynamic context compression to prevent token degradation",
      ],
      image: "/service/im3.png",
    },
    {
      title: "Human-in-the-Loop Governance",
      items: [
        "Cryptographic multi-signature approvals for high-stakes actions",
        "Threshold-based policy gating for critical write and mutation ops",
        "Granular Role-Based Access Control (RBAC) across data stores and tools",
        "Live intervention consoles with comprehensive state inspection",
      ],
      image: "/service/im3.png",
    },
    {
      title: "Immutable Action Logging",
      items: [
        "Append-only cryptographically verifiable decision audit trails",
        "Complete provenance tracing from ingested prompt to final execution",
        "Deterministic replay capability for forensic root-cause analysis",
        "Direct anchoring of execution receipts to distributed ledgers",
      ],
      image: "/service/im3.png",
    },
  ],
  process: [
    {
      step: 1,
      title: "Telemetry & Schema Architecture",
      description:
        "We map your enterprise APIs, sensor telemetry, and legacy systems into strictly typed interface definitions, establishing clear operational boundaries and authentication requirements.",
      image: "/service/im3.png",
    },
    {
      step: 2,
      title: "Toolchain Sandboxing & Policy Setup",
      description:
        "All tools, API clients, and database connectors are deployed inside isolated execution environments with strict resource constraints, input sanitization, and deterministic limits.",
      image: "/service/im3.png",
    },
    {
      step: 3,
      title: "Agent Reasoning & Orchestration",
      description:
        "We configure specialized multi-agent topologies (planner, auditor, executor) with robust context memory, semantic routers, and automated recovery loops.",
      image: "/service/im3.png",
    },
    {
      step: 4,
      title: "Governance & Human Verification",
      description:
        "Critical actions, financial movements, and physical actuator commands are bound to human-in-the-loop policies, multi-signature thresholds, and compliance checks.",
      image: "/service/im3.png",
    },
    {
      step: 5,
      title: "Continuous Telemetry & Alignment",
      description:
        "Agents are deployed with full observability pipelines, capturing invocation latency, tool error rates, and semantic drift for uninterrupted operation.",
      image: "/service/im3.png",
    },
  ],
  applications: [
    {
      title: "Energy & Water Efficiency",
      description:
        "Autonomous analysis of continuous utility telemetry to identify consumption spikes, detect micro-leaks, and automate load-shedding policies.",
      image: "/service/im3.png",
    },
    {
      title: "Predictive Maintenance",
      description:
        "Continuous physical machine telemetric monitoring (vibration, power factor, thermal signatures) to trigger proactive service tickets and order parts.",
      image: "/service/im3.png",
    },
    {
      title: "Automated Compliance & Audit",
      description:
        "Real-time cross-referencing of operational logs against regulatory frameworks (ESG, ISO) with zero-human intervention report generation.",
      image: "/service/im3.png",
    },
    {
      title: "Circular Economy Logistics",
      description:
        "Autonomous sorting, classification, and chain-of-custody handoffs for e-waste and reusable industrial components across fragmented partners.",
      image: "/service/im3.png",
    },
    {
      title: "IT/OT Threat Containment",
      description:
        "Instant correlation of network anomaly events with physical access controllers to isolate compromised industrial gateways and edge nodes.",
      image: "/service/im3.png",
    },
  ],
  techStack: [
    { category: "Runtimes", technologies: ["Python", "Rust", "Node.js"] },
    { category: "Orchestration", technologies: ["LangGraph", "LlamaIndex", "Temporal"] },
    { category: "Data & Vectors", technologies: ["PostgreSQL", "pgvector", "Qdrant", "Redis"] },
    { category: "IoT / Edge", technologies: ["MQTT", "BACnet/IP", "Modbus", "gVisor"] },
  ],
  caseStudies: [
    {
      title: "Industrial Utility Telemetry & Leak Mitigation",
      description:
        "Deployed an autonomous multi-agent monitoring layer across 1,200+ connected smart water meters and electrical sub-meters. The system automatically isolated continuous consumption anomalies, scheduled valve maintenance, and calculated accurate allocation splits.",
      link: "/case-studies/industrial-telemetry-agents",
      image: "/service/im3.png",
      metric1Value: "34.8%",
      metric1Label: "Water Waste Reduced",
      metric2Value: "<4 min",
      metric2Label: "Mean Detection Time",
    },
    {
      title: "Automated IT/OT Edge Fleet Diagnostic Engine",
      description:
        "Architected an agentic diagnostic infrastructure for a distributed network of industrial edge gateways. Agents validate digital signatures on incoming telemetry, quarantine malfunctioning nodes, and execute automated rollback procedures.",
      link: "/case-studies/edge-fleet-diagnostics",
      image: "/service/im3.png",
      metric1Value: "99.99%",
      metric1Label: "Verified Telemetry",
      metric2Value: "12,000+",
      metric2Label: "Autonomous Events/Day",
    },
  ],
  testimonials: [
    {
      quote:
        "Zanvexis moved us from simple static dashboards to true autonomous operational intelligence. The agents execute toolchains within strict policy boundaries, eliminating manual telemetry audits.",
      author: "Marcus Vance",
      role: "VP of Engineering",
      company: "Apex Infrastructure Group",
      image: "/services/testimonial-marcus.png",
    },
    {
      quote:
        "The sandboxed architecture and human-in-the-loop controls gave our compliance team complete confidence to deploy autonomous agents directly onto our utility distribution systems.",
      author: "Elena Rostova",
      role: "Lead Systems Architect",
      company: "OmniGrid Systems",
      image: "/services/testimonial-elena.png",
    },
  ],
  faq: [
    {
      question: "How do Agentic AI systems differ from standard LLM chatbots?",
      answer:
        "Standard chatbots simply generate conversational text responses. Agentic AI systems are autonomous engines equipped with planning loops, short/long-term memory, and deterministic toolsets that allow them to query real databases, execute authenticated API calls, process physical telemetry, and perform state-changing actions.",
    },
    {
      question: "How does Zanvexis prevent prompt injection and unauthorized execution?",
      answer:
        "We implement defense-in-depth: all agent interactions are strictly sandboxed, LLM outputs undergo deterministic parameter validation against typed schemas before hitting APIs, and sensitive actions require cryptographic token verification or human multi-signature approval.",
    },
    {
      question: "Can these agents connect directly to legacy industrial protocols?",
      answer:
        "Yes. We build protocol translation bridges that allow agents to ingest data from and issue commands to industrial standard protocols including Modbus, BACnet/IP, and MQTT, transforming raw physical telemetry into structured semantic context.",
    },
    {
      question: "How is Human-in-the-Loop (HITL) supervision enforced?",
      answer:
        "We configure policy threshold engines. Low-risk queries and read-only diagnostics execute autonomously, while state-mutating actions (e.g., closing main valves, issuing funds, altering machine operating limits) enter an approval queue requiring cryptographic authorization from a designated human operator.",
    },
  ],
  relatedArticles: [
    {
      title: "Hardening Execution Sandboxes for Multi-Agent Architectures",
      link: "/blog/hardening-agent-sandboxes",
      tag: "SECURITY",
      description:
        "A deep dive into isolating LLM tool invocation layers using gVisor and kernel-level boundary checks.",
    },
    {
      title: "Bridging Industrial IIoT Telemetry and Semantic Vector Spaces",
      link: "/blog/iiot-telemetry-semantic-vectors",
      tag: "IIOT & AI",
      description:
        "How to convert high-frequency electrical and water sensor telemetry into actionable context for autonomous agents.",
    },
    {
      title: "Zero-Trust RBAC for Enterprise Agent Toolchains",
      link: "/blog/zero-trust-agent-rbac",
      tag: "ARCHITECTURE",
      description:
        "Designing immutable audit trails and tokenized access limits for autonomous agent networks.",
    },
  ],
  relatedServices: [
    {
      title: "Backend & Infrastructure Security",
      slug: "/services/backend-security",
      image: "/services/backend-security-thumb.png",
      description:
        "Hardened cloud architectures, zero-trust API gateways, and cryptographic validation layers for mission-critical platforms.",
    },
    {
      title: "Enterprise Blockchain",
      slug: "/services/enterprise-blockchain",
      image: "/services/enterprise-blockchain-thumb.png",
      description:
        "Decentralized ledger architectures, verifiable digital credentials, and immutable audit trails for multi-stakeholder operations.",
    },
    {
      title: "High-Frequency Trading Bots",
      slug: "/services/trading-bots",
      image: "/services/trading-bots-thumb.png",
      description:
        "Sub-millisecond automated execution algorithms, MEV capture engines, and deterministic liquidity bots for DeFi and CeFi markets.",
    },
  ],
  ctaText: "Deploy Autonomous Agents",
  ctaLink: "/contact",
};

export default function AgenticAiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Autonomous Agentic AI Development",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Artificial Intelligence & Autonomous Systems Engineering",
    description:
      "Enterprise autonomous AI agent development with secure sandboxing, physical telemetry integration, and human-in-the-loop governance.",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Agentic AI Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Telemetry Ingestion & Anomaly Detection",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Sandboxed Autonomous Tool Execution",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Zero-Trust Agent Governance",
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
      <ServicePageTemplate {...agenticAiData} />
    </>
  );
}
import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../services/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Industrial Energy Telemetry & Edge Acquisition Platform | Zanvexis",
  description:
    "Production-validated industrial energy acquisition platform integrating BACnet/IP, Modbus, MQTT edge gateways, real-time power factor analytics, and agentic AI anomaly diagnostics.",
  keywords: [
    "Industrial Energy Monitoring",
    "BACnet IP Telemetry",
    "Modbus Energy Acquisition",
    "MQTT Edge Gateway",
    "Power Factor Optimization",
    "IIoT Energy Analytics",
    "Agentic AI Diagnostics",
    "Zanvexis",
  ],
  openGraph: {
    title: "Industrial Energy Telemetry & Edge Acquisition Platform | Zanvexis",
    description:
      "Transform high-frequency industrial electrical telemetry into real-time operational efficiency and predictive machine health.",
    url: "https://zanvexis.com/projects/industrial-energy-monitoring",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/projects/industrial-energy-monitoring",
  },
};

const industrialEnergyData: ServicePageProps = {
  h1: "Industrial Energy Telemetry Platform",
  intro:
    "An end-to-end industrial data acquisition platform engineered to ingest high-frequency electrical telemetry across BACnet/IP and Modbus protocols[cite: 1]. Built with ruggedized edge gateways, secure MQTT broker pipelines, time-series storage, and autonomous agentic AI models to analyze power quality, detect anomalies, and eliminate industrial energy waste[cite: 1].",
  heroImage: "/service/pe1.png",
  heroMetrics: [
    { value: "40+", label: "Electrical Metrics Monitored" },
    { value: "<50ms", label: "Edge Ingestion Latency" },
    { value: "100%", label: "BACnet & Modbus Compliance" },
  ],
  capabilities: [
    {
      title: "Multi-Protocol Industrial Telemetry Ingestion",
      items: [
        "Native driver support for BACnet/IP, Modbus RTU/TCP, and OPC UA protocols[cite: 1]",
        "Continuous acquisition of active/reactive power, power factor, voltage, and phase balance[cite: 1]",
        "Sub-second sampling of line frequency, current harmonics, and machine operational states[cite: 1]",
        "Deterministic data formatting and local ring-buffer queuing during network disconnects[cite: 1]",
      ],
    },
    {
      title: "Hardened Edge Gateway & MQTT Broker Architecture",
      items: [
        "Lightweight embedded runtime developed in Rust for high-reliability edge nodes[cite: 1]",
        "End-to-end mTLS encrypted MQTT messaging pipelines streaming to backend clusters[cite: 1]",
        "Local rule execution engines triggering immediate on-site safety cutoffs and alarms[cite: 1]",
        "Zero-touch automated provisioning and secure Over-the-Air (OTA) firmware updates[cite: 1]",
      ],
    },
    {
      title: "Agentic AI Diagnostics & Consumption Optimization",
      items: [
        "Autonomous agents correlating continuous power draw with production output schedules[cite: 1]",
        "Automated root-cause identification for power factor degradation and harmonic pollution[cite: 1]",
        "Predictive load-shedding recommendations to prevent peak-demand utility tariff penalties[cite: 1]",
        "Natural language operational queries and automated technical ESG audit reporting[cite: 1]",
      ],
    },
    {
      title: "IT/OT Convergence & Telemetry Validation",
      items: [
        "Strict network isolation separating industrial plant subnets from corporate cloud layers[cite: 1]",
        "Cryptographic timestamp and sequence validation eliminating forged or replayed packets[cite: 1]",
        "Cross-verification of electrical energy consumption against instantaneous active power[cite: 1]",
        "Automated data quarantine protocols for out-of-spec or physically incoherent sensor feeds[cite: 1]",
      ],
    },
    {
      title: "Real-Time Telemetry Dashboards & ERP Integration",
      items: [
        "High-density time-series data visualization optimized for plant operators and engineers[cite: 1]",
        "Granular cost sub-metering per production line, machine cell, or tenant facility[cite: 1]",
        "Direct bi-directional API connectors for SAP, Oracle, and enterprise maintenance software[cite: 1]",
        "Configurable multi-channel alert dispatching via Webhooks, SMS, and industrial relays[cite: 1]",
      ],
    },
  ],
  process: [
    {
      step: 1,
      title: "Industrial Field Mapping & Protocol Integration",
      description:
        "We inspect existing electrical panels, power meters, and PLCs, configuring register maps and communication parameters across BACnet/IP and Modbus networks[cite: 1].",
    },
    {
      step: 2,
      title: "Edge Gateway Deployment & Local Hardening",
      description:
        "We deploy ruggedized edge gateways equipped with our lightweight data acquisition runtime, local buffer queues, and cryptographic authentication[cite: 1].",
    },
    {
      step: 3,
      title: "Secure MQTT Broker & Pipeline Ingestion",
      description:
        "Telemetry is streamed over mTLS-encrypted MQTT channels to our time-series ingestion cluster, guaranteeing zero data loss during high-frequency throughput[cite: 1].",
    },
    {
      step: 4,
      title: "Agentic AI Diagnostics & Rule Calibration",
      description:
        "We calibrate autonomous AI agents and diagnostic threshold models to establish baseline machine profiles, power factor envelopes, and alert triggers[cite: 1].",
    },
    {
      step: 5,
      title: "Dashboard Activation & Enterprise Integration",
      description:
        "Real-time operational dashboards are deployed, sub-metering cost allocations are verified, and automated ERP export pipelines are activated[cite: 1].",
    },
  ],
  applications: [
    {
      title: "Heavy Manufacturing & Assembly Plants",
      description:
        "Monitoring CNC cells, industrial ovens, and pneumatic compressors to eliminate idle power draw and detect mechanical motor stress before failure[cite: 1].",
    },
    {
      title: "Commercial Real Estate & Industrial Parks",
      description:
        "Sub-metering multi-tenant facilities with verifiable electrical sub-metering, peak-load shaving, and automated tenant billing breakdowns[cite: 1].",
    },
    {
      title: "Mission-Critical Data Centers",
      description:
        "Continuous power usage effectiveness (PUE) tracking, phase load balancing, and harmonic distortion detection across uninterruptible power supplies.",
    },
    {
      title: "Water Treatment & Pumping Infrastructure",
      description:
        "Optimizing high-voltage variable frequency drives (VFDs) and pump operations according to dynamic off-peak utility tariffs[cite: 1].",
    },
    {
      title: "Renewable Energy & Microgrid Sites",
      description:
        "Synchronizing solar inverters, battery storage banks, and grid tie points with millisecond telemetry aggregation and export control.",
    },
  ],
  techStack: [
    { category: "Industrial Protocols", technologies: ["BACnet/IP", "Modbus TCP/RTU", "MQTT", "OPC UA"] },
    { category: "Edge & Embedded", technologies: ["Rust", "Linux Embedded", "gRPC", "Docker Edge"] },
    { category: "Data & Storage", technologies: ["TimescaleDB", "PostgreSQL", "Redis", "Kafka"] },
    { category: "Backend & UI", technologies: ["Python", "Node.js", "Next.js", "Grafana Engine"] },
  ],
  caseStudies: [
    {
      title: "Industrial Plant Energy Telemetry & Power Factor Correction",
      description:
        "Deployed an end-to-end BACnet/IP and Modbus acquisition platform across 140 industrial machine cells. The agentic AI diagnostic layer identified harmonic feedback from unshielded drives, optimizing capacitor bank switching and reducing peak demand penalties by 28.4%[cite: 1].",
      link: "/case-studies/industrial-energy-telemetry",
      metric1Value: "28.4%",
      metric1Label: "Peak Penalty Reduction",
      metric2Value: "140",
      metric2Label: "Machines Monitored",
    },
    {
      title: "Multi-Tenant Industrial Park Sub-Metering Network",
      description:
        "Implemented an edge gateway network processing 250,000 daily electrical telemetry points via MQTT. Replaced static manual utility splits with automated, verified cost allocation, eliminating tenant billing disputes entirely[cite: 1].",
      link: "/case-studies/industrial-park-submetering",
      metric1Value: "100%",
      metric1Label: "Automated Allocation",
      metric2Value: "0",
      metric2Label: "Billing Disputes",
    },
  ],
  faq: [
    {
      question: "How does the platform interface with legacy BACnet and Modbus equipment?",
      answer:
        "We deploy ruggedized edge gateways equipped with native RS-485 serial and Ethernet interfaces. Our embedded ingestion runtime directly polls Modbus registers and BACnet/IP objects, serializing raw data points into structured JSON/Protobuf formats before local caching and transmission[cite: 1].",
    },
    {
      question: "What happens if local network connectivity drops?",
      answer:
        "The edge gateways utilize persistent local ring-buffer databases that automatically store time-stamped telemetry during network outages. Once the connection is re-established, the gateway backfills the central backend without data loss[cite: 1].",
    },
    {
      question: "How does Agentic AI assist in industrial energy management?",
      answer:
        "Unlike static threshold dashboards, our autonomous agentic AI models cross-reference continuous power metrics (active, reactive, harmonic distortion) against operational shifts to diagnose specific failure vectors (such as worn bearings, low power factors, or uncalibrated capacitor banks)[cite: 1].",
    },
    {
      question: "Can this system integrate directly into our existing SCADA or ERP platforms?",
      answer:
        "Yes. The platform provides bi-directional REST APIs, gRPC streaming, and database connectors compatible with major enterprise systems, including SAP, Oracle, and established industrial historian systems[cite: 1].",
    },
  ],
  relatedArticles: [
    {
      title: "Bridging BACnet/IP and Modbus Telemetry into Modern Time-Series Databases",
      link: "/blog/bacnet-modbus-timeseries-integration",
      tag: "IIOT ARCHITECTURE",
      description:
        "A practical guide to architecting sub-second industrial telemetry ingestion pipelines using MQTT and Rust[cite: 1].",
    },
    {
      title: "Automated Power Factor Optimization Using Autonomous AI Agents",
      link: "/blog/power-factor-ai-diagnostics",
      tag: "ENERGY EFFICIENCY",
      description:
        "How machine learning and agentic systems detect harmonic anomalies and prevent peak-demand penalties[cite: 1].",
    },
    {
      title: "Hardening IT/OT Perimeters for Industrial IoT Deployments",
      link: "/blog/hardening-it-ot-perimeters",
      tag: "CYBERSECURITY",
      description:
        "Zero-trust security, mTLS communication, and edge gateway isolation in mission-critical manufacturing facilities[cite: 1].",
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
        "Zero-trust API gateways, memory-safe Rust microservices, and cryptographically signed deployment pipelines.",
    },
    {
      title: "Enterprise Blockchain",
      slug: "/services/enterprise-blockchain",
      image: "/service/im22.png",
      description:
        "Decentralized ledger architectures, verifiable digital credentials, and immutable audit trails for multi-stakeholder operations[cite: 1].",
    },
  ],
  ctaText: "Deploy Industrial Telemetry Platform",
  ctaLink: "/contact",
};

export default function IndustrialEnergyProjectPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Industrial Energy Telemetry & Edge Acquisition Platform",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Industrial Internet of Things (IIoT) & Energy Engineering",
    description:
      "Production-validated industrial energy acquisition platform integrating BACnet/IP, Modbus, MQTT edge gateways, real-time power factor analytics, and agentic AI anomaly diagnostics[cite: 1].",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Industrial Energy Telemetry Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Multi-Protocol Industrial Acquisition (BACnet/Modbus)[cite: 1]",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Edge Gateway & Encrypted MQTT Ingestion[cite: 1]",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Agentic AI Electrical Diagnostic Engine[cite: 1]",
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
      <ServicePageTemplate {...industrialEnergyData} />
    </>
  );
}
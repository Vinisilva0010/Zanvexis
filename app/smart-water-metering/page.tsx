import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../services/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Smart Water Metering & Automated Allocation Platform | Zanvexis",
  description:
    "End-to-end commercial and industrial smart water metering infrastructure integrating digital flow sensors, pulse meters, MQTT edge gateways, automated individualized cost allocation, leak detection, and AI conservation analytics.",
  keywords: [
    "Smart Water Metering",
    "Water Sub-Metering Platform",
    "Individualized Water Allocation",
    "IoT Leak Detection",
    "Pulse Meter Ingestion",
    "Ultrasonic Flow Sensors",
    "Water Management AI",
    "Zanvexis",
  ],
  openGraph: {
    title: "Smart Water Metering & Automated Allocation Platform | Zanvexis",
    description:
      "Transform water utility management with sub-meter remote telemetry, transparent multi-tenant cost splitting, and automated micro-leak detection.",
    url: "https://zanvexis.com/projects/smart-water-management",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/projects/smart-water-management",
  },
};

const smartWaterData: ServicePageProps = {
  h1: "Smart Water Metering & Allocation Platform",
  intro:
    "An enterprise IoT and telemetric platform transforming water measurement into verified operational control and cost reduction[cite: 1]. Connecting digital pulse and ultrasonic meters via ruggedized gateways, our system automates individualized consumption allocation, detects micro-leaks in real time, and provides agentic AI diagnostics for commercial facilities, residential complexes, and industrial plants[cite: 1].",
  heroImage: "/service/pe3.png",
  heroMetrics: [
    { value: "35%+", label: "Water Waste Reduced" },
    { value: "<2min", label: "Continuous Leak Detection" },
    { value: "100%", label: "Verified Sub-Meter Allocation" },
  ],
  capabilities: [
    {
      title: "Remote Automated Reading & Pulse Ingestion",
      items: [
        "Direct telemetry acquisition from pulse-output meters, ultrasonic sensors, and digital flow meters[cite: 1]",
        "Wireless edge gateway integration streaming readings securely over MQTT and cellular/LoRa channels[cite: 1]",
        "Continuous monitoring of battery levels, signal strength, and physical sensor communication integrity[cite: 1]",
        "Sub-metering support tailored for apartments, corporate suites, industrial sectors, and common areas[cite: 1]",
      ],
    },
    {
      title: "Transparent & Verified Cost Allocation Engine",
      items: [
        "Automated mathematical splitting separating private consumption from common area usage[cite: 1]",
        "Real-time calculation of technical distribution losses and delta against main utility meters[cite: 1]",
        "Custom billing rule engines supporting tiered tariffs, sewage multipliers, and administrative surcharges[cite: 1]",
        "Verifiable digital statements for property managers and transparent mobile views for tenants[cite: 1]",
      ],
    },
    {
      title: "Continuous Leak & Anomaly Detection",
      items: [
        "Algorithmic detection of unbroken continuous flow patterns indicating toilet leaks or open valves[cite: 1]",
        "Automated alerts for unexpected off-hours consumption, sudden spikes, and threshold breaches[cite: 1]",
        "Instant identification of flow meter freezing, reverse flow, and physical pipe ruptures[cite: 1]",
        "Proactive multi-channel push alerts (SMS, Webhooks, Email) preventing structural water damage[cite: 1]",
      ],
    },
    {
      title: "Agentic AI Conservation & Diagnostic Engine",
      items: [
        "Autonomous models cross-referencing historic consumption to identify efficiency optimization targets[cite: 1]",
        "Natural language query interface answering specific unit variations and cost projection questions[cite: 1]",
        "Automated verification of savings following corrective maintenance and valve replacements[cite: 1]",
        "Generation of auditable water conservation reports for ESG certifications and green building standards[cite: 1]",
      ],
    },
    {
      title: "ERP, Billing & Property Management Integration",
      items: [
        "Direct bi-directional API bridges for condominium management software and corporate ERPs[cite: 1]",
        "Automated monthly consumption export generating itemized invoices and billing files[cite: 1]",
        "Role-Based Access Control (RBAC) separating administrative, maintenance, and consumer permissions[cite: 1]",
        "Historical audit trails anchored to append-only storage to prevent tenant billing disputes[cite: 1]",
      ],
    },
  ],
  process: [
    {
      step: 1,
      title: "Field Assessment & Meter Architecture",
      description:
        "We inspect the plumbing topology, selecting optimal digital flow sensors, pulse-output meters, and gateway placement across main feeds and sub-units[cite: 1].",
    },
    {
      step: 2,
      title: "Edge Gateway & Communication Deployment",
      description:
        "We install microcontrollers and edge gateways configured with encrypted MQTT communication pipelines to capture high-frequency meter pulses[cite: 1].",
    },
    {
      step: 3,
      title: "Rateio & Allocation Rules Calibration",
      description:
        "We calibrate the mathematical allocation engine to handle common area splits, technical line loss adjustments, and specific condominium billing formulas[cite: 1].",
    },
    {
      step: 4,
      title: "Anomaly Thresholds & Leak Model Activation",
      description:
        "We activate continuous flow baselines, minimum night-flow monitoring, and automated alarm triggers for immediate leak detection[cite: 1].",
    },
    {
      step: 5,
      title: "Dashboard Launch & Billing Integration",
      description:
        "Consumer web/mobile portals and administrative dashboards are deployed, connecting automated monthly consumption feeds directly to billing systems[cite: 1].",
    },
  ],
  applications: [
    {
      title: "Residential & Commercial Condominiums",
      description:
        "Replacing unfair flat-rate division with exact individualized sub-meter billing, eliminating billing disputes and incentivizing water conservation[cite: 1].",
    },
    {
      title: "Hotels, Resorts & Hospitality Campuses",
      description:
        "Granular tracking of guest towers, kitchens, laundries, and irrigation systems to pinpoint hidden leaks and reduce operational utility overhead[cite: 1].",
    },
    {
      title: "Industrial Manufacturing & Cooling Towers",
      description:
        "Continuous monitoring of process water consumption, closed-loop recycling balances, and automated makeup water metering[cite: 1].",
    },
    {
      title: "Hospitals & Healthcare Facilities",
      description:
        "Ensuring critical uninterrupted water supply monitoring across surgical wings, sterilization units, and central thermal boiler systems[cite: 1].",
    },
    {
      title: "Shopping Centers & Logistics Parks",
      description:
        "Automated utility billing reconciliation for hundreds of commercial retail tenants, restaurants, and shared cooling infrastructure[cite: 1].",
    },
  ],
  techStack: [
    { category: "Hardware & Metering", technologies: ["Pulse Output Meters", "Ultrasonic Flow Meters", "LoRaWAN", "RS-485 Modbus"] },
    { category: "Edge & Protocols", technologies: ["Rust Embedded", "MQTT", "mTLS", "ESP32 / ARM Gateways"] },
    { category: "Data & Storage", technologies: ["TimescaleDB", "PostgreSQL", "Redis", "Kafka"] },
    { category: "Backend & UI", technologies: ["Python", "Node.js", "Next.js", "WebSockets"] },
  ],
  caseStudies: [
    {
      title: "Commercial Complex Individualized Allocation & Leak Mitigation",
      description:
        "Deployed 480 smart sub-meters across a commercial high-rise. In the first 60 days, the continuous flow anomaly engine identified 14 silent toilet flapper leaks and a cracked basement branch line, reducing total monthly water expenditure by 36.2%[cite: 1].",
      link: "/case-studies/commercial-water-allocation",
      metric1Value: "36.2%",
      metric1Label: "Water Bill Reduction",
      metric2Value: "480",
      metric2Label: "Smart Meters Deployed",
    },
    {
      title: "Industrial Manufacturing Process Water Audit",
      description:
        "Integrated ultrasonic flow sensors across cooling towers, industrial washing lines, and boiler feeds. Reconciled main intake discrepancies against process output, isolating 18,000 liters/day of unmetered recirculating line losses[cite: 1].",
      link: "/case-studies/industrial-water-audit",
      metric1Value: "18k L/day",
      metric1Label: "Line Losses Isolated",
      metric2Value: "100%",
      metric2Label: "Billing Transparency",
    },
  ],
  faq: [
    {
      question: "How does the platform ingest data from different types of water meters?",
      answer:
        "Our hardware and edge gateway layer supports pulse-output meters (reed switch / inductive), ultrasonic digital meters, and RS-485 Modbus industrial meters[cite: 1]. The gateway standardizes raw pulse counts and flow rates into structured, timestamped telemetric payloads transmitted via secure MQTT[cite: 1].",
    },
    {
      question: "How does the system distinguish between normal water use and a plumbing leak?",
      answer:
        "The system monitors continuous flow intervals[cite: 1]. Normal domestic or commercial water usage exhibits intermittent pauses where flow returns to zero. If a sub-meter records unbroken flow above minimum baseline thresholds for a sustained period (especially during low-occupancy night hours), the system flags a probable leak and dispatches an alert[cite: 1].",
    },
    {
      question: "How are common area water costs and technical losses calculated in the allocation?",
      answer:
        "The system calculates the mathematical difference between the master utility intake meter and the aggregate sum of all individual unit sub-meters[cite: 1]. This delta (representing common gardens, shared amenities, and line losses) is transparently distributed among units according to the facility's specific fractional bylaws[cite: 1].",
    },
    {
      question: "Can the platform export data directly into existing property management and billing ERPs?",
      answer:
        "Yes. The platform provides automated monthly billing batch exports and RESTful API endpoints compatible with major condominium and corporate property management platforms, eliminating manual transcription errors[cite: 1].",
    },
  ],
  relatedArticles: [
    {
      title: "Architecting Real-Time Leak Detection Algorithms on Streaming IoT Telemetry",
      link: "/blog/realtime-leak-detection-iot",
      tag: "IOT ARCHITECTURE",
      description:
        "A deep dive into continuous flow baseline analysis and minimum night-flow monitoring using TimescaleDB[cite: 1].",
    },
    {
      title: "Transparent Water Allocation Mathematical Models for Multi-Tenant Facilities",
      link: "/blog/multi-tenant-water-allocation-math",
      tag: "UTILITY ENGINEERING",
      description:
        "How to programmatically reconcile technical line losses, common area usage, and tiered tariff structures[cite: 1].",
    },
    {
      title: "Edge Gateways for Pulse-Output and Ultrasonic Water Meters",
      link: "/blog/edge-gateways-water-meters",
      tag: "EMBEDDED HARDWARE",
      description:
        "Designing low-power microcontrollers and MQTT bridges for high-reliability utility data acquisition[cite: 1].",
    },
  ],
  relatedServices: [
    {
      title: "Industrial Energy Telemetry Platform",
      slug: "/projects/industrial-energy-monitoring",
      image: "/service/pe1.png",
      description:
        "Industrial data acquisition platform integrating BACnet/IP, Modbus, and agentic AI for electrical optimization[cite: 1].",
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
  ctaText: "Deploy Smart Water Platform",
  ctaLink: "/contact",
};

export default function SmartWaterProjectPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Smart Water Metering & Automated Allocation Platform",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Water Resource Management & Smart Metering IoT",
    description:
      "Enterprise smart water metering platform providing remote automated readings, individualized sub-meter allocation, real-time leak detection, and AI diagnostics[cite: 1].",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Smart Water Metering Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Automated Remote Meter Reading (Pulse/Digital)[cite: 1]",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Individualized Sub-Meter Cost Allocation Engine[cite: 1]",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Continuous Flow & Pipe Burst Anomaly Detection[cite: 1]",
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
      <ServicePageTemplate {...smartWaterData} />
    </>
  );
}
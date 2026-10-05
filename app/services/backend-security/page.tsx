import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Backend Infrastructure Security & CI/CD Hardening | Zanvexis",
  description:
    "Zero-trust backend architectures, memory-safe microservices in Rust and Go, cryptographically attested CI/CD pipelines, and Hardware Security Module (HSM) secret management.",
  keywords: [
    "Backend Security",
    "CI/CD Pipeline Hardening",
    "Zero-Trust Architecture",
    "Rust Backend Security",
    "API Gateway Protection",
    "HSM Key Management",
    "Supply Chain Security",
    "Zanvexis",
  ],
  openGraph: {
    title: "Backend Infrastructure Security & CI/CD Hardening | Zanvexis",
    description:
      "Eliminate remote code execution, credential exfiltration, and supply chain attacks with memory-safe runtimes and cryptographic build attestations.",
    url: "https://zanvexis.com/services/backend-security",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/services/backend-security",
  },
};

const backendSecurityData: ServicePageProps = {
  h1: "Backend & CI/CD Hardening",
  intro:
    "We engineer zero-trust backend architectures, high-throughput memory-safe microservices in Rust and Go, and cryptographically attested CI/CD pipelines to eliminate unauthorized state mutations, supply chain injections, and secret exfiltration.",
  heroImage: "/service/im6.png",
  heroMetrics: [
    { value: "0", label: "Secret Leakage Tolerance" },
    { value: "<5ms", label: "Cryptographic Auth Overhead" },
    { value: "100%", label: "Attested Build Pipelines" },
  ],
  capabilities: [
    {
      title: "Zero-Trust API Gateways & Ingestion Layers",
      items: [
        "Strict mTLS termination and hardware-backed JWT/Paseto cryptographic verification",
        "Deterministic input sanitization with runtime OpenAPI and JSON Schema validation",
        "Kernel-level DDoS mitigation, token-bucket rate limiting, and anomalous IP isolation",
        "Protobuf and gRPC enforcement for high-throughput, type-safe internal communication",
      ],
      image: "/service/p1.png",
    },
    {
      title: "Memory-Safe Microservice Architecture",
      items: [
        "Backend services developed strictly in Rust and Go to prevent buffer overflow vulnerabilities",
        "Asynchronous runtime isolation using Tokio and dedicated thread-pool sandboxes",
        "Strict concurrency guarantees eliminating race conditions and deadlocks in state machines",
        "Hardened containerization leveraging gVisor and distroless minimal base images",
      ],
      image: "/service/p2.png",
    },
    {
      title: "HSM, MPC & Dynamic Secret Management",
      items: [
        "Hardware Security Module (HSM) and AWS KMS/Vault enclave integration",
        "Short-lived dynamic credentials with automated rotation policies under 60 seconds",
        "Strict isolation of private keys and signing operations within secure enclaves",
        "Zero plaintext secrets across disk, environment variables, and telemetry logs",
      ],
      image: "/service/p3.png",
    },
    {
      title: "Cryptographically Attested CI/CD Pipelines",
      items: [
        "SLSA Level 3+ compliance with deterministic binary compilation",
        "Sigstore and Cosign signing for container images, Helm charts, and build artifacts",
        "Automated Software Bill of Materials (SBOM) generation and continuous CVE auditing",
        "Strict branch protection, ephemeral runner sandboxes, and multi-party merge gating",
      ],
      image: "/service/p4.png",
    },
    {
      title: "Database Isolation & Cryptographic Integrity",
      items: [
        "Row-Level Security (RLS) and strict cryptographic access separation in PostgreSQL",
        "Application-layer field encryption (AES-256-GCM) prior to persistence",
        "Immutable write-ahead audit trails anchored to append-only storage",
        "Automated data masking and sanitization pipelines for replica environments",
      ],
      image: "/service/p5.png",
    },
  ],
  process: [
    {
      step: 1,
      title: "Threat Modeling & Attack Surface Audit",
      description:
        "We dissect network topographies, trust boundaries, ingress controllers, and IAM roles to map out lateral movement paths and privilege escalation vectors.",
      image: "/service/p1.png",
    },
    {
      step: 2,
      title: "Zero-Trust Perimeter & Gateway Enforcement",
      description:
        "We configure mTLS, rate-limiting policies, WAF rules, and cryptographic payload validation layers to isolate the internal network from untrusted traffic.",
      image: "/service/p2.png",
    },
    {
      step: 3,
      title: "Runtime Hardening & Sandboxing",
      description:
        "Microservices are refactored into memory-safe runtimes with strict seccomp profiles, capability dropping, and micro-segmentation policies.",
      image: "/service/p3.png",
    },
    {
      step: 4,
      title: "Pipeline Attestation & Supply Chain Security",
      description:
        "We lock down deployment pipelines with ephemeral runners, automated dependency scanning, cryptographic artifact signing, and zero-trust deploy gates.",
      image: "/service/p4.png",
    },
    {
      step: 5,
      title: "Live Telemetry & Invariant Monitoring",
      description:
        "We deploy low-overhead kernel and application probes to continuously monitor process execution, socket bindings, and anomalous memory spikes.",
      image: "/service/p5.png",
    },
  ],
  applications: [
    {
      title: "High-Throughput Financial & Trading Engines",
      description:
        "Low-latency order routing, matching engines, and clearing backends with sub-millisecond execution and strict isolation against front-running and state tampering.",
      image: "/service/p1.png",
    },
    {
      title: "High-Security Web3 Indexers & Relayers",
      description:
        "Hardened off-chain transaction submission pipelines, private RPC nodes, and validator infrastructure with zero private-key exposure.",
      image: "/service/p2.png",
    },
    {
      title: "Industrial IIoT & Telemetry Gateways",
      description:
        "Edge ingestion brokers processing thousands of concurrent sensor streams via MQTT and Modbus with continuous cryptographic message validation.",
      image: "/service/p3.png",
    },
    {
      title: "Mission-Critical SaaS & Multi-Tenant Platforms",
      description:
        "Enterprise cloud platforms with strict tenant boundary enforcement, automated cryptographic encryption, and zero lateral data access.",
      image: "/service/p4.png",
    },
    {
      title: "Regulated Health & Identity Systems",
      description:
        "Decentralized identity verifiers and health data backends meeting stringent ISO/IEC 27001, SOC2, and zero-knowledge privacy requirements.",
      image: "/service/p5.png",
    },
  ],
  techStack: [
    { category: "Languages", technologies: ["Rust", "Go", "TypeScript", "C++"] },
    { category: "Security & Secrets", technologies: ["HashiCorp Vault", "AWS KMS", "Cosign", "Sigstore"] },
    { category: "Infrastructure", technologies: ["Docker", "Kubernetes", "gVisor", "Envoy"] },
    { category: "Data & Storage", technologies: ["PostgreSQL", "Redis", "Kafka", "ClickHouse"] },
  ],
  caseStudies: [
    {
      title: "Zero-Trust Gateway for Financial Clearing House",
      description:
        "Architected an end-to-end memory-safe Rust API gateway processing over 45,000 requests per second. Integrated mTLS authentication, hardware-backed token verification, and automated rate-limiting to eliminate unauthorized transaction injections.",
      link: "/case-studies/financial-gateway-hardening",
      image: "/service/p1.png",
      metric1Value: "45k req/s",
      metric1Label: "Peak Throughput",
      metric2Value: "0",
      metric2Label: "Security Incidents",
    },
    {
      title: "SLSA Level 3 CI/CD Attestation for Web3 Infrastructure",
      description:
        "Hardened the release engineering pipeline for a high-frequency trading bot network. Implemented Cosign artifact verification, ephemeral isolated build runners, and automated dependency SBOM scanning to block supply chain attacks.",
      link: "/case-studies/cicd-pipeline-attestation",
      image: "/service/p2.png",
      metric1Value: "100%",
      metric1Label: "Signed Artifacts",
      metric2Value: "4.2x",
      metric2Label: "Faster Deploy Audits",
    },
  ],
  testimonials: [
    {
      quote:
        "Zanvexis rebuilt our entire API gateway in Rust with hardware-level secret management. We achieved sub-millisecond response times while eliminating an entire class of vulnerability vectors.",
      author: "David Bradley",
      role: "Chief Information Security Officer",
      company: "QuantEdge Technologies",
      image: "/service/p3.png",
    },
    {
      quote:
        "Their CI/CD hardening and automated binary signing gave our institutional clients verified mathematical proof of software integrity before every production deployment.",
      author: "Samantha Wright",
      role: "Head of Infrastructure",
      company: "Aether Cloud Solutions",
      image: "/service/p4.png",
    },
  ],
  faq: [
    {
      question: "Why does Zanvexis mandate memory-safe languages like Rust for backend systems?",
      answer:
        "Memory corruption vulnerabilities (such as buffer overflows, use-after-free, and race conditions) represent over 70% of critical security exploits in low-level backends. Writing core microservices in Rust guarantees memory safety at compile time without garbage collection latency spikes.",
    },
    {
      question: "How do you secure secrets within CI/CD pipelines?",
      answer:
        "We eliminate static long-lived credentials. All pipeline jobs authenticate via OpenID Connect (OIDC) to ephemeral identity providers (like HashiCorp Vault or AWS KMS), requesting short-lived, single-use tokens that expire immediately upon job completion.",
    },
    {
      question: "What is SLSA compliance and why does it matter for enterprise software?",
      answer:
        "Supply-chain Levels for Software Artifacts (SLSA) is a security framework that prevents tampering during build and release processes. We implement SLSA Level 3+ standards, ensuring that every deployment artifact is generated on isolated runners with cryptographic provenance.",
    },
    {
      question: "How does the zero-trust gateway handle sudden traffic spikes during a DDoS attack?",
      answer:
        "Our gateway employs eBPF and kernel-level packet inspection combined with Envoy proxy modules to drop unauthorized payloads before they consume user-space memory, maintaining line-rate processing even under adversarial load.",
    },
  ],
  relatedArticles: [
    {
      title: "Building High-Throughput Memory-Safe Gateways in Rust",
      link: "/blog/high-throughput-rust-gateway",
      tag: "INFRASTRUCTURE",
      description:
        "An architectural breakdown of sub-millisecond mTLS verification and token validation using Tokio and Rust.",
    },
    {
      title: "Eliminating Static Secrets with Ephemeral OIDC CI/CD Runners",
      link: "/blog/ephemeral-oidc-cicd-security",
      tag: "DEVOPS & SECURITY",
      description:
        "How to enforce zero-leakage credentials across GitHub Actions and GitLab CI using HashiCorp Vault.",
    },
    {
      title: "Container Sandboxing with gVisor in High-Risk Multi-Tenant Backends",
      link: "/blog/container-sandboxing-gvisor",
      tag: "CONTAINER SECURITY",
      description:
        "Hardening microservices against kernel privilege escalations and container breakout vulnerabilities.",
    },
  ],
  relatedServices: [
    {
      title: "Frontend & Domain Protection",
      slug: "/services/frontend-domain-security",
      image: "/service/im7.png",
      description:
        "Defending Web3 interfaces, DNS records, and client-side execution against supply chain attacks and DNS hijacking.",
    },
    {
      title: "Monitoring & Incident Response",
      slug: "/services/incident-response",
      image: "/service/im8.png",
      description:
        "24/7 telemetry monitoring, automated circuit breakers, and rapid containment protocols for live exploits.",
    },
    {
      title: "Smart Contract & Full-Stack Security",
      slug: "/services/smart-contract-audits",
      image: "/service/im9.png",
      description:
        "Comprehensive smart contract audits and formal verification across Solana and EVM protocols.",
    },
  ],
  ctaText: "Harden Your Backend",
  ctaLink: "/contact",
};

export default function BackendSecurityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Backend Infrastructure Security & CI/CD Hardening",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Cybersecurity & Infrastructure Engineering",
    description:
      "Enterprise backend hardening, zero-trust API gateways, Rust microservices, and cryptographically attested CI/CD pipelines.",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Backend Security Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Zero-Trust API Gateway Engineering",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Memory-Safe Systems in Rust & Go",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "CI/CD Attestation & SLSA Compliance",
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
      <ServicePageTemplate {...backendSecurityData} />
    </>
  );
}
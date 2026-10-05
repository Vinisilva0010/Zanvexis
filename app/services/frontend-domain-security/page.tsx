import { Metadata } from "next";
import ServicePageTemplate, { ServicePageProps } from "../components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Frontend & Domain Protection | Web3 UI Hardening | Zanvexis",
  description:
    "Zero-trust client-side security, wallet drainer defense, strict Content Security Policy (CSP) enforcement, Subresource Integrity (SRI), and DNS/BGP hijacking mitigation for decentralized applications and enterprise portals.",
  keywords: [
    "Frontend Security",
    "Web3 UI Hardening",
    "Wallet Drainer Defense",
    "Content Security Policy CSP",
    "Subresource Integrity SRI",
    "DNS Hijacking Protection",
    "Client-Side Supply Chain Security",
    "Zanvexis",
  ],
  openGraph: {
    title: "Frontend & Domain Protection | Web3 UI Hardening | Zanvexis",
    description:
      "Eliminate client-side wallet drainers, malicious script injections, and DNS hijacking with cryptographically attested frontend architectures.",
    url: "https://zanvexis.com/services/frontend-domain-security",
    siteName: "Zanvexis",
    type: "website",
  },
  alternates: {
    canonical: "https://zanvexis.com/services/frontend-domain-security",
  },
};

const frontendDomainSecurityData: ServicePageProps = {
  h1: "Frontend & Domain Protection",
  intro:
    "We engineer zero-trust client-side architectures, anti-drainer transaction inspection layers, strict Content Security Policy (CSP) enforcement, and cryptographic DNS/BGP routing defenses to protect dApp interfaces and enterprise web applications from supply chain compromises and domain hijacking.",
  heroImage: "/service/im7.png",
  heroMetrics: [
    { value: "100%", label: "SRI Script Attestation" },
    { value: "0", label: "Client-Side Injections" },
    { value: "<1ms", label: "Anti-Drainer Inspection Latency" },
  ],
  capabilities: [
    {
      title: "Anti-Drainer & Transaction Simulation Hooks",
      items: [
        "Pre-signing simulation pipelines analyzing asset state diffs and instruction destination accounts",
        "Deterministic detection of malicious permit signatures, arbitrary CPI approvals, and blind-signing lures",
        "Client-side RPC payload encryption preventing man-in-the-middle node interception",
        "Automated wallet balance mutation alerts before transaction submission to the mempool",
      ],
      image: "/service/p1.png",
    },
    {
      title: "Strict CSP, Nonces & Subresource Integrity (SRI)",
      items: [
        "Cryptographic nonce generation per request preventing unauthorized inline script and style execution",
        "Zero-tolerance Content Security Policies blocking unvetted third-party analytics and tracking pixels",
        "Automated Subresource Integrity (SRI) hash verification for all static assets and remote dependencies",
        "Sandboxed iframe isolation and strict Cross-Origin Opener/Embedder Policies (COOP/COEP)",
      ],
      image: "/service/p2.png",
    },
    {
      title: "Client-Side Supply Chain Defense",
      items: [
        "Deterministic npm package lockfile audits and real-time dependency mutation monitoring",
        "Zero-runtime third-party script policies with hermetic build-time asset bundling",
        "Automated DOM mutation observers detecting unauthorized script tampering in memory",
        "Continuous WebSocket integrity monitoring between frontend clients and backend APIs",
      ],
      image: "/service/p3.png",
    },
    {
      title: "DNSSEC, BGP & Domain Hijacking Defense",
      items: [
        "Full DNSSEC signing and automated registrar registry-lock enforcement against domain takeover",
        "Real-time BGP routing anomaly detection and global SSL/TLS certificate transparency log monitoring",
        "DDoS-resilient Anycast DNS failover networks with automated latency-based edge routing",
        "Strict HTTP Strict Transport Security (HSTS) with preloaded domain-level pinning",
      ],
      image: "/service/p4.png",
    },
    {
      title: "Decentralized Frontend Hosting & IPFS Redundancy",
      items: [
        "Immutable IPFS and Arweave build pinning paired with Ethereum Name Service (ENS) / Solana SNS",
        "Automated CI/CD deployment pipelines producing deterministic IPFS content identifiers (CIDs)",
        "Decentralized gateway failover ensuring 100% frontend availability during centralized cloud outages",
        "Client-side cryptographic hash verification against on-chain smart contract manifest registries",
      ],
      image: "/service/p5.png",
    },
  ],
  process: [
    {
      step: 1,
      title: "Client-Side Attack Surface Analysis",
      description:
        "We audit all third-party dependencies, build scripts, RPC endpoints, and DNS configurations to identify vulnerable injection vectors and domain takeover risks.",
      image: "/service/p1.png",
    },
    {
      step: 2,
      title: "CSP Hardening & Nonce Enforcement",
      description:
        "We implement strict Content Security Policies, generate cryptographic nonces, and enforce Subresource Integrity (SRI) hashes across all static assets.",
      image: "/service/p2.png",
    },
    {
      step: 3,
      title: "Anti-Drainer & RPC Hardening",
      description:
        "We integrate client-side transaction simulation engines and secure RPC failover pools that inspect instruction payloads and prevent malicious approvals.",
      image: "/service/p3.png",
    },
    {
      step: 4,
      title: "DNSSEC & Infrastructure Locking",
      description:
        "We configure DNSSEC, registry locks, BGP route monitors, and certificate transparency alerts to eliminate man-in-the-middle and DNS spoofing vectors.",
      image: "/service/p4.png",
    },
    {
      step: 5,
      title: "Decentralized Mirroring & Verification",
      description:
        "We deploy immutable IPFS/Arweave mirrors and connect real-time DOM integrity monitors to detect client-side script tampering in production.",
      image: "/service/p5.png",
    },
  ],
  applications: [
    {
      title: "High-Volume DeFi Web Applications",
      description:
        "Securing trading terminals, liquidity pools, and lending interfaces from client-side wallet drainers, malicious RPC overrides, and rogue scripts.",
      image: "/service/p1.png",
    },
    {
      title: "Enterprise Web Portals & FinTech Dashboards",
      description:
        "Hardening corporate client interfaces against cross-site scripting (XSS), session hijacking, and unauthorized third-party tracking scripts.",
      image: "/service/p2.png",
    },
    {
      title: "Decentralized Physical Networks (DePIN) Portals",
      description:
        "Protecting hardware operator claim portals and telemetry visualization frontends against fake signing prompts and DNS spoofing.",
      image: "/service/p3.png",
    },
    {
      title: "NFT Marketplaces & Token Launchpads",
      description:
        "Defending high-traffic minting pages and order books from supply chain attacks, fake approval injections, and frontend takeover during peak events.",
      image: "/service/p4.png",
    },
    {
      title: "Institutional Custody & Multi-Sig Interfaces",
      description:
        "Ensuring governance and multi-signature approval interfaces render transaction details with cryptographic verification.",
      image: "/service/p5.png",
    },
  ],
  techStack: [
    { category: "Security Headers", technologies: ["Strict-CSP", "SRI", "HSTS", "COOP/COEP"] },
    { category: "Domain & DNS", technologies: ["DNSSEC", "Cloudflare Enterprise", "BGP Mon", "Cert Transparency"] },
    { category: "Web3 Client", technologies: ["Wagmi", "Viem", "Solana Wallet Adapter", "Tenderly API"] },
    { category: "Decentralized Web", technologies: ["IPFS", "Arweave", "ENS", "Fleek"] },
  ],
  caseStudies: [
    {
      title: "DeFi Exchange Frontend Hardening & Anti-Drainer Integration",
      description:
        "Re-engineered the client-side architecture of a high-throughput decentralized exchange. Implemented strict CSP with dynamic nonces, pre-sign transaction simulation hooks, and immutable IPFS mirroring, preventing three attempted supply chain injection attacks.",
      link: "/case-studies/dex-frontend-hardening",
      image: "/service/p1.png",
      metric1Value: "100%",
      metric1Label: "Exploit Prevention Rate",
      metric2Value: "0",
      metric2Label: "Unauthorized Scripts Executed",
    },
    {
      title: "Enterprise DNSSEC & BGP Routing Protection",
      description:
        "Deployed an automated domain defense suite for an institutional crypto custodian. Configured registry locks, automated certificate transparency alerts, and real-time BGP hijacking telemetry, maintaining 99.999% secure route availability.",
      link: "/case-studies/domain-bgp-protection",
      image: "/service/p2.png",
      metric1Value: "99.999%",
      metric1Label: "Secure Route Uptime",
      metric2Value: "<30s",
      metric2Label: "BGP Anomaly Detection",
    },
  ],
  testimonials: [
    {
      quote:
        "Zanvexis hardened our dApp frontend against wallet drainers and XSS vulnerabilities. Their pre-sign simulation layer gave our users full transparency and stopped malicious approvals in their tracks.",
      author: "Alexandre Moreau",
      role: "Lead Frontend Architect",
      company: "Velox Protocol",
      image: "/service/p3.png",
    },
    {
      quote:
        "The automated DNSSEC setup and IPFS failover deployment ensured that our exchange remained online and secure even during a major regional DNS provider outage.",
      author: "Nadia Benali",
      role: "VP of Security Operations",
      company: "Apex Digital Assets",
      image: "/service/p4.png",
    },
  ],
  faq: [
    {
      question: "How do wallet drainers compromise Web3 frontends without altering smart contracts?",
      answer:
        "Wallet drainers typically exploit supply chain vulnerabilities in third-party npm packages, inject malicious scripts via compromised CDNs, or use DNS hijacking. These scripts intercept the user's wallet connection and present deceptive approval prompts (such as unlimited ERC-20 approvals or arbitrary permit signatures) that transfer assets to an attacker.",
    },
    {
      question: "What is Subresource Integrity (SRI) and why is it mandatory for Web3 applications?",
      answer:
        "SRI ensures that browsers only execute external scripts (from CDNs or build artifacts) if their cryptographic hash exactly matches a predetermined hash. If an attacker tampers with a hosted script or package, the browser immediately blocks execution.",
    },
    {
      question: "How does pre-signing transaction simulation protect users?",
      answer:
        "Our client-side hooks simulate the transaction against an isolated node before opening the user's wallet. The system decodes all state changes, asset balance deltas, and contract approvals, displaying a clear warning if an instruction attempts to move unexpected funds or grant broad permissions.",
    },
    {
      question: "Can decentralized frontends on IPFS completely replace centralized hosting?",
      answer:
        "Yes. We configure automated CI/CD pipelines that compile static single-page applications, pin the immutable build to IPFS and Arweave, and route traffic via decentralized ENS/SNS domains or enterprise edge gateways for maximum redundancy.",
    },
  ],
  relatedArticles: [
    {
      title: "Eliminating Wallet Drainers with Pre-Signing State Simulation",
      link: "/blog/eliminating-wallet-drainers-simulation",
      tag: "FRONTEND SECURITY",
      description:
        "How to decode and validate transaction instruction calldata directly in the browser before triggering wallet signatures.",
    },
    {
      title: "Implementing Strict Nonce-Based Content Security Policies in Next.js",
      link: "/blog/nextjs-strict-csp-nonces",
      tag: "NEXT.JS & APPSEC",
      description:
        "A practical guide to securing modern Next.js single-page applications against script injections and XSS vectors.",
    },
    {
      title: "Defending Web3 Infrastructure Against BGP Hijacking and DNS Spoofing",
      link: "/blog/bgp-hijacking-dnssec-protection",
      tag: "NETWORK SECURITY",
      description:
        "Real-time route monitoring and registry lock strategies for mission-critical cryptocurrency platforms.",
    },
  ],
  relatedServices: [
    {
      title: "Backend & CI/CD Hardening",
      slug: "/services/backend-security",
      image: "/service/im6.png",
      description:
        "Zero-trust API gateways, memory-safe Rust services, and cryptographically signed deployment pipelines.",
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
      image: "/service/im1.png",
      description:
        "Comprehensive smart contract auditing, zero-trust protocol architecture, and full-stack crypto security.",
    },
  ],
  ctaText: "Harden Your Frontend",
  ctaLink: "/contact",
};

export default function FrontendDomainSecurityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Frontend & Domain Protection",
    provider: {
      "@type": "Organization",
      name: "Zanvexis",
      url: "https://zanvexis.com",
    },
    serviceType: "Application Security & Domain Infrastructure Hardening",
    description:
      "Zero-trust client-side security, anti-drainer transaction inspection, strict Content Security Policy (CSP), Subresource Integrity (SRI), and DNS/BGP defense.",
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Frontend Security Capabilities",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Anti-Drainer & Pre-Sign Simulation Architecture",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Strict Content Security Policy & SRI Enforcement",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "DNSSEC, BGP Monitoring & Domain Hijacking Defense",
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
      <ServicePageTemplate {...frontendDomainSecurityData} />
    </>
  );
}
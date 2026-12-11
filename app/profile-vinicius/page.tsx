import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { breadcrumbSchema, personSchema } from "@/lib/jsonld";
import JsonLd from "@/app/components/JsonLd";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Vinicius da Silva Pontual: Rust & Solana Engineer",
    description:
      "Resume and technical profile of Vinicius da Silva Pontual, founder of Zanvexis: Rust, Solana, Go backends, low-latency execution engines, and DeFi architecture.",
    path: "/profile-vinicius",
    type: "profile",
    image: "/profile.png",
    imageAlt: "Vinicius da Silva Pontual, founder of Zanvexis",
  }),
};

export default function ProfilePage() {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Vinisilva0010",
      label: "github.com/Vinisilva0010",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/vinicius-pontual-dev",
      label: "linkedin.com/in/vinicius-pontual-dev",
    },
    {
      name: "Discord",
      url: "https://discord.com/users/vini0010",
      label: "@vini0010",
    },
    {
      name: "Email",
      url: "mailto:zanvexistech@gmail.com",
      label: "zanvexistech@gmail.com",
    },
  ];

  const technicalSkills = [
    {
      category: "Languages",
      skills: "Rust, Go, Python, TypeScript, SQL",
    },
    {
      category: "Blockchain & Web3",
      skills:
        "Solana, Anchor Framework, Smart Contracts, DeFi Protocols, Jito MEV, Decentralized Identity (SSI/DIDs)",
    },
    {
      category: "Backend & Infrastructure",
      skills:
        "Async Programming (Tokio, Asyncio), PostgreSQL, SQLite, IPC, High-Performance Networking, REST/WebSockets",
    },
    {
      category: "Testing & Security",
      skills:
        "Test-Driven Development (TDD), Smart Contract Auditing, Cryptographic Verification, Secure Application Design",
    },
    {
      category: "AI Agents & Orchestration",
      skills:
        "Multi-Agent Orchestration, MCP, LLM Evaluation, Guardrails, Human-in-the-Loop, Tool Calling",
    },
  ];

  const professionalExperience = [
    {
      role: "Independent Software Engineer / Founder",
      company: "Zanvexis",
      period: "Jan 2024 - Present",
      location: "São Paulo, Brazil (Remote/Global)",
      highlights: [
        "Architected and deployed an asynchronous Solana HFT Copy Trading Bot in Rust using the Tokio framework, handling multi-account events with dedicated telemetry logged in SQLite.",
        "Developed an atomic Arbitrage Flash Loan Bot targeting Solana DEXs (Raydium, Orca) and lending protocols (MarginFi), optimizing transaction grouping to guarantee atomic on-chain execution and mitigate slippage risks.",
        "Engineered a high-frequency hybrid trading engine (Apex HFT V8.5) using Rust and Python for perpetual markets on BingX, optimizing order placement and risk mitigation modules for sideways market conditions.",
        "Built a production-ready Enterprise Multitenant Boilerplate in Go using Chi and SQLC for clean PostgreSQL communication, implementing strict RBAC (Role-Based Access Control) and high-speed data auditing.",
        "Consulted for global clients on Web3 infrastructure, focusing on performance bottleneck elimination and code security auditing.",
      ],
      link: "https://www.zanvexis.com/", // Add project/case link here
    },
  ];

  const coreProjects = [
    {
      title: "STRATA Protocol",
      role: "Core Developer",
      badge: "DeFi & Structured Credit",
      description:
        "Designed and implemented an on-chain tranche vault (Senior/Junior structure) on Solana inspired by traditional asset-backed security funds (FIDCs). Built the smart contracts using the Anchor framework, incorporating automated yield distribution mechanisms and strict capital risk containment rules.",
      technologies: "Solana · Rust · Anchor · TypeScript",
      link: "https://strata.zanvexis.com/", // Add link here
    },
    {
      title: "Sovereign Web3 Identity Layer",
      role: "Core Developer",
      badge: "Decentralized Identity (SSI)",
      description:
        "Developed a decentralized identity (SSI) framework using DIDs and Verifiable Credentials to enable secure, privacy-preserving compliance checks on-chain. Integrated basic zero-knowledge proof concepts to verify user attributes without exposing underlying sensitive private data.",
      technologies: "W3C DIDs · Verifiable Credentials · Rust · ZKP",
      link: "", // Add link here
    },
    {
      title: "SmartFlow Analytics Engine",
      role: "Core Developer",
      badge: "On-Chain Telemetry",
      description:
        "Built a real-time smart money tracker for the Solana ecosystem, ingesting and parsing complex transactional data streams via Helius RPC and Birdeye APIs. Optimized data filtering algorithms in Python to extract wallet movement signals with minimal processing delay.",
      technologies: "Python · Helius RPC · Birdeye API · WebSockets",
      link: "https://smartflow-one.vercel.app/",
    },
    {
      title: "Veymark",
      role: "Co-founder",
      badge: "RWA & Physical Trust",
      description:
        "Physical car parts verified by tapping a phone: an NFC chip on the part plus a passport on Solana. Three independent proofs, a 'could not verify' state instead of false accusations, and a live demo running on devnet.",
      technologies: "Solana · NFC · Compressed NFTs · Rust",
      link: "https://www.veymark.xyz/",
    },
    {
      title: "Agent Orchestrator",
      role: "Core Developer",
      badge: "Agentic AI & Guardrails",
      description:
        "Self-hosted Rust workspace for human-supervised AI agents: provider keys isolated in a gateway vault, spending limits reserved before each model call, human approval for irreversible tools, and a hash-chained audit log. 20,152 lines, 135 tests.",
      technologies: "Rust · PostgreSQL · MCP · LLM Evaluation",
      link: "https://github.com/Vinisilva0010/Agent-orchestration.",
    },
  ];

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden bg-[#0e0d0d] text-white selection:bg-[#9286fa] selection:text-black"
      style={
        {
          "--color-support": "#9286fa",
          "--color-base": "#ffffff",
          "--color-shock": "#9286fa",
          "--color-identity": "#9286fa",
        } as React.CSSProperties
      }
    >
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Vinicius da Silva Pontual", path: "/profile-vinicius" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: absoluteUrl("/profile-vinicius"),
          mainEntity: personSchema,
        }}
      />
      {/* 1. TUNEL DE FUNDO (DESLOCADO PARA BAIXO E PARA A DIREITA) */}
      <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
        {/* Wrapper que aplica o deslocamento sem conflito com a animação */}
        <div className="translate-x-16 translate-y-24 sm:translate-x-32 sm:translate-y-36">
          <svg
            aria-hidden="true"
            className="animate-zoom-void h-[70vh] w-[70vh] max-h-[600px] max-w-[600px] opacity-15 will-change-transform motion-reduce:animate-none"
            viewBox="0 0 600 600"
            fill="none"
          >
            <path
              d="M122 350C104 231 176 119 287 108C394 96 470 171 455 270C444 345 384 406 296 419"
              stroke="#ffffff"
              strokeWidth="24"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M150 180H421L190 417H463"
              stroke="#ffffff"
              strokeWidth="24"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M183 200H393L215 384H429"
              stroke="#ffffff"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M125 351L151 378M432 386H465"
              stroke="#ffffff"
              strokeWidth="12"
              strokeLinecap="round"
            />

            <circle
              cx="288"
              cy="280"
              r="16"
              fill="#ffffff"
            />
          </svg>
        </div>
      </div>

      {/* 2. CONTEÚDO EDITORIAL DO CURRÍCULO */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-16 sm:py-24">
        
        {/* HEADER: FOTO + DADOS PRINCIPAIS */}
        <header className="border-b-4 border-white pb-14">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
            
            {/* QUADRADO DA FOTO */}
            <div className="relative h-44 w-44 flex-shrink-0 overflow-hidden rounded-2xl border-4 border-[#9286fa] bg-[#141414] shadow-[8px_8px_0px_#9286fa] sm:h-52 sm:w-52">
              <Image
                src="/profile.png"
                alt="Vinicius da Silva Pontual"
                fill
                sizes="208px"
                className="object-cover"
                priority
              />
            </div>

            {/* IDENTIFICAÇÃO */}
            <div className="flex flex-col">
              <span className="mb-2 font-mono text-xs font-black uppercase tracking-widest text-[#9286fa]">
                SYSTEMS ARCHITECT & SOFTWARE ENGINEER
              </span>
              <h1
                className="text-4xl font-black uppercase tracking-tight text-white sm:text-6xl"
                style={{
                  WebkitTextStroke: "2.5px #9286fa",
                  textShadow: "4px 4px 0px #000000",
                }}
              >
                Vinicius Silva Pontual
              </h1>
              <p className="mt-3 font-mono text-lg font-black uppercase text-white sm:text-xl">
                Rust, Solana & Go Backend Specialist
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-gray-300">
                São Paulo, Brazil · Remote / Global
              </p>
            </div>
          </div>

          {/* BARRA DE REDES / CONTATOS */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t-2 border-white/20 pt-6 sm:grid-cols-4">
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col border-l-2 border-[#9286fa] pl-3 transition-colors hover:border-white"
              >
                <span className="font-mono text-xs font-black uppercase text-[#9286fa] group-hover:text-white">
                  {social.name} ↗
                </span>
                <span className="truncate font-mono text-xs font-bold text-white">
                  {social.label}
                </span>
              </Link>
            ))}
          </div>
        </header>

        {/* PROFESSIONAL SUMMARY */}
        <section className="border-b-4 border-white py-12">
          <h2
            className="mb-6 text-3xl font-black uppercase text-white sm:text-4xl"
            style={{
              WebkitTextStroke: "2px #9286fa",
              textShadow: "3px 3px 0px #000000",
            }}
          >
            Professional Summary
          </h2>
          <p className="text-xl font-bold leading-relaxed text-white sm:text-2xl">
            Computer Science graduate and Freelance Software Engineer with
            extensive experience developing low-latency infrastructure,
            high-throughput backend systems, and decentralized finance (DeFi)
            architectures. Specialized in Rust, Go, and the Solana ecosystem.
            Expert in building event-driven systems, custom trading software,
            and secure on-chain protocols designed to handle high concurrency
            and extreme stress conditions without failures.
          </p>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="border-b-4 border-white py-12">
          <h2
            className="mb-8 text-3xl font-black uppercase text-white sm:text-4xl"
            style={{
              WebkitTextStroke: "2px #9286fa",
              textShadow: "3px 3px 0px #000000",
            }}
          >
            Technical Skills
          </h2>
          
          <div className="flex flex-col gap-6">
            {technicalSkills.map((item, i) => (
              <div key={i} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                <span className="w-56 flex-shrink-0 font-mono text-base font-black uppercase text-[#9286fa]">
                  {item.category}:
                </span>
                <span className="text-lg font-bold text-white">
                  {item.skills}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}
        <section className="border-b-4 border-white py-12">
          <h2
            className="mb-10 text-3xl font-black uppercase text-white sm:text-4xl"
            style={{
              WebkitTextStroke: "2px #9286fa",
              textShadow: "3px 3px 0px #000000",
            }}
          >
            Professional Experience
          </h2>

          <div className="flex flex-col gap-12">
            {professionalExperience.map((exp, i) => (
              <div key={i} className="flex flex-col">
                <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                  <h3 className="text-2xl font-black uppercase text-white sm:text-3xl">
                    {exp.role} ·{" "}
                    <span className="text-[#9286fa]">{exp.company}</span>
                  </h3>
                  <span className="font-mono text-sm font-black text-gray-300">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-1 font-mono text-xs font-bold text-gray-400">
                  {exp.location}
                </p>

                <ul className="mt-6 flex flex-col gap-4">
                  {exp.highlights.map((point, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <span className="mt-1 text-base text-[#9286fa]">■</span>
                      <span className="text-lg font-bold leading-relaxed text-white">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                {exp.link !== undefined && (
                  <div className="mt-6">
                    <Link
                      href={exp.link}
                      className="inline-flex items-center gap-2 font-mono text-sm font-black uppercase text-[#9286fa] hover:text-white"
                    >
                      <span>[ Link to Case / Architecture ]</span>
                      <span>→</span>
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CORE PROJECTS & HACKATHONS */}
        <section className="border-b-4 border-white py-12">
          <h2
            className="mb-10 text-3xl font-black uppercase text-white sm:text-4xl"
            style={{
              WebkitTextStroke: "2px #9286fa",
              textShadow: "3px 3px 0px #000000",
            }}
          >
            Core Projects & Hackathons
          </h2>

          <div className="flex flex-col gap-12">
            {coreProjects.map((project, i) => (
              <div key={i} className="flex flex-col">
                <div className="flex flex-col justify-between sm:flex-row sm:items-baseline">
                  <h3 className="text-2xl font-black uppercase text-white sm:text-3xl">
                    {project.role} ·{" "}
                    <span className="text-[#9286fa]">{project.title}</span>
                  </h3>
                  <span className="font-mono text-xs font-black uppercase text-gray-300">
                    {project.badge}
                  </span>
                </div>

                <p className="mt-4 text-lg font-bold leading-relaxed text-white">
                  {project.description}
                </p>

                <p className="mt-3 font-mono text-sm font-black text-[#9286fa]">
                  Technologies: {project.technologies}
                </p>

                {project.link !== undefined && (
                  <div className="mt-4">
                    <Link
                      href={project.link}
                      className="inline-flex items-center gap-2 font-mono text-sm font-black uppercase text-white hover:text-[#9286fa]"
                    >
                      <span>[ View Repository / Demo ]</span>
                      <span>→</span>
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER DIRECT LINKS */}
        <footer className="pt-12 text-center">
          <p className="font-mono text-sm font-bold uppercase tracking-widest text-gray-400">
            VINICIUS DA SILVA PONTUAL · SYSTEMS ENGINEERING & WEB3 ARCHITECTURE
          </p>
          <p className="mt-2 font-mono text-xs font-bold text-gray-500">
            Available for remote international contracts and high-performance
            consulting.
          </p>
        </footer>
      </div>
    </main>
  );
}
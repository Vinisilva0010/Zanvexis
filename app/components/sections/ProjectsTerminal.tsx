import Link from "next/link";
import Image from "next/image";

// Live projects: Veymark and Agent Orchestrator first, then the deployed assets
const PROJECTS = [
  {
    id: "10",
    name: "Veymark",
    desc: "Physical car parts verified by tapping your phone: an NFC chip on the part plus a passport on Solana. Three independent proofs, a 'could not verify' state instead of false accusations, and a live demo running on devnet.",
    link: "https://www.veymark.xyz/",
    image: "/images/veymark.png",
    width: 448,
    height: 557,
  },
  {
    id: "11",
    name: "Agent Orchestrator",
    desc: "Self-hosted Rust workspace for human-supervised AI agents: provider keys isolated in a gateway vault, spending limits reserved before each model call, human approval for irreversible tools, and a hash-chained audit log.",
    link: "https://github.com/Vinisilva0010/Agent-orchestration.",
    image: "/images/agent-orchestrator.png",
    width: 1200,
    height: 600,
  },
  {
    id: "06",
    name: "Industrial Energy Telemetry & Edge Acquisition Platform",
    desc: "Production-validated industrial energy acquisition platform integrating BACnet/IP, Modbus, MQTT edge gateways, real-time power factor analytics, and agentic AI anomaly diagnostics.",
    link: "/plataforma-industrial-dados-energeticos",
    image: "/service/pe1.png",
    width: 2048,
    height: 2048,
  },
  {
    id: "01",
    name: "STRATA",
    desc: "A Solana vault that replicates Brazilian FIDC tranche structure on-chain. 90 senior for capital preservation. 10 junior for first loss and excess yield. The waterfall logic is immutable — enforced by bytecode, not a fund manager.",
    link: "https://strata.zanvexis.com/",
    image: "/images/strata.png",
    width: 1129,
    height: 730,
  },
  {
    id: "07",
    name: "Cryptographic Telemetry Validation & Physical Data Trust Engine",
    desc: "A decentralized solution for validating and trusting physical data through cryptographic means, ensuring integrity and authenticity in industrial applications.",
    link: "/cryptographic-telemetry",
    image: "/service/pe2.png",
    width: 2752,
    height: 1536,
  },
  {
    id: "02",
    name: "SmartFlow",
    desc: "Automated smart money discovery for Solana. SmartFlow analyzes on-chain data to identify wallets that consistently buy tokens before they appear on trending lists, scores them by historical performance, and delivers real-time alerts when they make a new move.",
    link: "https://smartflow-one.vercel.app/",
    image: "/images/smart.png",
    width: 1888,
    height: 922,
  },
  {
    id: "08",
    name: "Smart Water Metering & Automated Allocation Platform",
    desc: "A cutting-edge solution for real-time water metering and automated allocation, leveraging IoT and blockchain technologies for efficient resource management.",
    link: "/smart-water-metering",
    image: "/service/pe3.png",
    width: 2752,
    height: 1536,
  },
  {
    id: "03",
    name: "Solana flash loan",
    desc: "Production‑grade Solana flash loan bot that executes atomic arbitrage between MarginFi V2, Raydium AMM V4, and Orca Whirlpool in a single transaction. The entire lifecycle — borrow, route through DEXes, repay, and profit check — is enforced on‑chain by an Anchor program.",
    link: "https://github.com/Vinisilva0010/bot-flash-loan.git",
    image: "/images/flash.png",
    width: 1392,
    height: 752,
  },
  {
    id: "09",
    name: "Circular Economy, Smart Waste Bins & E-Waste Traceability",
    desc: "Enterprise circular economy and reverse logistics platform integrating intelligent waste receptacles, optical computer vision sorting, digital product passports (DPPs), decentralized identity (DIDs), and blockchain chain of custody.",
    link: "/circular-economy",
    image: "/service/pe4.png",
    width: 2752,
    height: 1536,
  },
  {
    id: "04",
    name: "InvoiceChain",
    desc: "On-chain invoice system for freelancers. Create a payment link, share with your client, get paid in USDC via KIRAPAY — payment confirmed on Solana.",
    link: "https://invoicechain-chi.vercel.app/",
    image: "/images/invoice.png",
    width: 1877,
    height: 959,
  },
  {
    id: "05",
    name: "Kamino Finance",
    desc: "A Solana vault that deposits USDC into Kamino Lending and puts the yield to work on prediction markets. The Anchor program talks to Kamino's lending program directly, splitting deposits 80/20 between the lending reserve and a prediction PDA.",
    link: "https://kamino-predict.vercel.app/",
    image: "/images/kamino.png",
    width: 1435,
    height: 875,
  },
];

export default function ProjectsTerminal() {
  return (
    <section className="relative w-full bg-[#f9d3ea] py-24 border-b-[4px] md:border-b-[8px] border-support overflow-hidden z-20">
      {/* Soft blobs, Gemini Labs style */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#f7a8d8] opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[560px] h-[560px] rounded-full bg-[#f9b8e0] opacity-50 blur-3xl pointer-events-none" />

      {/* Moving title */}
      <div className="absolute top-10 left-0 w-full overflow-hidden opacity-10 pointer-events-none select-none">
        <div className="animate-marquee-title font-title text-[15vw] leading-none text-transparent whitespace-nowrap" style={{ WebkitTextStroke: '2px var(--color-support)' }}>
          <span>DEPLOYED_ASSETS // PRODUCTION_ENV // DEPLOYED_ASSETS // PRODUCTION_ENV // </span>
          <span>DEPLOYED_ASSETS // PRODUCTION_ENV // DEPLOYED_ASSETS // PRODUCTION_ENV // </span>
        </div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="mb-10">
          <span className="font-mono text-shock text-sm uppercase tracking-widest block mb-2">
            [ DIRECTORY ]
          </span>
          <h2 className="font-title text-5xl uppercase text-[#0e0d0d] m-0">
            Live Assets
          </h2>
          <p className="font-body text-[#625b68] text-lg leading-relaxed mt-4 max-w-2xl">
            Projects and systems running live.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((proj, idx) => (
            <article
              key={proj.id}
              className="animate-reveal-both group bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] flex flex-col"
              style={{ animationDelay: `${(idx % 3) * 100}ms` }}
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#f3e8f0]">
                <Image
                  src={proj.image}
                  alt={`${proj.name} project screenshot`}
                  width={proj.width}
                  height={proj.height}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3 p-6 flex-1">
                <span className="font-mono text-xs text-shock uppercase tracking-widest">
                  [ {proj.id} ]
                </span>
                <h3 className="font-title text-2xl uppercase text-[#0e0d0d] m-0 leading-tight">
                  {proj.name}
                </h3>
                <p className="font-body text-[#625b68] text-sm leading-relaxed m-0 flex-1">
                  {proj.desc}
                </p>
                <Link
                  href={proj.link}
                  className="font-mono text-sm text-[#0e0d0d] font-bold hover:text-shock transition-colors"
                >
                  Visit →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

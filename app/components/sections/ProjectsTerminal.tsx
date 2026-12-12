"use client";

import { useState, useEffect } from "react";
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detecta se é mobile para ativar o autoplay
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Lógica do Autoplay para Celular
  useEffect(() => {
    if (!isMobile) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 3000); // Roda a cada 3 segundos

    return () => clearInterval(interval);
  }, [isMobile]);

  return (
    <section className="relative w-full bg-base py-24 border-b-[4px] md:border-b-[8px] border-support overflow-hidden z-20">
      
      {/* TÍTULO EM MOVIMENTO CONTÍNUO (Esteira Brutalista) */}
      <div className="absolute top-10 left-0 w-full overflow-hidden opacity-10 pointer-events-none select-none">
        <div className="animate-marquee-title font-title text-[15vw] leading-none text-transparent whitespace-nowrap" style={{ WebkitTextStroke: '2px var(--color-support)' }}>
          <span>DEPLOYED_ASSETS // PRODUCTION_ENV // DEPLOYED_ASSETS // PRODUCTION_ENV // </span>
          <span>DEPLOYED_ASSETS // PRODUCTION_ENV // DEPLOYED_ASSETS // PRODUCTION_ENV // </span>
        </div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-12 mt-12 md:mt-24 flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
        
        {/* LADO ESQUERDO: O MONITOR FÍSICO */}
        <div className="w-full lg:w-3/5 flex flex-col items-center lg:sticky lg:top-24 lg:self-start">
          {/* A Tela do Monitor */}
          <div className="relative w-full aspect-video border-[6px] border-support bg-identity shadow-hard p-2 md:p-4 transition-all duration-300">
            
            {/* Ruído da tela do monitor */}
            <div className="absolute inset-0 z-10 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-support) 1px, transparent 1px)', backgroundSize: '4px 4px' }}></div>
            
            <div className="relative w-full h-full bg-base border-2 border-support overflow-hidden">
              {PROJECTS.map((proj, idx) => (
                <div 
                  key={proj.id}
                  className={`absolute inset-0 bg-base transition-opacity duration-500 ease-in-out ${activeIndex === idx ? "opacity-100" : "opacity-0"}`}
                >
                  <Image
                    src={proj.image}
                    alt={`${proj.name} project screenshot`}
                    width={proj.width}
                    height={proj.height}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* LED de Status do Monitor */}
            <div className="absolute bottom-1 right-4 w-2 h-2 bg-shock animate-pulse"></div>
          </div>
          
          {/* A Base do Monitor */}
          <div className="w-1/3 h-8 border-x-[6px] border-support bg-identity"></div>
          <div className="w-1/2 h-4 border-[6px] border-support bg-base shadow-hard"></div>
        </div>

        {/* LADO DIREITO: LISTA DE PROJETOS TÁTICA */}
        <div className="w-full lg:w-2/5 flex flex-col gap-4 z-10">
          <div className="mb-6">
            <span className="font-mono text-shock text-sm uppercase tracking-widest block mb-2">
              [ DIRECTORY ]
            </span>
            <h2 className="font-title text-5xl uppercase text-text m-0">
              Live Assets
            </h2>
          </div>

          <div className="flex flex-col border-t-[4px] border-support pt-4">
            {PROJECTS.map((proj, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div 
                  key={proj.id}
                  onMouseEnter={() => !isMobile && setActiveIndex(idx)}
                  className={`group relative flex flex-col gap-2 p-4 border-b-2 border-support/30 transition-all duration-150 ${
                    isActive ? "bg-identity border-l-[6px] border-l-shock" : "bg-transparent border-l-[6px] border-l-transparent hover:bg-identity/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className={`font-mono text-xs ${isActive ? "text-shock" : "text-support"}`}>
                        {proj.id}
                      </span>
                      <h3 className={`font-title text-2xl uppercase m-0 ${isActive ? "text-text" : "text-support"}`}>
                        {proj.name}
                      </h3>
                    </div>
                    {/* Link só aparece/fica clicável no item ativo */}
                    <Link 
                      href={proj.link} 
                      className={`font-mono text-xs border border-support px-2 py-1 transition-all ${
                        isActive ? "opacity-100 hover:bg-shock hover:text-base hover:border-shock" : "opacity-0 pointer-events-none"
                      }`}
                    >
                      [ ACCESS ]
                    </Link>
                  </div>
                  
                  <div className={`overflow-hidden transition-all duration-300 ${isActive ? "max-h-[200px] opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                    <p className="font-body text-support text-sm leading-relaxed">
                      {proj.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
"use client";


import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";


const TARGET_TEXT = "ZANVEXIS";
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";


const LOG_DATA_1 = "IDENTITY_LAYER: VERIFIED // TELEMETRY_TRUST: ACTIVE // EDGE_NODES: SYNCED // AI_AGENTS: SUPERVISED // UPTIME: 99.98% // ";
const LOG_DATA_2 = "PROTOCOL: IOT_IIOT // DATA_INTEGRITY: TRUE // BLOCKCHAIN_LEDGER: SYNCED // ANOMALY_SCAN: LISTENING // SECURITY: ZERO_TRUST // ";


interface GuideItem {
  id?: number | string;
  title: string;
  slug: string;
  description: string;
  image: string;
}


const FEATURED_GUIDES: GuideItem[] = [
  {
    title: "Smart Contract & Full-Stack Crypto Security",
    description:
      "End-to-end security audits covering smart contracts, wallets, backend systems, frontend risks, and incident response — because a clean audit report means nothing if the rest of the stack is exposed.",
    image: "/service/im1.png",
    slug: "/services/crypto-security",
  },
  {
    title: "Enterprise Blockchain Infrastructure",
    description:
      "Design and deployment of permissioned and public blockchain systems for businesses, including custody architecture, on-chain governance, and integration with existing enterprise infrastructure.",
    image: "/service/im22.png",
    slug: "/services/enterprise-blockchain",
  },
  {
    title: "Agentic AI Development & Automation",
    description:
      "Autonomous AI agents built to operate real workflows — from trading logic to backend orchestration — designed with the same security discipline applied to on-chain systems.",
    image: "/service/im3.png",
    slug: "/services/agentic-ai",
  },
  {
    title: "DeFi Protocol Design & Programmable Economies",
    description:
      "Architecture and engineering for DeFi protocols, tokenomics, and programmable financial systems — built to withstand real attack surfaces, not just theoretical ones.",
    image: "/service/im4.png",
    slug: "/services/defi-protocols",
  },
];


const SECONDARY_GUIDES: GuideItem[] = [
  {
    id: 1,
    title: "Wallet & Treasury Security",
    description: "Multi-sig setup, signing policies, and key management to prevent treasury compromise.",
    image: "/service/im5.png",
    slug: "/services/wallet-treasury-security",
  },
  {
    id: 2,
    title: "Backend & CI/CD Hardening",
    description: "Securing deployment pipelines, secrets management, and backend authorization logic.",
    image: "/service/im6.png",
    slug: "/services/backend-security",
  },
  {
    id: 3,
    title: "Frontend & Domain Protection",
    description: "DNS, domain takeover prevention, and frontend integrity checks against silent hijacks.",
    image: "/service/im7.png",
    slug: "/services/frontend-domain-security",
  },
  {
    id: 4,
    title: "Monitoring & Incident Response",
    description: "Real-time alerting and response playbooks built before an incident happens, not after.",
    image: "/service/im8.png",
    slug: "/services/incident-response",
  },
  {
    id: 5,
    title: "Smart Contract Audits",
    description: "Manual and automated review of contract logic, access control, and upgrade paths.",
    image: "/service/im9.png",
    slug: "/services/smart-contract-audits",
  },
  {
    id: 6,
    title: "Trading Bot Development",
    description: "Low-latency algorithmic trading systems built for Solana and other high-throughput chains.",
    image: "/service/im10.png",
    slug: "/services/trading-bots",
  },
];


export default function HeroSection() {
  const [displayText, setDisplayText] = useState("");
  const [isDecoded, setIsDecoded] = useState(false);
  const [activePulseIndex, setActivePulseIndex] = useState(0);
  const [centerCarouselIndex, setCenterCarouselIndex] = useState(0);


  const carouselRef = useRef<HTMLDivElement>(null);


  // Animacao de decodificacao do nome ZANVEXIS
  useEffect(() => {
    let iteration = 0;
    let interval: NodeJS.Timeout;


    const startAnimation = () => {
      clearInterval(interval);
      interval = setInterval(() => {
        setDisplayText((prev) =>
          TARGET_TEXT.split("")
            .map((letter, index) => {
              if (index < iteration) {
                return TARGET_TEXT[index];
              }
              return LETTERS[Math.floor(Math.random() * LETTERS.length)];
            })
            .join("")
        );


        if (iteration >= TARGET_TEXT.length) {
          clearInterval(interval);
          setIsDecoded(true);
        }
        iteration += 1 / 3;
      }, 50);
    };


    setTimeout(startAnimation, 300);


    return () => clearInterval(interval);
  }, []);


  // Loop de pulso para os cards principais
  useEffect(() => {
    const pulseTimer = setInterval(() => {
      setActivePulseIndex((prev) => (prev + 1) % 4);
    }, 2500);


    return () => clearInterval(pulseTimer);
  }, []);


  // Loop continuo do carrossel inferior
  useEffect(() => {
    const carouselTimer = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        const cardWidth = 360;


        let nextScroll = scrollLeft + cardWidth;
        if (nextScroll >= scrollWidth - clientWidth) {
          nextScroll = 0;
        }


        carouselRef.current.scrollTo({
          left: nextScroll,
          behavior: "smooth",
        });
      }
    }, 3000);


    return () => clearInterval(carouselTimer);
  }, []);


  return (
    <section className="relative w-full bg-base overflow-hidden border-b-[4px] md:border-b-[8px] border-support selection:bg-shock selection:text-base text-text">
      {/* Overlays visuais */}
      <div className="noise-overlay"></div>
      <div className="vignette-overlay"></div>
      <div className="scan-line"></div>


      {/* Grid estrutural */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-[5%] md:left-[10%] w-[2px] h-full bg-identity opacity-30"></div>
        <div className="absolute top-0 right-[5%] md:right-[10%] w-[2px] h-full bg-identity opacity-30"></div>
        <div className="absolute top-[12%] left-0 w-full h-[2px] bg-identity opacity-30"></div>
        <div className="absolute top-[48%] left-0 w-full h-[2px] bg-identity opacity-30"></div>
        <div className="absolute top-[82%] left-0 w-full h-[2px] bg-identity opacity-30"></div>
      </div>


      {/* Streams de dados semanticos */}
      <div className="absolute inset-0 z-0 pointer-events-none flex flex-col justify-between py-12 opacity-25 font-mono text-[8px] md:text-[10px] text-support">
        <div className="w-full overflow-hidden absolute top-[8%]">
          <div className="animate-marquee-left">
            {Array(3).fill(LOG_DATA_1).join("")}
          </div>
        </div>
        <div className="w-full overflow-hidden absolute top-[52%]">
          <div className="animate-marquee-right">
            {Array(3).fill(LOG_DATA_2).join("")}
          </div>
        </div>
      </div>


      {/* Dobra 1: Titulo principal */}
      <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center">
        
       {/* Tunel de fundo — Seventh Arc otimizado */}
<div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
  <svg
    aria-hidden="true"
    className="animate-zoom-void absolute left-1/2 top-1/2 h-[68vh] w-[68vh] min-h-[380px] min-w-[380px] -translate-x-1/2 -translate-y-1/2 opacity-[0.22] will-change-transform motion-reduce:animate-none"
    viewBox="0 0 600 600"
    fill="none"
  >
    <path
      d="M122 350C104 231 176 119 287 108C394 96 470 171 455 270C444 345 384 406 296 419"
      stroke="var(--color-support)"
      strokeWidth="29"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <path
      d="M150 180H421L190 417H463"
      stroke="var(--color-support)"
      strokeWidth="29"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <path
      d="M183 200H393L215 384H429"
      stroke="var(--color-base)"
      strokeWidth="27"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <path
      d="M125 351L151 378M432 386H465"
      stroke="var(--color-shock)"
      strokeWidth="13"
      strokeLinecap="round"
    />

    <circle
      cx="288"
      cy="280"
      r="18"
      fill="var(--color-identity)"
      stroke="var(--color-support)"
      strokeWidth="9"
    />
  </svg>
</div>
        


        {/* Imagens Flutuantes (Extra Grandes) */}
        <div
          className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-1000 ${
            isDecoded ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Imagem 1: Superior Direita */}
          <div
            className="absolute -top-[2%] -right-[2%] md:top-[4%] md:right-[2%] lg:top-[6%] lg:right-[4%] animate-float-brutal"
            style={{ "--rotation": "6deg", animationDelay: "0s" } as React.CSSProperties}
          >
            
          </div>


        
        </div>


        {/* Titulo animado */}
        <div
          className={`z-20 flex w-full justify-center px-2 md:px-4 cursor-crosshair transition-transform duration-300 ${
            isDecoded ? "animate-pulse-mechanical" : ""
          }`}
        >
          <h1
            aria-label="Zanvexis"
            className={`hover-glitch font-title font-black text-[clamp(2.5rem,14vw,22rem)] whitespace-nowrap leading-[0.8] tracking-tight md:tracking-tighter uppercase m-0 transition-all duration-700 text-center ${
              isDecoded ? "text-[#f7f3f1]" : "text-transparent"
            }`}
            style={{
              WebkitTextStroke: isDecoded ? "3px #8e8ef7" : "3px #8e8ef7",
              textShadow: isDecoded
                ? "8px 8px 0px #8e8ef7, 14px 14px 0px #000000"
                : "none",
            }}
          >
            {/* Server HTML always carries the brand name; the scramble only runs client-side. */}
            {displayText || TARGET_TEXT}
          </h1>
        </div>


        {/* Tagline: what Zanvexis does, shown once the title decodes */}
        <p
          className={`relative z-20 mt-6 max-w-3xl px-4 text-center font-mono text-sm md:text-base font-bold uppercase tracking-widest text-[#f7f3f1] transition-opacity duration-1000 ${
            isDecoded ? "opacity-100" : "opacity-0"
          }`}
        >
          Crypto security, trading bots &amp; AI automation
        </p>

        {/* Rotulo tecnico */}
        <div
          className={`absolute top-4 left-4 md:top-12 md:left-12 font-mono text-[8px] md:text-xs text-[#f7f3f1] uppercase tracking-widest transition-opacity duration-1000 ${
            isDecoded ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-[#8e8ef7] font-black">[ STATUS: PHYSICAL-TO-DIGITAL TRUST ]</span><br />
          <span className="font-bold">[ SECURE CONNECTION ]</span>
        </div>


        {/* Indicador de scroll */}
        <div
          className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4 transition-all duration-1000 ${
            isDecoded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="font-mono text-[9px] md:text-xs text-[#f7f3f1] font-bold uppercase tracking-widest">
            Initiate Sequence
          </span>
          <div className="w-1.5 h-12 md:h-20 bg-[#8e8ef7] border-x-2 border-t-2 border-black shadow-[2px_2px_0px_#000]"></div>
        </div>
      </div>









      {/* Dobra 2: 4 Guias Principais */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 -mt-12 md:-mt-24 pb-20 flex flex-col gap-12">
        <header className="flex flex-col gap-4 max-w-4xl">
          <h2
            className="font-title text-5xl sm:text-7xl font-black uppercase text-white tracking-tight leading-none"
            style={{ WebkitTextStroke: "2px #f84a1a" }}
          >
            SERVICES
          </h2>
          <p
            className="font-sans text-lg sm:text-2xl font-black text-white leading-snug"
            style={{ WebkitTextStroke: "0.5px #9286fa" }}
          >
             Zanvexis builds and secures the full stack behind crypto, blockchain, and
      AI-driven systems — from smart contracts and wallet infrastructure to
      backend security, agentic automation, and DeFi protocol design.
          </p>
        </header>


        {/* Grid de 4 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Coluna esquerda */}
          <div className="flex flex-col gap-12 md:gap-16">
            {FEATURED_GUIDES.slice(0, 2).map((guide: GuideItem, idx: number) => (
              <article key={guide.slug} className="group flex flex-col gap-4">
                <div className="relative w-full h-[400px] sm:h-[500px] rounded-2xl overflow-hidden border-[6px] border-[#9286fa] shadow-[0_0_30px_rgba(146,134,250,0.6)] hover:border-[#f84a1a] hover:shadow-[0_0_40px_rgba(248,74,26,0.8)] transition-all duration-300">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Link href={guide.slug}>
                    <h3
                      className="font-title text-3xl sm:text-4xl font-black text-white uppercase leading-tight hover:text-shock transition-colors"
                      style={{ WebkitTextStroke: "1px #f84a1a" }}
                    >
                      {guide.title}
                    </h3>
                  </Link>
                  <p
                    className="font-sans text-lg sm:text-xl font-black text-white leading-snug"
                    style={{ WebkitTextStroke: "0.5px #f84a1a" }}
                  >
                    {guide.description}
                  </p>
                </div>
              </article>
            ))}
          </div>


          {/* Coluna direita (deslocada) */}
          <div className="flex flex-col gap-12 md:gap-16 md:translate-y-16">
            {FEATURED_GUIDES.slice(2, 4).map((guide: GuideItem, idx: number) => (
              <article key={guide.slug} className="group flex flex-col gap-4">
                <div className="relative w-full h-[400px] sm:h-[500px] rounded-2xl overflow-hidden border-[6px] border-[#9286fa] shadow-[0_0_30px_rgba(146,134,250,0.6)] hover:border-[#f84a1a] hover:shadow-[0_0_40px_rgba(248,74,26,0.8)] transition-all duration-300">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Link href={guide.slug}>
                    <h3
                      className="font-title text-3xl sm:text-4xl font-black text-white uppercase leading-tight hover:text-shock transition-colors"
                      style={{ WebkitTextStroke: "1px #f84a1a" }}
                    >
                      {guide.title}
                    </h3>
                  </Link>
                  <p
                    className="font-sans text-lg sm:text-xl font-black text-white leading-snug"
                    style={{ WebkitTextStroke: "0.5px #f84a1a" }}
                  >
                    {guide.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>


      {/* Dobra 3: Esteira com topicos secundarios */}
      <div className="relative z-20 w-full py-16 border-t-4 border-[#f84a1a] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-10 flex flex-col gap-3">
          <h3
            className="font-title text-4xl sm:text-5xl font-black text-white uppercase tracking-tight"
            style={{ WebkitTextStroke: "1.5px #f84a1a" }}
          >
            MORE SERVICES
          </h3>
          <p
            className="font-sans text-lg sm:text-xl font-black leading-snug max-w-2xl text-white"
            style={{ WebkitTextStroke: "0.5px #000000" }}
          >
            Additional layers of the same full-stack discipline — wallets, backend,
      monitoring, and protocol engineering that keep the core services secure.
          </p>
        </div>


        <div className="relative w-full group">
          <div className="flex w-max gap-16 sm:gap-20 animate-marquee group-hover:[animation-play-state:paused] px-6">
            {[...SECONDARY_GUIDES, ...SECONDARY_GUIDES].map((item: GuideItem, index: number) => {
              // Second copy only exists to loop the marquee: keep it out of the outline, tab order and a11y tree.
              const isClone = index >= SECONDARY_GUIDES.length;
              const CardHeading = isClone ? "p" : "h4";
              return (
              <Link
                key={`${item.id}-${index}`}
                href={item.slug}
                aria-hidden={isClone || undefined}
                tabIndex={isClone ? -1 : undefined}
                className="flex flex-col items-center gap-4 w-[200px] sm:w-[240px] flex-shrink-0 group/card"
              >
                {/* CARD REDONDO */}
                <div className="relative w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] rounded-full overflow-hidden border-[6px] border-white shadow-[0_0_25px_rgba(248,74,26,0.6)] group-hover/card:border-[#f84a1a] group-hover/card:shadow-[0_0_35px_rgba(248,74,26,0.9)] transition-all duration-300">
                  <Image
                    src={item.image}
                    alt={isClone ? "" : item.title}
                    fill
                    sizes="220px"
                    className="object-cover group-hover/card:scale-110 transition-transform duration-300"
                  />
                </div>


                {/* TEXTO DO CARD */}
                <div className="flex flex-col items-center text-center gap-2">
                  <CardHeading
                    className="font-title text-lg sm:text-xl font-black text-white uppercase leading-tight group-hover/card:text-shock transition-colors"
                    style={{ WebkitTextStroke: "1px #f84a1a" }}
                  >
                    {item.title}
                  </CardHeading>
                  <p
                    className="font-sans text-xs sm:text-sm font-black text-white leading-snug"
                    style={{ WebkitTextStroke: "0.4px #f84a1a" }}
                  >
                    {item.description}
                  </p>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
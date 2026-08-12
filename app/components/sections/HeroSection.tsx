"use client";

import { useEffect, useState } from "react";

const TARGET_TEXT = "ZANVEXIS";
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

const LOG_DATA_1 = "IDENTITY_LAYER: VERIFIED // TELEMETRY_TRUST: ACTIVE // EDGE_NODES: SYNCED // AI_AGENTS: SUPERVISED // UPTIME: 99.98% // ";
const LOG_DATA_2 = "PROTOCOL: IOT_IIOT // DATA_INTEGRITY: TRUE // BLOCKCHAIN_LEDGER: SYNCED // ANOMALY_SCAN: LISTENING // SECURITY: ZERO_TRUST // ";

export default function HeroSection() {
  const [displayText, setDisplayText] = useState("");
  const [isDecoded, setIsDecoded] = useState(false);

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

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center bg-base overflow-hidden border-b-[4px] md:border-b-[8px] border-support selection:bg-shock selection:text-base">

      {/* TEXTURA DE RUÍDO */}
      <div className="noise-overlay"></div>

      {/* VINHETA ESCURA */}
      <div className="vignette-overlay"></div>

      {/* TÚNEL 3D (Zs vindo do infinito) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="animate-zoom-void font-title text-transparent leading-none"
          style={{ WebkitTextStroke: '2px var(--color-support)', fontSize: '25vh' }}
        >
          Z
        </div>
        <div
          className="animate-zoom-void zoom-delay font-title text-transparent leading-none"
          style={{ WebkitTextStroke: '2px var(--color-support)', fontSize: '25vh' }}
        >
          Z
        </div>
      </div>

      {/* SCANNER LINE */}
      <div className="scan-line"></div>

      {/* BACKGROUND: Brutalist Grid Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-[5%] md:left-[15%] w-[2px] h-full bg-identity opacity-40"></div>
        <div className="absolute top-0 right-[5%] md:right-[25%] w-[2px] h-full bg-identity opacity-40"></div>
        <div className="absolute top-[15%] md:top-[25%] left-0 w-full h-[2px] bg-identity opacity-40"></div>
        <div className="absolute top-[85%] md:top-[80%] left-0 w-full h-[2px] bg-identity opacity-40"></div>
      </div>

      {/* BACKGROUND: Raw Data Streams */}
      <div className="absolute inset-0 z-0 pointer-events-none flex flex-col justify-between py-12 opacity-20 font-mono text-[8px] md:text-[10px] text-support">
        <div className="w-full overflow-hidden absolute top-[13%] md:top-[23%]">
          <div className="animate-marquee-left">
            {Array(10).fill(LOG_DATA_1).join("")}
          </div>
        </div>
        <div className="w-full overflow-hidden absolute top-[87%] md:top-[81%]">
          <div className="animate-marquee-right">
            {Array(10).fill(LOG_DATA_2).join("")}
          </div>
        </div>
      </div>

      {/* FLOATING TECH BADGES */}
      <div className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-1000 ${isDecoded ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute top-[8%] right-[2%] md:top-[18%] md:right-[10%] animate-float-brutal scale-75 md:scale-100" style={{ '--rotation': '4deg', animationDelay: '0s' } as React.CSSProperties}>
          <div className="bg-base border-2 border-support px-2 md:px-3 py-1 font-mono text-[10px] md:text-xs text-support shadow-hard">
            [ IOT // IIOT // EDGE_AI ]
          </div>
        </div>
        <div className="absolute bottom-[18%] left-[2%] md:bottom-[28%] md:left-[8%] animate-float-brutal scale-75 md:scale-100" style={{ '--rotation': '-3deg', animationDelay: '1s' } as React.CSSProperties}>
          <div className="bg-base border-2 border-support px-2 md:px-3 py-1 font-mono text-[10px] md:text-xs text-shock shadow-hard">
            [ DIGITAL_IDENTITY :: TRUST ]
          </div>
        </div>
        <div className="absolute top-[70%] right-[2%] md:top-[65%] md:right-[18%] animate-float-brutal scale-75 md:scale-100" style={{ '--rotation': '2deg', animationDelay: '2s' } as React.CSSProperties}>
          <div className="bg-identity border-2 border-support px-2 md:px-3 py-1 font-mono text-[10px] md:text-xs text-text shadow-hard">
            [ AGENTIC_AI // BLOCKCHAIN ]
          </div>
        </div>
      </div>

      {/* O NOME COLOSSAL */}
      <div className={`z-20 flex w-full justify-center px-2 md:px-4 cursor-crosshair transition-transform duration-300 ${isDecoded ? "animate-pulse-mechanical" : ""}`}>
        <h1
          className={`hover-glitch font-title text-[clamp(2.5rem,14vw,22rem)] whitespace-nowrap leading-[0.8] tracking-tight md:tracking-tighter uppercase m-0 transition-all duration-700 text-center ${
            isDecoded ? "text-text" : "text-shock"
          }`}
          style={{
            textShadow: isDecoded ? "6px 6px 0px var(--color-shock)" : "none",
            WebkitTextStroke: isDecoded ? "none" : "2px var(--color-shock)"
          }}
        >
          {displayText}
        </h1>
      </div>

      {/* RÓTULO TÉCNICO */}
      <div
        className={`absolute top-4 left-4 md:top-12 md:left-12 font-mono text-[8px] md:text-xs text-support uppercase tracking-widest transition-opacity duration-1000 ${
          isDecoded ? "opacity-100" : "opacity-0"
        }`}
      >
        [ STATUS: PHYSICAL-TO-DIGITAL TRUST ]<br/>
        [ SECURE CONNECTION ]
      </div>

      {/* INDICADOR FÍSICO DE SCROLL */}
      <div
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 md:gap-4 transition-all duration-1000 ${
          isDecoded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <span className="font-mono text-[8px] md:text-xs text-support uppercase tracking-widest">
          Initiate Sequence
        </span>
        <div className="w-1 h-12 md:h-24 bg-shock border-x-2 border-t-2 border-support"></div>
      </div>

    </section>
  );
}
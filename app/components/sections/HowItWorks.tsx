"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/*
 * Seção "Como funciona a contratação" no padrão dos cards da Phantom
 * (cards grandes coloridos, visual próprio dentro do card, chips
 * flutuantes, movimento ao passar/arrastar), adaptado à Zanvexis.
 * Cada etapa tem desenho que explica a fase sem precisar ler:
 * mensagem enviada, documento de escopo/preço, entrega com chave.
 * Sem marca, texto ou assets da Phantom.
 */
const STEPS = [
  {
    id: "01",
    title: "You send the proposal",
    desc: "Tell us what you need through the contact page. Every message gets a reply within 24 hours.",
    bg: "linear-gradient(160deg,#b7aefc 0%,#9286fa 55%,#6f5fe8 100%)",
    text: "#171233",
    sub: "rgba(23,18,51,0.8)",
    chipBg: "#171233",
    chipText: "#cfc8ff",
    panel: "rgba(23,18,51,0.14)",
    ring: "rgba(23,18,51,0.35)",
    chips: ["Your proposal", "Reply within 24 hours"],
  },
  {
    id: "02",
    title: "Scope and fixed price",
    desc: "We agree on scope, timeline and a fixed price in writing before any work starts. No hourly billing, no open-ended meter.",
    bg: "linear-gradient(160deg,#f7f3f1 0%,#ece5df 60%,#ddd2c8 100%)",
    text: "#1c1410",
    sub: "rgba(28,20,16,0.78)",
    chipBg: "#f84a1a",
    chipText: "#fff4ec",
    panel: "rgba(28,20,16,0.08)",
    ring: "rgba(28,20,16,0.28)",
    chips: ["In writing", "No hourly billing"],
  },
  {
    id: "03",
    title: "Build and delivery",
    desc: "You follow progress as it is built. You receive the finished system with documentation, and the code is yours.",
    bg: "linear-gradient(160deg,#ff7a3c 0%,#f84a1a 55%,#c9330d 100%)",
    text: "#1a0d06",
    sub: "rgba(26,13,6,0.82)",
    chipBg: "#140b06",
    chipText: "#ffb287",
    panel: "rgba(26,13,6,0.14)",
    ring: "rgba(20,11,6,0.35)",
    chips: ["Documentation", "The code is yours"],
  },
] as const;

/* Desenhos de cada etapa: explicam a fase em 3 segundos, sem ler. */
function StepScene({ index }: { index: number }) {
  if (index === 0) {
    // Mensagem da proposta voando + resposta voltando
    return (
      <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
        <rect x="26" y="34" width="150" height="86" rx="20" fill="#171233" />
        <rect x="46" y="56" width="96" height="12" rx="6" fill="#cfc8ff" />
        <rect x="46" y="78" width="66" height="12" rx="6" fill="#9286fa" />
        <path d="M58 120l-8 26 34-20" fill="#171233" />
        <path d="M196 62c34-16 62-10 88 8" fill="none" stroke="#171233" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
        <path d="M292 52l-4 24-18-14z" fill="#f84a1a" />
        <rect x="176" y="104" width="118" height="58" rx="16" fill="#f7f3f1" />
        <circle cx="202" cy="133" r="13" fill="none" stroke="#f84a1a" strokeWidth="5" />
        <path d="M202 124v9l7 5" fill="none" stroke="#f84a1a" strokeWidth="5" strokeLinecap="round" />
        <rect x="226" y="122" width="50" height="10" rx="5" fill="#171233" />
        <rect x="226" y="140" width="34" height="10" rx="5" fill="#9286fa" />
      </svg>
    );
  }
  if (index === 1) {
    // Documento de escopo assinado + etiqueta de preço fixo
    return (
      <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
        <rect x="66" y="18" width="150" height="156" rx="14" fill="#ffffff" stroke="#1c1410" strokeWidth="4" />
        <rect x="88" y="40" width="78" height="13" rx="6" fill="#1c1410" />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x="88" y={68 + r * 26} width="18" height="18" rx="5" fill="none" stroke="#f84a1a" strokeWidth="4" />
            <path d={`M92 ${77 + r * 26}l4 4 7-8`} fill="none" stroke="#f84a1a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="116" y={73 + r * 26} width={72 - r * 14} height="10" rx="5" fill="#cbbcae" />
          </g>
        ))}
        <path d="M88 158c14-12 22 6 34-4s20 4 30-6" fill="none" stroke="#1c1410" strokeWidth="4" strokeLinecap="round" />
        <g transform="rotate(14 248 118)">
          <path d="M204 84h74l26 34-26 34h-74z" fill="#f84a1a" />
          <circle cx="222" cy="118" r="8" fill="#fff4ec" />
          <text x="240" y="130" fontFamily="monospace" fontWeight="900" fontSize="30" fill="#fff4ec">$</text>
        </g>
      </svg>
    );
  }
  // Sistema construído + chave entregue ao cliente
  return (
    <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
      <rect x="30" y="30" width="168" height="122" rx="16" fill="#140b06" />
      <circle cx="52" cy="52" r="6" fill="#ff7a3c" />
      <circle cx="72" cy="52" r="6" fill="#ffb287" />
      <circle cx="92" cy="52" r="6" fill="#f7f3f1" />
      <path d="M58 84l-16 18 16 18M92 84l16 18-16 18" fill="none" stroke="#ffb287" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="126" y="80" width="52" height="11" rx="5" fill="#f84a1a" />
      <rect x="126" y="102" width="38" height="11" rx="5" fill="#f7f3f1" />
      <rect x="52" y="128" width="120" height="10" rx="5" fill="#3a2418" />
      <rect x="52" y="128" width="120" height="10" rx="5" fill="#ffb287" />
      <g transform="rotate(-18 248 104)">
        <circle cx="222" cy="104" r="30" fill="none" stroke="#140b06" strokeWidth="13" />
        <path d="M244 122l44 44M272 150l16-16M258 136l14-14" fill="none" stroke="#140b06" strokeWidth="13" strokeLinecap="round" />
      </g>
      <circle cx="282" cy="44" r="22" fill="#140b06" />
      <path d="M271 44l8 8 15-16" fill="none" stroke="#ffb287" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startScroll: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const syncState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;
    let nearest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const d = Math.abs(card.offsetLeft - el.scrollLeft);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    setActive(nearest);
  }, []);

  useEffect(() => {
    syncState();
    window.addEventListener("resize", syncState);
    return () => window.removeEventListener("resize", syncState);
  }, [syncState]);

  const goTo = useCallback((index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[Math.max(0, Math.min(index, STEPS.length - 1))] as
      | HTMLElement
      | undefined;
    if (!card) return;
    setActive(Math.max(0, Math.min(index, STEPS.length - 1)));
    el.scrollTo({
      left: card.offsetLeft,
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = { startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    const el = trackRef.current;
    if (!drag || !el) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) drag.moved = true;
    if (drag.moved) el.scrollLeft = drag.startScroll - dx;
  };
  const endDrag = () => {
    if (dragRef.current?.moved) goTo(active);
    dragRef.current = null;
  };

  const onCardMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion()) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${(-y * 4).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
    card.style.setProperty("--par-x", `${(x * 14).toFixed(1)}px`);
    card.style.setProperty("--par-y", `${(y * 10).toFixed(1)}px`);
  };
  const onCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--par-x", "0px");
    card.style.setProperty("--par-y", "0px");
  };

  return (
    <section className="relative w-full bg-base py-24 md:py-32 px-4 md:px-12 border-b-[4px] md:border-b-[8px] border-support z-20">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <header className="flex flex-col gap-4 max-w-4xl">
          <span className="font-mono text-shock text-sm uppercase tracking-widest">
            [ HOW HIRING WORKS ]
          </span>
          <h2 className="font-title text-5xl sm:text-7xl uppercase text-text m-0 leading-[0.9]">
            From first message
            <br />
            to delivery
          </h2>
          <p className="font-body text-support text-lg leading-relaxed max-w-2xl">
            Three steps, agreed in writing before work starts. Built for
            founders of crypto protocols and DeFi teams, companies that need
            trading infrastructure, and teams that need AI agents with
            security built in.
          </p>
        </header>

        {/* Progresso 01 → 02 → 03 */}
        <div className="relative flex items-center" aria-hidden="false">
          <div className="absolute left-0 right-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/15" />
          <div
            className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#f84a1a] transition-all duration-500 motion-reduce:transition-none"
            style={{ width: `${(active / (STEPS.length - 1)) * 100}%` }}
          />
          <div className="relative flex w-full items-center justify-between">
            {STEPS.map((step, i) => (
              <button
                key={step.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to step ${i + 1}`}
                aria-current={active === i || undefined}
                className={`flex h-14 w-14 items-center justify-center rounded-full font-mono text-base font-black transition-all duration-300 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f84a1a] ${
                  active === i
                    ? "scale-110 bg-[#f84a1a] text-white shadow-[0_12px_30px_rgba(248,74,26,0.45)]"
                    : i < active
                      ? "bg-white text-[#140b06]"
                      : "border-2 border-white/30 bg-[#0e0d0d] text-white/70 hover:border-white/60 hover:text-white"
                }`}
              >
                {step.id}
              </button>
            ))}
          </div>
        </div>

        {/* Cards das etapas: carrossel no celular, lado a lado no desktop */}
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Hiring steps carousel"
          tabIndex={0}
          onScroll={syncState}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(active + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(active - 1);
            }
          }}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 pt-2 cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f84a1a] rounded-[28px] lg:overflow-visible lg:cursor-default"
        >
          {STEPS.map((step, i) => (
            <article
              key={step.id}
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${STEPS.length}`}
              onMouseMove={onCardMove}
              onMouseLeave={onCardLeave}
              onClick={() => goTo(i)}
              className="group snap-start shrink-0 basis-[84%] sm:basis-[56%] lg:basis-0 lg:flex-1 [perspective:1200px]"
            >
              <div
                className={`relative flex h-[500px] sm:h-[540px] flex-col overflow-hidden rounded-[28px] p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out motion-reduce:transition-none ${
                  active === i ? "ring-4 ring-white/70" : "opacity-90 lg:opacity-100"
                }`}
                style={{
                  background: step.bg,
                  color: step.text,
                  transform:
                    "rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg))",
                  transformStyle: "preserve-3d",
                }}
              >
                <span
                  className="font-mono text-sm font-black tracking-widest"
                  style={{ color: step.sub }}
                >
                  [ STEP {step.id} ]
                </span>
                <h3 className="mt-3 font-sans text-[30px] sm:text-[34px] font-black leading-[1.04] tracking-tight">
                  {step.title}
                </h3>
                <p
                  className="mt-3 text-[15px] sm:text-base font-semibold leading-snug"
                  style={{ color: step.sub }}
                >
                  {step.desc}
                </p>

                <div
                  className="relative mt-6 flex-1 overflow-hidden rounded-[20px]"
                  style={{
                    background: step.panel,
                    boxShadow: `inset 0 0 0 2px ${step.ring}`,
                  }}
                >
                  <div
                    className="absolute inset-2 transition-transform duration-300 ease-out motion-reduce:transition-none"
                    style={{
                      transform:
                        "translate(var(--par-x,0px), var(--par-y,0px)) scale(1.04)",
                    }}
                  >
                    <StepScene index={i} />
                  </div>
                  <div className="absolute inset-0 flex flex-wrap content-end items-end gap-2 p-4">
                    {step.chips.map((chip, ci) => (
                      <span
                        key={chip}
                        className="animate-float-brutal rounded-full px-3.5 py-1.5 font-sans text-[13px] font-extrabold shadow-lg motion-reduce:animate-none"
                        style={
                          {
                            background: step.chipBg,
                            color: step.chipText,
                            "--rotation": ci % 2 ? "2deg" : "-2deg",
                            animationDelay: `${ci * 0.45 + i * 0.2}s`,
                          } as React.CSSProperties
                        }
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full text-xl font-black transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    style={{ background: step.chipBg, color: step.chipText }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-7l7 7-7 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-6 border-t-[4px] border-support pt-8">
          <p className="font-body text-support text-base leading-relaxed max-w-3xl m-0">
            How we work: design before code. Every design goes through
            adversarial review, and decisions are recorded with versions. Your
            code and keys stay yours; NDA on request.
          </p>
          <a
            href="/contact"
            className="shrink-0 inline-flex items-center justify-center border-[4px] border-text bg-shock text-base px-8 py-4 font-mono text-sm font-bold uppercase shadow-[4px_4px_0px_#000] hover:bg-transparent hover:text-text transition-all"
          >
            Start a project →
          </a>
        </div>
      </div>
    </section>
  );
}

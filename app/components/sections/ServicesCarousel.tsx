"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export interface ServiceCard {
  title: string;
  description: string;
  image: string;
  slug: string;
}

/*
 * Carrossel de serviços inspirado no padrão dos cards da Phantom
 * (cards grandes lado a lado, cada um com cor e visual próprios,
 * movimento ao passar/arrastar), adaptado à identidade Zanvexis
 * preto/laranja/violeta. Sem marca, texto ou assets da Phantom.
 */
// Ordem acompanha FEATURED_GUIDES (demanda primeiro):
// IA agêntica, segurança, DeFi, infraestrutura empresarial.
const CARD_STYLES = [
  {
    // IA agêntica: osso/creme, como o card claro da referência
    bg: "linear-gradient(160deg,#f7f3f1 0%,#ece5df 60%,#ddd2c8 100%)",
    text: "#1c1410",
    sub: "rgba(28,20,16,0.75)",
    chipBg: "#f84a1a",
    chipText: "#fff4ec",
    ring: "rgba(28,20,16,0.28)",
    chips: ["AI agents", "Automation", "Trading logic"],
  },
  {
    // Segurança: laranja Zanvexis
    bg: "linear-gradient(160deg,#ff7a3c 0%,#f84a1a 55%,#c9330d 100%)",
    text: "#1a0d06",
    sub: "rgba(26,13,6,0.78)",
    chipBg: "#140b06",
    chipText: "#ffb287",
    ring: "rgba(20,11,6,0.35)",
    chips: ["Smart contracts", "Wallets", "Incident response"],
  },
  {
    // DeFi: preto Zanvexis com laranja
    bg: "linear-gradient(160deg,#241a16 0%,#120c0a 60%,#000000 100%)",
    text: "#f7f3f1",
    sub: "rgba(247,243,241,0.75)",
    chipBg: "#f84a1a",
    chipText: "#fff4ec",
    ring: "rgba(248,74,26,0.55)",
    chips: ["Tokenomics", "Attack surface", "DeFi"],
  },
  {
    // Infraestrutura: violeta já usado no site
    bg: "linear-gradient(160deg,#b7aefc 0%,#9286fa 55%,#6f5fe8 100%)",
    text: "#171233",
    sub: "rgba(23,18,51,0.78)",
    chipBg: "#171233",
    chipText: "#cfc8ff",
    ring: "rgba(23,18,51,0.35)",
    chips: ["Custody", "Governance", "Integration"],
  },
] as const;

export default function ServicesCarousel({ services }: { services: ServiceCard[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startScroll: number; moved: boolean } | null>(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const syncState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    let nearest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const d = Math.abs(card.offsetLeft - pad - el.scrollLeft);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    setActive(nearest);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    syncState();
    window.addEventListener("resize", syncState);
    return () => window.removeEventListener("resize", syncState);
  }, [syncState]);

  const goTo = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el) return;
      const card = el.children[Math.max(0, Math.min(index, services.length - 1))] as
        | HTMLElement
        | undefined;
      if (!card) return;
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      el.scrollTo({
        left: card.offsetLeft - pad,
        behavior: reducedMotion() ? "auto" : "smooth",
      });
    },
    [services.length]
  );

  const step = (dir: 1 | -1) => goTo(active + dir);

  // Arrastar com o mouse no desktop (toque já rola nativamente).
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
    if (dragRef.current?.moved) {
      // Reencaixa no card mais próximo ao soltar.
      goTo(active);
      // Evita que o clique pós-arrasto abra o link do card.
      const block = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
        window.removeEventListener("click", block, true);
      };
      window.addEventListener("click", block, true);
      setTimeout(() => window.removeEventListener("click", block, true), 150);
    }
    dragRef.current = null;
  };

  // Parallax leve do visual conforme o mouse sobre o card.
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
    <div className="relative">
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Services carousel"
        tabIndex={0}
        onScroll={syncState}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          }
        }}
        className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 pt-2 cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f84a1a] rounded-[28px]"
        style={{
          paddingLeft: "max(1rem, calc((100vw - 80rem) / 2 + 1.5rem))",
          paddingRight: "max(1rem, calc((100vw - 80rem) / 2 + 1.5rem))",
          scrollPaddingLeft: "max(1rem, calc((100vw - 80rem) / 2 + 1.5rem))",
        }}
      >
        {services.map((service, i) => {
          const s = CARD_STYLES[i % CARD_STYLES.length];
          return (
            <article
              key={service.slug}
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${services.length}`}
              onMouseMove={onCardMove}
              onMouseLeave={onCardLeave}
              className="group snap-start shrink-0 basis-[84%] sm:basis-[56%] lg:basis-[31.5%] [perspective:1200px]"
            >
              <div
                className="relative flex h-[520px] sm:h-[560px] flex-col overflow-hidden rounded-[28px] p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out motion-reduce:transition-none"
                style={{
                  background: s.bg,
                  color: s.text,
                  transform:
                    "rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg))",
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex items-center gap-3">
                    <span
                      className="font-mono text-sm font-black tracking-widest"
                      style={{ color: s.sub }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i === 0 && (
                      <span
                        className="rounded-full px-3 py-1 font-sans text-[12px] font-black uppercase tracking-wide"
                        style={{ background: s.chipBg, color: s.chipText }}
                      >
                        Most requested
                      </span>
                    )}
                  </span>
                  <Link
                    href={service.slug}
                    aria-label={service.title}
                    draggable={false}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl font-black transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
                    style={{ background: s.chipBg, color: s.chipText }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Link>
                </div>

                <Link href={service.slug} draggable={false} className="mt-3 block focus:outline-none focus-visible:underline">
                  <h3 className="font-sans text-[30px] sm:text-[34px] font-black leading-[1.04] tracking-tight">
                    {service.title}
                  </h3>
                </Link>
                <p
                  className="mt-3 text-[15px] sm:text-base font-semibold leading-snug"
                  style={{ color: s.sub }}
                >
                  {service.description}
                </p>

                {/* Visual do card com parallax e chips flutuantes */}
                <div
                  className="relative mt-6 flex-1 overflow-hidden rounded-[20px]"
                  style={{ boxShadow: `inset 0 0 0 2px ${s.ring}` }}
                >
                  <div
                    className="absolute -inset-4 transition-transform duration-300 ease-out motion-reduce:transition-none"
                    style={{
                      transform:
                        "translate(var(--par-x,0px), var(--par-y,0px)) scale(1.06)",
                    }}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 56vw, 32vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 flex flex-wrap content-end items-end gap-2 p-4">
                    {s.chips.map((chip, ci) => (
                      <span
                        key={chip}
                        className="animate-float-brutal rounded-full px-3.5 py-1.5 font-sans text-[13px] font-extrabold shadow-lg motion-reduce:animate-none"
                        style={
                          {
                            background: s.chipBg,
                            color: s.chipText,
                            "--rotation": ci % 2 ? "2deg" : "-2deg",
                            animationDelay: `${ci * 0.45}s`,
                          } as React.CSSProperties
                        }
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Indicadores + setas */}
      <div
        className="mt-4 flex items-center justify-between"
        style={{
          paddingLeft: "max(1rem, calc((100vw - 80rem) / 2 + 1.5rem))",
          paddingRight: "max(1rem, calc((100vw - 80rem) / 2 + 1.5rem))",
        }}
      >
        <div className="flex items-center gap-2">
          {services.map((service, i) => (
            <button
              key={service.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to service ${i + 1}`}
              aria-current={active === i || undefined}
              className={`h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f84a1a] ${
                active === i ? "w-9 bg-[#f84a1a]" : "w-2.5 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
          <span className="ml-3 font-mono text-xs font-bold tracking-widest text-white/60">
            {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!canPrev}
            aria-label="Previous service"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/25 text-xl font-black text-white transition-all duration-300 hover:border-[#f84a1a] hover:bg-[#f84a1a] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/25 disabled:hover:bg-transparent motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f84a1a]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12H5m6-7l-7 7 7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!canNext}
            aria-label="Next service"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/25 text-xl font-black text-white transition-all duration-300 hover:border-[#f84a1a] hover:bg-[#f84a1a] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/25 disabled:hover:bg-transparent motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f84a1a]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-7l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

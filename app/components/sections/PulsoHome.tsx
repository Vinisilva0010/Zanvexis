"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";

/*
 * Prévia do Pulso de Tendência na home, acima do FAQ.
 * A animação É a seção: gráfico desenhando candles em loop, médias se
 * formando, gatilho/stop/alvo aparecendo, sinal acendendo, aviso entrando
 * e o medidor de crash mexendo. Texto mínimo de propósito.
 * Desenho de exemplo rotulado: nenhum preço aqui é dado real.
 */
const copy = {
  en: {
    title: "Trend Pulse",
    phrase: "The chart marks it. You decide.",
    open: "Open Trend Pulse",
    example: "EXAMPLE",
    note: "Animated example. Real data lives inside the tool.",
    trigger: "Trigger",
    stop: "Stop",
    target: "Target",
    signal: "Signal",
    alert: "Alert",
    crash: "Crash",
  },
  pt: {
    title: "Pulso de Tendência",
    phrase: "O gráfico marca. Você decide.",
    open: "Abrir o Pulso",
    example: "EXEMPLO",
    note: "Exemplo animado. Dado real dentro da ferramenta.",
    trigger: "Gatilho",
    stop: "Stop",
    target: "Alvo",
    signal: "Sinal",
    alert: "Aviso",
    crash: "Crash",
  },
};

// Série do desenho: sobe, faz pullback até a média, retoma e rompe o gatilho.
const CLOSES = [
  34, 38, 36, 42, 47, 45, 51, 56, 53, 49, 46, 48, 52, 57, 55, 60,
  64, 62, 66, 71, 69, 74, 79, 84, 82, 88,
];
const LOOP = 9000; // ms por ciclo

function ema(values: number[], period: number) {
  const k = 2 / (period + 1);
  const out: number[] = [];
  let prev = values[0];
  values.forEach((v, i) => {
    prev = i === 0 ? v : v * k + prev * (1 - k);
    out.push(prev);
  });
  return out;
}
const EMA_FAST = ema(CLOSES, 5);
const EMA_SLOW = ema(CLOSES, 12);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const pop = (v: number) => {
  const t = clamp01(v);
  return t <= 0 ? 0 : 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
};

export default function PulsoHome() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const [now, setNow] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [mobile, setMobile] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const scrubRef = useRef<{ startX: number; startT: number } | null>(null);
  const offsetRef = useRef(0);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedRef.current) {
      setNow(LOOP * 0.82); // quadro final parado e legível
      return;
    }
    let raf = 0;
    let visible = false;
    let startedAt = 0;
    const mq = window.matchMedia("(max-width: 700px)");
    const onMq = () => setMobile(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !startedAt) startedAt = performance.now();
      },
      { threshold: 0.12 }
    );
    if (rootRef.current) io.observe(rootRef.current);
    const tick = (time: number) => {
      if (visible && startedAt && !scrubRef.current) {
        setNow(time - startedAt + offsetRef.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); mq.removeEventListener("change", onMq); };
  }, []);

  const phase = (now % LOOP) / LOOP; // 0..1
  // Candles surgem nos primeiros 55% do loop; o último fica "vivo" até o fim.
  const reveal = ease(phase / 0.55) * CLOSES.length;
  const shown = Math.min(CLOSES.length, Math.max(2, Math.floor(reveal)));
  const levelsIn = ease((phase - 0.42) / 0.14); // gatilho/stop/alvo
  const signalIn = pop((phase - 0.62) / 0.1); // sinal acende
  const alertIn = ease((phase - 0.7) / 0.1); // aviso entra
  const crashSwing = Math.sin(phase * Math.PI * 4) * (phase > 0.55 ? 1 : 0.35);
  const fadeOut = phase > 0.94 ? 1 - (phase - 0.94) / 0.06 : 1;

  const W = mobile ? 540 : 920;
  const H = mobile ? 600 : 500;
  const padR = mobile ? 104 : 118;
  const stepX = (W - padR - 30) / CLOSES.length;
  const y = (v: number) => H - 64 - ((v - 27) / 70) * (H - 140);
  const x = (i: number) => 34 + stepX * (i + 0.5);

  const linePoints = (series: number[]) =>
    series
      .slice(0, shown)
      .map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`)
      .join(" ");

  const lastClose = CLOSES[shown - 1];
  const liveWiggle = Math.sin(now / 160) * 1.6;
  const priceY = y(lastClose + liveWiggle);
  const triggerV = 68;
  const stopV = 52;
  const targetV = 90;

  const onPointerDown = (e: React.PointerEvent) => {
    if (reducedRef.current) return;
    scrubRef.current = { startX: e.clientX, startT: now };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setTilt({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 5,
      y: -((e.clientY - rect.top) / rect.height - 0.5) * 4,
    });
    if (scrubRef.current) {
      const scrubbed = scrubRef.current.startT + (e.clientX - scrubRef.current.startX) * 14;
      setNow(scrubbed);
      offsetRef.current = scrubbed - now;
    }
  };
  const endScrub = () => { scrubRef.current = null; };

  return (
    <section id="pulso" className="pulso-home" data-no-translate aria-label={t.title} ref={rootRef}>
      <style jsx global>{`
        .pulso-home{scroll-margin-top:132px;background:#0e0d0d;color:#fff;padding:72px 20px 80px;border-top:4px solid #f84a1a;overflow:hidden;font-family:var(--font-inter),sans-serif}
        .pulso-wrap{max-width:80rem;margin:auto}
        .pulso-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-wrap:wrap;margin-bottom:28px}
        .pulso-title{font-family:var(--font-anton),sans-serif;font-size:clamp(42px,6.5vw,84px);line-height:.95;text-transform:uppercase;margin:0}
        .pulso-title em{font-style:normal;color:#f84a1a}
        .pulso-phrase{font-size:clamp(19px,2.4vw,26px);font-weight:800;color:#f2ecec;margin:10px 0 0}
        .pulso-cta{display:inline-flex;align-items:center;gap:12px;background:#f84a1a;color:#140b06;font-weight:900;font-size:20px;padding:19px 32px;border-radius:999px;text-decoration:none;box-shadow:0 18px 44px rgba(248,74,26,.4);transition:transform .25s ease,background .25s ease;white-space:nowrap}
        .pulso-cta:hover{background:#ff7a3c;transform:translateY(-3px) scale(1.02)}
        .pulso-cta:focus-visible{outline:3px solid #fff;outline-offset:3px}
        .pulso-cta svg{transition:transform .25s ease}
        .pulso-cta:hover svg{transform:translateX(4px)}
        .pulso-stage{position:relative;border-radius:32px;padding:clamp(14px,2.4vw,28px);background:linear-gradient(150deg,#ff7a3c 0%,#f84a1a 42%,#c2410c 100%);box-shadow:0 36px 90px rgba(248,74,26,.28);cursor:grab;touch-action:pan-y;perspective:1200px}
        .pulso-stage:active{cursor:grabbing}
        .pulso-screen{position:relative;background:linear-gradient(170deg,#fff8f0,#ffe8d6);border-radius:24px;padding:clamp(10px,2vw,22px);box-shadow:inset 0 0 0 2px rgba(194,65,12,.3),0 24px 60px rgba(20,11,6,.35);transition:transform .3s ease-out;will-change:transform}
        .pulso-example{position:absolute;top:16px;left:16px;z-index:3;font:900 12px var(--font-fira-code),monospace;letter-spacing:.16em;background:#140b06;color:#ffb287;padding:7px 13px;border-radius:999px}
        .pulso-chip{position:absolute;z-index:3;display:inline-flex;align-items:center;gap:9px;background:#140b06;color:#fff4ec;font-weight:900;font-size:clamp(14px,1.8vw,18px);padding:11px 18px;border-radius:999px;box-shadow:0 16px 36px rgba(20,11,6,.4);pointer-events:none;white-space:nowrap}
        .pulso-chip i{width:11px;height:11px;border-radius:50%;background:#f84a1a;display:block;flex:none}
        .pulso-chip-signal{top:12%;right:4%}
        .pulso-chip-alert{top:27%;right:4%;background:#fff;color:#2b1608}
        .pulso-chip-alert i{background:#0e7a4d}
        .pulso-crash{position:absolute;z-index:3;left:4%;bottom:7%;background:#140b06;border-radius:20px;padding:12px 16px 8px;box-shadow:0 16px 36px rgba(20,11,6,.4);pointer-events:none;text-align:center}
        .pulso-crash b{display:block;color:#ffb287;font:900 12px var(--font-fira-code),monospace;letter-spacing:.18em;text-transform:uppercase;margin-top:2px}
        .pulso-note{margin:16px 4px 0;font-size:13.5px;font-weight:650;color:#a99e9e}
        @media(max-width:700px){
          .pulso-home{padding:52px 14px 60px}
          .pulso-head{flex-direction:column;align-items:stretch}
          .pulso-cta{justify-content:center;font-size:19px;padding:18px 24px}
          .pulso-chip-signal{top:11%;right:auto;left:4%}
          .pulso-chip-alert{top:20%;right:auto;left:4%}
          .pulso-crash{bottom:5%;padding:9px 12px 6px}
        }
        @media(prefers-reduced-motion:reduce){
          .pulso-screen,.pulso-cta,.pulso-cta svg{transition:none!important}
        }
      `}</style>

      <div className="pulso-wrap">
        <div className="pulso-head">
          <div>
            <h2 className="pulso-title">
              {lang === "pt" ? <>Pulso de <em>Tendência</em></> : <>Trend <em>Pulse</em></>}
            </h2>
            <p className="pulso-phrase">{t.phrase}</p>
          </div>
          <Link href="/pulso-tendencia" className="pulso-cta">
            {t.open}
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-7l7 7-7 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>

        <div
          className="pulso-stage"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endScrub}
          onPointerCancel={endScrub}
          onPointerLeave={() => { endScrub(); setTilt({ x: 0, y: 0 }); }}
        >
          <div
            className="pulso-screen"
            style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
          >
            <span className="pulso-example">{t.example}</span>

            <svg
              viewBox={`0 0 ${W} ${H}`}
              width="100%"
              role="img"
              aria-label={`${t.title} — ${t.example.toLowerCase()}`}
              style={{ display: "block", opacity: fadeOut }}
            >
              {/* grade */}
              {[36, 52, 68, 84].map((v) => (
                <line key={v} x1="24" x2={W - padR + 14} y1={y(v)} y2={y(v)} stroke="rgba(194,65,12,.16)" strokeWidth="1.6" />
              ))}

              {/* volume */}
              {CLOSES.slice(0, shown).map((c, i) => {
                const up = i === 0 || c >= CLOSES[i - 1];
                const h = 14 + Math.abs(c - (CLOSES[i - 1] ?? c)) * 5;
                return (
                  <rect key={`v${i}`} x={x(i) - stepX * 0.3} y={H - 14 - h} width={stepX * 0.6} height={h} rx="3"
                    fill={up ? "#0e7a4d" : "#c62f2f"} opacity="0.32" />
                );
              })}

              {/* médias se formando junto com os candles */}
              <polyline points={linePoints(EMA_SLOW)} fill="none" stroke="#a16207" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
              <polyline points={linePoints(EMA_FAST)} fill="none" stroke="#e85d04" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />

              {/* candles surgindo em sequência */}
              {CLOSES.slice(0, shown).map((c, i) => {
                const o = i === 0 ? c - 3 : CLOSES[i - 1];
                const isLast = i === shown - 1;
                const close = isLast ? c + liveWiggle : c;
                const up = close >= o;
                const color = up ? "#0e7a4d" : "#c62f2f";
                const grow = isLast ? clamp01(reveal - i + 0.35) : 1;
                const top = y(Math.max(o, close));
                const bottom = y(Math.min(o, close));
                return (
                  <g key={i} opacity={0.25 + 0.75 * grow}>
                    <line x1={x(i)} x2={x(i)} y1={y(Math.max(o, close) + 2.6)} y2={y(Math.min(o, close) - 2.6)} stroke={color} strokeWidth="3.2" />
                    <rect x={x(i) - stepX * 0.32} y={top} width={stepX * 0.64}
                      height={Math.max(10, (bottom - top) * grow)} rx="4" fill={color} />
                  </g>
                );
              })}

              {/* preço andando: ponto vivo com anéis */}
              <circle cx={x(shown - 1)} cy={priceY} r={10 + Math.sin(now / 220) * 3} fill="none" stroke="#f84a1a" strokeWidth="3" opacity="0.55" />
              <circle cx={x(shown - 1)} cy={priceY} r="7" fill="#f84a1a" stroke="#fff8f0" strokeWidth="3" />
              <line x1={x(shown - 1)} x2={W - padR + 14} y1={priceY} y2={priceY} stroke="#f84a1a" strokeWidth="2" strokeDasharray="3 7" opacity="0.7" />

              {/* gatilho / stop / alvo entrando no momento certo */}
              {[
                { v: targetV, label: t.target, color: "#0e7a4d" },
                { v: triggerV, label: t.trigger, color: "#c2410c" },
                { v: stopV, label: t.stop, color: "#c62f2f" },
              ].map((lv, idx) => {
                const inAt = ease((phase - 0.42 - idx * 0.05) / 0.12);
                if (inAt <= 0) return null;
                const x2 = 24 + (W - padR - 10) * inAt;
                return (
                  <g key={lv.label}>
                    <line x1="24" x2={x2} y1={y(lv.v)} y2={y(lv.v)} stroke={lv.color} strokeWidth="3"
                      strokeDasharray="9 8" strokeDashoffset={-now / 28} />
                    <g transform={`translate(${W - padR + 22} ${y(lv.v)}) scale(${pop(inAt)})`}>
                      <rect x="-46" y="-17" width="92" height="34" rx="17" fill={lv.color} />
                      <text y="6" textAnchor="middle" fontSize="16.5" fontWeight="900" fill="#fff">{lv.label}</text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* sinal acendendo */}
            <span
              className="pulso-chip pulso-chip-signal"
              style={{
                transform: `scale(${Math.max(0, signalIn)}) rotate(-3deg)`,
                opacity: signalIn > 0.05 ? 1 : 0,
                boxShadow: `0 0 0 ${6 + Math.sin(now / 200) * 4}px rgba(248,74,26,.35), 0 16px 36px rgba(20,11,6,.4)`,
              }}
            >
              <i style={{ opacity: 0.35 + 0.65 * Math.abs(Math.sin(now / 260)) }} />
              {t.signal}
            </span>

            {/* aviso entrando */}
            <span
              className="pulso-chip pulso-chip-alert"
              style={{
                transform: `translateX(${(1 - alertIn) * 130}%) rotate(2deg)`,
                opacity: alertIn,
              }}
            >
              <i />
              {t.alert}
            </span>

            {/* medidor de crash mexendo */}
            <span className="pulso-crash" aria-hidden="true">
              <svg width="86" height="48" viewBox="0 0 86 48">
                <path d="M8 44 A36 36 0 0 1 78 44" fill="none" stroke="#3a2a1c" strokeWidth="9" strokeLinecap="round" />
                <path d="M8 44 A36 36 0 0 1 43 8" fill="none" stroke="#0e7a4d" strokeWidth="9" strokeLinecap="round" />
                <path d="M60 15 A36 36 0 0 1 78 44" fill="none" stroke="#c62f2f" strokeWidth="9" strokeLinecap="round" />
                <g transform={`rotate(${-52 + crashSwing * 34 + levelsIn * 18} 43 44)`}>
                  <line x1="43" y1="44" x2="43" y2="16" stroke="#ffb287" strokeWidth="4.4" strokeLinecap="round" />
                </g>
                <circle cx="43" cy="44" r="6" fill="#ffb287" />
              </svg>
              <b>{t.crash}</b>
            </span>
          </div>
        </div>

        <p className="pulso-note">{t.note}</p>
      </div>
    </section>
  );
}

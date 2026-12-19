"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";

/*
 * Prévia do Pulso de Tendência na home, acima do FAQ.
 * Animação desenhada do que a pessoa encontra ao abrir /pulso-tendencia:
 * gráfico de candles com médias, gatilho/stop/alvo, sinais, avisos e crash.
 * É desenho de exemplo, rotulado como exemplo: nenhum preço aqui é dado real.
 */
const copy = {
  en: {
    kicker: "[ ZANVEXIS TOOL — FREE TO USE ]",
    title: "Trend Pulse",
    sub: "Our daily trend tool, open for anyone to use. It watches stocks and crypto, marks where a trend pullback can trigger, and shows the entry, stop and target before you decide anything.",
    bullets: [
      ["Signals", "Daily candidates with trigger, next-open limit, stop and target written on the chart."],
      ["Live chart", "Candles, volume, moving averages, liquidity and liquidation zones you can measure."],
      ["Alerts & crash", "Notices when something changes, plus a crash and capitulation gauge."],
    ],
    open: "Open Trend Pulse",
    note: "Drawing is an example. Real prices and signals live inside the tool. Crypto is observation only — nothing here is a promise of profit.",
    example: "EXAMPLE",
    trigger: "Trigger",
    stop: "Stop",
    target: "Target",
    signal: "Example signal",
    tabs: ["Chart", "Signals", "Alerts"],
    rows: [
      ["Daily signal", "trigger + stop + target"],
      ["Notices", "what changed today"],
      ["Crash gauge", "fear level, updated daily"],
    ],
  },
  pt: {
    kicker: "[ FERRAMENTA ZANVEXIS — GRÁTIS PARA USAR ]",
    title: "Pulso de Tendência",
    sub: "Nossa ferramenta diária de tendência, aberta para qualquer pessoa usar. Ela acompanha ações e cripto, marca onde um pullback de tendência pode disparar e mostra entrada, stop e alvo antes de você decidir qualquer coisa.",
    bullets: [
      ["Sinais", "Candidatos do dia com gatilho, limite na abertura seguinte, stop e alvo escritos no gráfico."],
      ["Gráfico ao vivo", "Candles, volume, médias móveis, liquidez e zonas de liquidação que dá para medir."],
      ["Avisos e crash", "Avisos quando algo muda, mais o medidor de crash e capitulação."],
    ],
    open: "Abrir o Pulso de Tendência",
    note: "O desenho é um exemplo. Preço e sinal de verdade ficam dentro da ferramenta. Cripto é só observação — nada aqui é promessa de lucro.",
    example: "EXEMPLO",
    trigger: "Gatilho",
    stop: "Stop",
    target: "Alvo",
    signal: "Sinal de exemplo",
    tabs: ["Gráfico", "Sinais", "Avisos"],
    rows: [
      ["Sinal do dia", "gatilho + stop + alvo"],
      ["Avisos", "o que mudou hoje"],
      ["Medidor de crash", "nível de medo, atualizado todo dia"],
    ],
  },
};

// Candles do desenho de exemplo: [abertura, fechamento, máxima, mínima] em % da altura.
const CANDLES: Array<[number, number, number, number]> = [
  [62, 58, 66, 54], [58, 63, 67, 55], [63, 60, 66, 56], [60, 66, 70, 58],
  [66, 71, 74, 63], [71, 68, 73, 64], [68, 64, 69, 60], [64, 61, 66, 57],
  [61, 65, 68, 59], [65, 70, 73, 62], [70, 76, 79, 68], [76, 82, 85, 73],
  [82, 79, 84, 75], [79, 84, 87, 77], [84, 90, 93, 82],
];

export default function PulsoHome() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const [tab, setTab] = useState(0);

  const W = 560;
  const H = 300;
  const y = (v: number) => H - (v / 100) * H;
  const stepX = (W - 104) / (CANDLES.length + 1);

  return (
    <section id="pulso" className="pulso-home" data-no-translate aria-label={t.title}>
      <style jsx global>{`
        .pulso-home{background:#0e0d0d;color:#fff;padding:80px 20px 88px;border-top:4px solid #f84a1a;position:relative;overflow:hidden;font-family:var(--font-inter),sans-serif}
        .pulso-wrap{max-width:80rem;margin:auto;display:grid;grid-template-columns:1fr 1.15fr;gap:48px;align-items:center;position:relative}
        @media(max-width:900px){.pulso-wrap{grid-template-columns:1fr;gap:36px}}
        .pulso-kicker{font:700 13px var(--font-fira-code),monospace;letter-spacing:.18em;color:#f84a1a}
        .pulso-title{font-family:var(--font-anton),sans-serif;font-size:clamp(44px,6vw,78px);line-height:.95;text-transform:uppercase;margin:12px 0;-webkit-text-stroke:1.5px #f84a1a;color:#fff}
        .pulso-sub{font-size:clamp(18px,2.2vw,23px);font-weight:700;line-height:1.4;color:#f2ecec;margin:0}
        .pulso-bullets{list-style:none;padding:0;margin:28px 0;display:flex;flex-direction:column;gap:16px}
        .pulso-bullets li{display:flex;gap:14px;align-items:flex-start}
        .pulso-bullets b{font-family:var(--font-anton),sans-serif;font-size:19px;text-transform:uppercase;color:#ffb287;min-width:128px;line-height:1.15}
        @media(max-width:560px){.pulso-bullets b{min-width:104px;font-size:17px}}
        .pulso-bullets span{font-weight:650;line-height:1.45;color:#ddd6d6}
        .pulso-cta{display:inline-flex;align-items:center;gap:12px;background:#f84a1a;color:#140b06;font-weight:900;font-size:19px;padding:18px 28px;border-radius:999px;text-decoration:none;box-shadow:0 18px 40px rgba(248,74,26,.35);transition:transform .25s ease,background .25s ease}
        .pulso-cta:hover{background:#ff7a3c;transform:translateY(-3px)}
        .pulso-cta:focus-visible{outline:3px solid #fff;outline-offset:3px}
        .pulso-note{margin:18px 0 0;font-size:14px;font-weight:650;line-height:1.5;color:#b9aeae;max-width:520px}
        .pulso-card{background:linear-gradient(165deg,#fff4ec 0%,#ffe8d6 60%,#ffd9bd 100%);color:#2b1608;border-radius:28px;padding:22px;box-shadow:0 30px 70px rgba(0,0,0,.5);transform:rotate(-1deg);transition:transform .35s ease}
        .pulso-card:hover{transform:rotate(0deg) translateY(-4px)}
        .pulso-card-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
        .pulso-dots{display:flex;gap:7px}
        .pulso-dots i{width:12px;height:12px;border-radius:50%;background:#f84a1a;display:block}
        .pulso-dots i:nth-child(2){background:#e85d04}.pulso-dots i:nth-child(3){background:#a16207}
        .pulso-example{font:900 12px var(--font-fira-code),monospace;letter-spacing:.16em;background:#140b06;color:#ffb287;padding:6px 12px;border-radius:999px}
        .pulso-chart{background:#fffaf4;border-radius:20px;padding:14px 10px 6px;box-shadow:inset 0 0 0 2px rgba(194,65,12,.25);position:relative}
        .pulso-tabs{display:flex;gap:8px;margin:16px 0 12px;flex-wrap:wrap}
        .pulso-tab{border:2px solid rgba(43,22,8,.35);background:transparent;color:#2b1608;font-weight:900;font-size:15px;padding:9px 18px;border-radius:999px;cursor:pointer;transition:all .25s ease}
        .pulso-tab[aria-pressed="true"]{background:#140b06;color:#ffb287;border-color:#140b06}
        .pulso-tab:focus-visible{outline:3px solid #c2410c;outline-offset:2px}
        .pulso-rows{display:flex;flex-direction:column;gap:9px}
        .pulso-row{display:flex;justify-content:space-between;gap:14px;background:rgba(255,255,255,.65);border-radius:14px;padding:12px 16px;font-weight:800;transition:all .3s ease;opacity:.55}
        .pulso-row.on{opacity:1;background:#140b06;color:#fff4ec;transform:translateX(6px)}
        .pulso-row small{font-weight:700;opacity:.75;text-align:right}
        .pulso-candle{transform-origin:center bottom;transform-box:fill-box;animation:pulsoCandle .7s cubic-bezier(.2,1.2,.3,1) both}
        @keyframes pulsoCandle{from{transform:scaleY(0);opacity:0}to{transform:scaleY(1);opacity:1}}
        .pulso-ema{stroke-dasharray:900;stroke-dashoffset:900;animation:pulsoDraw 2.6s ease forwards .4s}
        @keyframes pulsoDraw{to{stroke-dashoffset:0}}
        .pulso-level{stroke-dasharray:7 7;animation:pulsoDash 1.2s linear infinite}
        @keyframes pulsoDash{to{stroke-dashoffset:-28}}
        .pulso-chip{animation:pulsoFloat 3.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
        @keyframes pulsoFloat{50%{transform:translateY(-7px) rotate(-2deg)}}
        .pulso-blink{animation:pulsoBlink 1.5s ease-in-out infinite}
        @keyframes pulsoBlink{50%{opacity:.25}}
        @media(prefers-reduced-motion:reduce){
          .pulso-candle,.pulso-ema,.pulso-level,.pulso-chip,.pulso-blink{animation:none!important}
          .pulso-ema{stroke-dashoffset:0}
          .pulso-card,.pulso-cta,.pulso-row{transition:none!important}
        }
      `}</style>

      <div className="pulso-wrap">
        <div>
          <span className="pulso-kicker">{t.kicker}</span>
          <h2 className="pulso-title">{t.title}</h2>
          <p className="pulso-sub">{t.sub}</p>
          <ul className="pulso-bullets">
            {t.bullets.map(([name, desc]) => (
              <li key={name}>
                <b>{name}</b>
                <span>{desc}</span>
              </li>
            ))}
          </ul>
          <Link href="/pulso-tendencia" className="pulso-cta">
            {t.open}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-7l7 7-7 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
          <p className="pulso-note">{t.note}</p>
        </div>

        <div className="pulso-card">
          <div className="pulso-card-head">
            <span className="pulso-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="pulso-example">{t.example}</span>
          </div>

          <div className="pulso-chart">
            <svg viewBox={`0 0 ${W} ${H + 34}`} width="100%" role="img" aria-label={`${t.title} — ${t.example.toLowerCase()}`}>
              {/* níveis: alvo, gatilho, stop */}
              {[
                { v: 90, label: t.target, color: "#0e7a4d" },
                { v: 72, label: t.trigger, color: "#c2410c" },
                { v: 56, label: t.stop, color: "#c62f2f" },
              ].map((lv) => (
                <g key={lv.label}>
                  <line className="pulso-level" x1="8" x2={W - 92} y1={y(lv.v)} y2={y(lv.v)} stroke={lv.color} strokeWidth="2.4" />
                  <rect x={W - 88} y={y(lv.v) - 13} width="82" height="26" rx="13" fill={lv.color} />
                  <text x={W - 47} y={y(lv.v) + 5} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">{lv.label}</text>
                </g>
              ))}

              {/* médias móveis desenhando */}
              <path className="pulso-ema" d={`M ${stepX} ${y(57)} C ${W * 0.3} ${y(62)}, ${W * 0.45} ${y(58)}, ${W * 0.62} ${y(68)} S ${W * 0.9} ${y(84)}, ${W - 112} ${y(88)}`} fill="none" stroke="#e85d04" strokeWidth="4" strokeLinecap="round" />
              <path className="pulso-ema" d={`M ${stepX} ${y(52)} C ${W * 0.35} ${y(56)}, ${W * 0.6} ${y(60)}, ${W - 112} ${y(76)}`} fill="none" stroke="#a16207" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: "0.9s" }} />

              {/* candles */}
              {CANDLES.map(([o, c, hi, lo], i) => {
                const x = stepX * (i + 1);
                const up = c >= o;
                const color = up ? "#0e7a4d" : "#c62f2f";
                return (
                  <g key={i} className="pulso-candle" style={{ animationDelay: `${i * 0.09}s` }}>
                    <line x1={x} x2={x} y1={y(hi)} y2={y(lo)} stroke={color} strokeWidth="3" />
                    <rect x={x - 9} y={y(Math.max(o, c))} width="18" height={Math.max(6, Math.abs(y(o) - y(c)))} rx="3" fill={color} />
                    <rect x={x - 9} y={H + 8} width="18" height={up ? 20 : 12} rx="3" fill={color} opacity="0.35" />
                  </g>
                );
              })}

              {/* chip do sinal flutuando */}
              <g className="pulso-chip">
                <rect x={W * 0.36} y={y(97)} width="176" height="34" rx="17" fill="#140b06" />
                <circle className="pulso-blink" cx={W * 0.36 + 20} cy={y(97) + 17} r="6" fill="#f84a1a" />
                <text x={W * 0.36 + 36} y={y(97) + 23} fontSize="15" fontWeight="900" fill="#ffb287">{t.signal}</text>
              </g>
            </svg>
          </div>

          <div className="pulso-tabs" role="group" aria-label={t.title}>
            {t.tabs.map((name, i) => (
              <button
                key={name}
                type="button"
                className="pulso-tab"
                aria-pressed={tab === i}
                onClick={() => setTab(i)}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="pulso-rows">
            {t.rows.map(([name, desc], i) => (
              <div key={name} className={`pulso-row${tab === i ? " on" : ""}`}>
                <span>{name}</span>
                <small>{desc}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

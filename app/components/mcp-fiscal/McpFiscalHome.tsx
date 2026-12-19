"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";
import { SUMMARY, type Seal } from "./data";

const copy = {
  en: {
    kicker: "[ ZANVEXIS TOOL — UPDATED DAILY ]",
    title: "Use our MCP inspector",
    sub: "Before an AI agent touches money, see who holds the key. The MCP sits between the agent and the wallet — if it asks for a raw private key with no spend limit, the agent can drain the wallet alone.",
    steps: [
      ["1", "The agent asks", "It wants to swap, transfer, stake or pay through an MCP server."],
      ["2", "We inspect the gatekeeper", "Who holds the key, who signs, and is there a limit or human approval?"],
      ["3", "The seal shows the depth", "Guarded, elevated, high custody — or not inspected yet. Unknown is never safe."],
    ],
    agent: "AGENT", gate: "MCP GATEKEEPER", wallet: "WALLET", key: "WHO HOLDS THE KEY?",
    search: "Try it: search an inspected MCP…",
    total: "servers charted", inspected: "with evidence + seal", pending: "pending — custody unknown",
    guarded: "GUARDED", elevated: "ELEVATED", high: "HIGH CUSTODY", pendingSeal: "NOT INSPECTED",
    custody: "Custody", verdict: "Verdict", open: "Open the full MCP inspector", none: "No inspected server matches. The full chart has every server we found.",
    note: "Collected daily. Automated docs-evidence scan, not a code audit.",
  },
  pt: {
    kicker: "[ FERRAMENTA ZANVEXIS — ATUALIZADA TODO DIA ]",
    title: "Use nosso fiscalizador de MCP",
    sub: "Antes de um agente de IA tocar dinheiro, veja quem segura a chave. O MCP fica entre o agente e a carteira — se ele pede a chave privada bruta, sem limite de gasto, o agente pode esvaziar a carteira sozinho.",
    steps: [
      ["1", "O agente pede", "Ele quer trocar, transferir, fazer stake ou pagar por um servidor MCP."],
      ["2", "Fiscalizamos o porteiro", "Quem segura a chave, quem assina, existe limite ou aprovação humana?"],
      ["3", "O selo mostra a profundidade", "Guardado, elevado, custódia alta — ou ainda não inspecionado. Desconhecido nunca é seguro."],
    ],
    agent: "AGENTE", gate: "PORTEIRO MCP", wallet: "CARTEIRA", key: "QUEM SEGURA A CHAVE?",
    search: "Teste aqui: busque um MCP inspecionado…",
    total: "servidores na carta", inspected: "com evidência e selo", pending: "pendentes — custódia desconhecida",
    guarded: "GUARDADO", elevated: "ELEVADO", high: "CUSTÓDIA ALTA", pendingSeal: "NÃO INSPECIONADO",
    custody: "Custódia", verdict: "Veredito", open: "Abrir o fiscalizador completo", none: "Nenhum inspecionado bate com a busca. A carta completa tem todos que encontramos.",
    note: "Coletado todo dia. Varredura de evidência na documentação, não é auditoria de código.",
  },
};

export default function McpFiscalHome() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const coverage = SUMMARY.coverage;
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(SUMMARY.featuredRecords[0]?.id || "");
  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return SUMMARY.featuredRecords.filter((r) =>
      !needle || `${r.name} ${r.maker || ""} ${r.networks.join(" ")}`.toLowerCase().includes(needle));
  }, [query]);
  const selected = SUMMARY.featuredRecords.find((r) => r.id === selectedId) || rows[0] || SUMMARY.featuredRecords[0];
  const sealLabel = (s: Seal) => (s === "pending" ? t.pendingSeal : t[s]);
  const depth = selected?.inspection?.depth ?? (selected?.seal === "high" ? 86 : selected?.seal === "elevated" ? 54 : selected?.seal === "guarded" ? 18 : 68);
  const locale = lang === "pt" ? "pt-BR" : "en-US";

  return (
    <section className="mcp-home" data-no-translate aria-label={t.title}>
      <style jsx global>{`
        .mcp-home{background:#0e0d0d;color:#fff;padding:72px 20px 80px;border-top:4px solid #f84a1a;position:relative;overflow:hidden;font-family:var(--font-inter),sans-serif}
        .mcp-home-wrap{max-width:80rem;margin:auto;position:relative}
        .mcp-home-kicker{font:700 13px var(--font-fira-code),monospace;letter-spacing:.18em;color:#f84a1a}
        .mcp-home-title{font-family:var(--font-anton),sans-serif;font-size:clamp(42px,6vw,76px);line-height:.95;text-transform:uppercase;margin:12px 0;-webkit-text-stroke:1.5px #f84a1a;color:#fff}
        .mcp-home-sub{font-size:clamp(18px,2.2vw,23px);font-weight:700;line-height:1.4;max-width:860px;color:#f2ecec}
        .mcp-home-route{width:100%;height:auto;display:block;margin:26px 0 6px}
        .mcp-home-route .dash{stroke-dasharray:8 8;animation:mcpHomeRoute 1.1s linear infinite}
        @keyframes mcpHomeRoute{to{stroke-dashoffset:-32}}
        @keyframes mcpHomeScan{0%,100%{transform:translateY(-34px);opacity:0}18%,82%{opacity:1}50%{transform:translateY(34px)}}
        .mcp-home-scan{animation:mcpHomeScan 3.2s ease-in-out infinite}
        @keyframes mcpHomeStamp{0%{transform:scale(2.4) rotate(-18deg);opacity:0}55%{transform:scale(.94) rotate(-7deg);opacity:1}75%{transform:scale(1.04) rotate(-7deg)}100%{transform:scale(1) rotate(-7deg);opacity:1}}
        .mcp-home-stamp{animation:mcpHomeStamp .65s cubic-bezier(.2,1.4,.3,1) both;transform-origin:center;transform-box:fill-box}
        @keyframes mcpHomePulse{50%{opacity:.35}}
        .mcp-home-key{animation:mcpHomePulse 1.6s ease-in-out infinite}
        .mcp-home-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin:26px 0 8px}
        .mcp-home-steps b{font-family:var(--font-anton),sans-serif;font-size:44px;color:#f84a1a;display:block;line-height:1}
        .mcp-home-steps h3{font-family:var(--font-anton),sans-serif;font-size:24px;text-transform:uppercase;margin:8px 0 6px}
        .mcp-home-steps p{font-weight:650;line-height:1.5;color:#ddd6d6;margin:0}
        .mcp-home-counts{display:flex;flex-wrap:wrap;gap:14px 42px;margin:34px 0 6px;border-top:1px solid rgba(255,255,255,.22);padding-top:24px}
        .mcp-home-counts div b{font-family:var(--font-anton),sans-serif;font-size:clamp(34px,4.5vw,54px);line-height:1;color:#fff;display:block}
        .mcp-home-counts div span{font-weight:800;color:#f84a1a}
        .mcp-home-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(300px,.9fr);gap:40px;margin-top:26px;align-items:start}
        .mcp-home-grid input{width:100%;min-height:56px;background:#171414;border:2px solid rgba(255,255,255,.45);color:#fff;font:800 16px var(--font-inter),sans-serif;padding:0 16px;border-radius:4px}
        .mcp-home-grid input::placeholder{color:#bdb4b4}
        .mcp-home-row{width:100%;display:grid;grid-template-columns:1fr auto;gap:14px;align-items:center;text-align:left;background:transparent;color:#fff;border:0;border-bottom:1px solid rgba(255,255,255,.2);padding:15px 6px;cursor:pointer;font:inherit}
        .mcp-home-row:hover,.mcp-home-row.active{background:rgba(248,74,26,.12)}
        .mcp-home-row b{font-size:19px}.mcp-home-row small{display:block;color:#cfc7c7;font-weight:700;margin-top:3px}
        .mcp-home-seal{font:800 12px var(--font-fira-code),monospace;letter-spacing:.08em;padding:8px 10px;border:2px solid currentColor;white-space:nowrap}
        .seal-guarded{color:#7ee0bd}.seal-elevated{color:#ffd27a}.seal-high{color:#ff9a82}.seal-pending{color:#d8e6ea}
        .mcp-home-detail{border-left:6px solid #f84a1a;padding:4px 0 4px 26px}
        .mcp-home-detail h3{font-family:var(--font-anton),sans-serif;font-size:36px;text-transform:uppercase;line-height:1.02;margin:10px 0}
        .mcp-home-depth{height:14px;background:linear-gradient(90deg,#2e8b72,#d7a94f,#c8432b);position:relative;margin:16px 0 20px}
        .mcp-home-depth i{position:absolute;top:-6px;width:4px;height:26px;background:#fff;transition:left .55s cubic-bezier(.2,1.4,.3,1)}
        .mcp-home-detail dt{font:800 12px var(--font-fira-code),monospace;letter-spacing:.16em;text-transform:uppercase;color:#f84a1a;margin-top:14px}
        .mcp-home-detail dd{margin:5px 0 0;font-weight:700;line-height:1.5;color:#f2ecec}
        .mcp-home-open{display:inline-flex;margin-top:26px;background:#f84a1a;color:#0e0d0d;padding:17px 24px;font-weight:900;font-size:18px;text-decoration:none;box-shadow:6px 6px 0 rgba(255,255,255,.85);transition:transform .15s}
        .mcp-home-open:hover{transform:translate(-2px,-2px)}
        .mcp-home-note{margin-top:16px;color:#bdb4b4;font-weight:700}
        @media(max-width:860px){.mcp-home-steps,.mcp-home-grid{grid-template-columns:1fr}.mcp-home{padding:54px 16px 64px}.mcp-home-detail{padding-left:18px}}
        @media(prefers-reduced-motion:reduce){.mcp-home *{animation:none!important;transition:none!important}}
      `}</style>
      <div className="mcp-home-wrap">
        <div className="mcp-home-kicker">{t.kicker}</div>
        <h2 className="mcp-home-title">{t.title}</h2>
        <p className="mcp-home-sub">{t.sub}</p>

        <svg className="mcp-home-route" viewBox="0 0 1000 230" role="img" aria-label={`${t.agent} → ${t.gate} → ${t.wallet}. ${t.key}`}>
          <path d="M90 120 C300 40 420 190 540 110 S820 50 910 110" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="4" className="dash" />
          <circle r="10" fill="#f84a1a">
            <animateMotion dur="4.5s" repeatCount="indefinite" path="M90 120 C300 40 420 190 540 110 S820 50 910 110" />
          </circle>
          <circle cx="90" cy="120" r="42" fill="#171414" stroke="#fff" strokeWidth="4" />
          <circle cx="90" cy="106" r="13" fill="#fff" />
          <path d="M66 142 C76 124 104 124 114 142" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          <text x="90" y="196" textAnchor="middle" fill="#fff" fontWeight="900" fontSize="19">{t.agent}</text>

          <rect x="478" y="48" width="124" height="124" rx="10" fill="#171414" stroke="#f84a1a" strokeWidth="5" />
          <line x1="486" y1="110" x2="594" y2="110" stroke="#f84a1a" strokeWidth="4" className="mcp-home-scan" />
          <text x="540" y="122" textAnchor="middle" fill="#fff" fontWeight="900" fontSize="30">MCP</text>
          <text x="540" y="202" textAnchor="middle" fill="#f84a1a" fontWeight="900" fontSize="18">{t.gate}</text>
          <g className="mcp-home-key">
            <circle cx="540" cy="30" r="11" fill="none" stroke="#ffd27a" strokeWidth="5" />
            <path d="M549 38 L574 58 M564 50 L576 42 M570 55 L582 47" stroke="#ffd27a" strokeWidth="5" strokeLinecap="round" />
          </g>
          <text x="540" y="24" textAnchor="middle" fill="#ffd27a" fontWeight="900" fontSize="17">{t.key}</text>

          <rect x="852" y="72" width="116" height="80" rx="12" fill="#171414" stroke="#fff" strokeWidth="4" />
          <path d="M852 96 H968" stroke="#fff" strokeWidth="4" />
          <circle cx="938" cy="124" r="10" fill="#f84a1a" />
          <text x="910" y="196" textAnchor="middle" fill="#fff" fontWeight="900" fontSize="19">{t.wallet}</text>

          {selected && (
            <g key={selected.id} className="mcp-home-stamp">
              <rect x="640" y="128" width="196" height="46" fill="none" stroke={selected.seal === "high" ? "#ff9a82" : selected.seal === "guarded" ? "#7ee0bd" : "#ffd27a"} strokeWidth="4" />
              <text x="738" y="158" textAnchor="middle" fill={selected.seal === "high" ? "#ff9a82" : selected.seal === "guarded" ? "#7ee0bd" : "#ffd27a"} fontWeight="900" fontSize="19">{sealLabel(selected.seal)}</text>
            </g>
          )}
        </svg>

        <div className="mcp-home-steps">
          {t.steps.map(([n, title, text]) => (
            <div key={n}><b>{n}</b><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>

        <div className="mcp-home-counts">
          <div><b>{coverage.total.toLocaleString(locale)}</b><span>{t.total}</span></div>
          <div><b>{coverage.inspected.toLocaleString(locale)}</b><span>{t.inspected}</span></div>
          <div><b>{coverage.discovered.toLocaleString(locale)}</b><span>{t.pending}</span></div>
        </div>

        <div className="mcp-home-grid">
          <div>
            <input aria-label={t.search} placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} />
            {rows.length ? rows.slice(0, 4).map((r) => (
              <button key={r.id} className={`mcp-home-row ${selected && r.id === selected.id ? "active" : ""}`} onClick={() => setSelectedId(r.id)}>
                <span><b>{r.name}</b><small>{[r.maker, r.networks.join(", ")].filter(Boolean).join(" · ")}</small></span>
                <span className={`mcp-home-seal seal-${r.seal}`}>{sealLabel(r.seal)}</span>
              </button>
            )) : <p>{t.none}</p>}
          </div>
          {selected && (
            <article className="mcp-home-detail" aria-live="polite">
              <span className={`mcp-home-seal seal-${selected.seal}`}>{sealLabel(selected.seal)}</span>
              <h3>{selected.name}</h3>
              <div className="mcp-home-depth"><i style={{ left: `calc(${depth}% - 2px)` }} /></div>
              <dl>
                {selected.inspection ? (
                  <>
                    <dt>{t.custody}</dt><dd>{selected.inspection.custody[lang]}</dd>
                    <dt>{t.verdict}</dt><dd>{selected.inspection.verdict[lang]}</dd>
                  </>
                ) : (
                  <><dt>{t.verdict}</dt><dd>{selected.description}</dd></>
                )}
              </dl>
              <Link className="mcp-home-open" href={query ? `/mcp-fiscal?q=${encodeURIComponent(query)}` : "/mcp-fiscal"}>
                {t.open} →
              </Link>
              <p className="mcp-home-note">{t.note}</p>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

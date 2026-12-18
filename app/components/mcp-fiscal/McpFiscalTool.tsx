"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";
import { CHECKED_AT, MCP_RECORDS, type Seal } from "./data";

const copy = {
  en:{kicker:"ZANVEXIS CUSTODY CHART",title:"MCP Fiscal",sub:"Before an agent touches money, check who holds the key.",search:"Search an MCP server",all:"All seals",guarded:"GUARDED",elevated:"ELEVATED",high:"HIGH CUSTODY",pending:"NOT YET INSPECTED",checked:"Public sources checked",finding:"3 of 7 ask for a raw private key. None documents a spend limit or approval by value.",custody:"Custody",signing:"Signing path",guardrail:"Guardrail",verdict:"Chart verdict",source:"Public source",open:"Open full chart",compact:"Check custody before funding an agent wallet.",agent:"AGENT",gate:"MCP GATE",wallet:"WALLET",reef:"REEF: RAW KEY",safe:"SAFE WATER",method:"How the seal is made",methodText:"We read public documentation and repositories, trace custody and signing, then mark the depth. This is a dated public-source check, not a code audit and not a safety guarantee.",limits:"Limits",limitsText:"Versions change. Unknown means uninspected, never safe. Re-check the exact installed version before funding any agent wallet.",none:"No server matches this route."},
  pt:{kicker:"CARTA DE CUSTÓDIA ZANVEXIS",title:"Fiscal de MCP",sub:"Antes de um agente tocar dinheiro, confira quem segura a chave.",search:"Buscar um servidor MCP",all:"Todos os selos",guarded:"GUARDADO",elevated:"ELEVADO",high:"CUSTÓDIA ALTA",pending:"NÃO INSPECIONADO",checked:"Fontes públicas conferidas em",finding:"3 de 7 pedem chave privada bruta. Nenhum documenta limite de gasto ou aprovação por valor.",custody:"Custódia",signing:"Caminho da assinatura",guardrail:"Proteção",verdict:"Veredito da carta",source:"Fonte pública",open:"Abrir carta completa",compact:"Confira a custódia antes de depositar na carteira do agente.",agent:"AGENTE",gate:"PORTEIRO MCP",wallet:"CARTEIRA",reef:"RECIFE: CHAVE BRUTA",safe:"ÁGUA SEGURA",method:"Como o selo nasce",methodText:"Lemos documentação e repositórios públicos, seguimos custódia e assinatura e marcamos a profundidade. É conferência datada de fonte pública, não auditoria de código nem garantia de segurança.",limits:"Limites",limitsText:"Versões mudam. Desconhecido significa não inspecionado, nunca seguro. Confira a versão exata instalada antes de depositar.",none:"Nenhum servidor nesta rota."}
};

export default function McpFiscalTool({compact=false}:{compact?:boolean}){
  const {lang}=useLanguage(); const t=copy[lang];
  const [query,setQuery]=useState(""); const [seal,setSeal]=useState<"all"|Seal>("all");
  const [selectedId,setSelectedId]=useState("phantom");
  const rows=useMemo(()=>MCP_RECORDS.filter(r=>(seal==="all"||r.seal===seal)&&`${r.name} ${r.maker}`.toLowerCase().includes(query.toLowerCase())),[query,seal]);
  const selected=MCP_RECORDS.find(r=>r.id===selectedId)??MCP_RECORDS[0];
  const sealLabel=(s:Seal)=>t[s];
  return <section className={`mcp-chart ${compact?"is-compact":""}`} data-no-translate aria-label={t.title}>
    <style jsx global>{`
      .mcp-chart{--sea:#073642;--sea2:#0b5266;--paper:#f4ead2;--ink:#102a33;--brass:#d7a94f;--reef:#c8432b;--safe:#2e8b72;position:relative;overflow:hidden;background:radial-gradient(circle at 82% 8%,#17718a 0,transparent 34%),linear-gradient(145deg,var(--sea),#041f29 72%);color:var(--paper);font-family:var(--font-inter),sans-serif;padding:${compact?"42px 20px":"118px 20px 72px"};isolation:isolate}
      .mcp-chart:before{content:"";position:absolute;inset:0;background:repeating-radial-gradient(ellipse at 78% 20%,transparent 0 54px,rgba(244,234,210,.09) 55px 56px,transparent 57px 112px);animation:mcpTide 9s ease-in-out infinite alternate;z-index:-2}
      .mcp-chart:after{content:"";position:absolute;left:-10%;right:-10%;bottom:-70px;height:150px;background:radial-gradient(ellipse at 20% 0,rgba(46,139,114,.5),transparent 55%),radial-gradient(ellipse at 75% 0,rgba(215,169,79,.35),transparent 52%);animation:mcpWave 7s ease-in-out infinite alternate;z-index:-1}
      @keyframes mcpTide{to{transform:translate3d(-24px,14px,0) scale(1.04)}} @keyframes mcpWave{to{transform:translateX(42px) translateY(-12px)}}
      @keyframes mcpRoute{to{stroke-dashoffset:-28}} @keyframes mcpShip{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}
      @keyframes mcpCompass{to{transform:rotate(360deg)}} @keyframes mcpPulse{50%{opacity:.35;transform:scale(1.35)}}
      .mcp-wrap{max-width:1180px;margin:auto}.mcp-kicker{font:700 13px var(--font-fira-code),monospace;letter-spacing:.22em;color:var(--brass)}
      .mcp-title{font-family:var(--font-anton),sans-serif;font-size:clamp(48px,8vw,104px);line-height:.92;margin:10px 0;text-transform:uppercase;letter-spacing:.01em}
      .is-compact .mcp-title{font-size:clamp(40px,6vw,72px)} .mcp-sub{font-size:clamp(19px,2.4vw,28px);font-weight:700;max-width:760px;line-height:1.25}
      .mcp-finding{margin:22px 0;padding:16px 18px;border-left:6px solid var(--reef);background:rgba(244,234,210,.1);font-weight:800;font-size:18px}
      .mcp-route{width:100%;height:${compact?"118px":"168px"};display:block;margin:8px 0 18px}.mcp-route .dash{stroke-dasharray:7 7;animation:mcpRoute 1.2s linear infinite}.mcp-ship{animation:mcpShip 3.4s ease-in-out infinite;transform-origin:center}.mcp-compass{animation:mcpCompass 24s linear infinite;transform-origin:center}
      .mcp-controls{display:grid;grid-template-columns:1fr auto;gap:12px;margin:18px 0}.mcp-controls input,.mcp-controls select{min-height:56px;border:2px solid rgba(244,234,210,.55);background:#f8f0dc;color:var(--ink);font:800 17px var(--font-inter),sans-serif;padding:0 16px;border-radius:4px}
      .mcp-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(320px,.85fr);gap:26px;align-items:start}.is-compact .mcp-grid{grid-template-columns:minmax(0,1fr) minmax(280px,.8fr)}
      .mcp-row{width:100%;display:grid;grid-template-columns:1fr auto;gap:14px;align-items:center;text-align:left;background:transparent;color:var(--paper);border:0;border-bottom:1px solid rgba(244,234,210,.28);padding:17px 8px;cursor:pointer;font:inherit}.mcp-row:hover,.mcp-row.active{background:rgba(244,234,210,.1);transform:translateX(4px)}.mcp-row b{font-size:20px}.mcp-row small{display:block;opacity:.78;font-weight:700;margin-top:3px}
      .mcp-seal{font:800 12px var(--font-fira-code),monospace;letter-spacing:.08em;padding:8px 10px;border:2px solid currentColor;white-space:nowrap}.seal-guarded{color:#7ee0bd}.seal-elevated{color:#ffd27a}.seal-high{color:#ff9a82}.seal-pending{color:#d8e6ea}
      .mcp-detail{background:var(--paper);color:var(--ink);padding:26px;box-shadow:14px 14px 0 rgba(0,0,0,.22);position:sticky;top:96px}.mcp-detail h3{font-family:var(--font-anton),sans-serif;font-size:38px;line-height:1;margin:8px 0 16px;text-transform:uppercase}
      .mcp-depth{height:16px;background:linear-gradient(90deg,var(--safe),var(--brass),var(--reef));position:relative;margin:18px 0 24px}.mcp-depth i{position:absolute;top:-7px;width:4px;height:30px;background:var(--ink);transition:left .5s cubic-bezier(.2,1.4,.3,1)}
      .mcp-detail dt{font:800 12px var(--font-fira-code),monospace;letter-spacing:.16em;text-transform:uppercase;color:#8a5a13;margin-top:16px}.mcp-detail dd{margin:5px 0 0;font-weight:700;line-height:1.45}.mcp-detail a{color:#07556b;font-weight:900}
      .mcp-open{display:inline-flex;margin-top:22px;background:var(--brass);color:#17262b;padding:16px 20px;font-weight:900;text-decoration:none;box-shadow:6px 6px 0 rgba(0,0,0,.28)}.mcp-open:hover{transform:translate(-2px,-2px)}
      .mcp-below{display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:64px;border-top:1px solid rgba(244,234,210,.35);padding-top:34px}.mcp-below h2{font-family:var(--font-anton),sans-serif;font-size:38px;text-transform:uppercase}.mcp-below p{font-size:18px;font-weight:650;line-height:1.6}
      @media(max-width:820px){.mcp-grid,.is-compact .mcp-grid,.mcp-below{grid-template-columns:1fr}.mcp-controls{grid-template-columns:1fr}.mcp-detail{position:static}.mcp-row{grid-template-columns:1fr}.mcp-seal{justify-self:start}.mcp-chart{padding:${compact?"38px 16px":"104px 16px 54px"}}}
      @media(prefers-reduced-motion:reduce){.mcp-chart *,.mcp-chart:before,.mcp-chart:after{animation:none!important;transition:none!important}}
    `}</style>
    <div className="mcp-wrap">
      <div className="mcp-kicker">{t.kicker} · {t.checked} {CHECKED_AT}</div>
      <h2 className="mcp-title">{t.title}</h2><p className="mcp-sub">{compact?t.compact:t.sub}</p>
      <svg className="mcp-route" viewBox="0 0 1000 180" role="img" aria-label={`${t.agent} → ${t.gate} → ${t.wallet}`}>
        <path d="M70 128 C250 30 420 150 560 82 S850 42 930 96" fill="none" stroke="#f4ead2" strokeWidth="4" className="dash"/>
        <circle cx="70" cy="128" r="28" fill="#2e8b72"/><text x="70" y="172" textAnchor="middle" fill="#f4ead2" fontWeight="800">{t.agent}</text>
        <circle cx="560" cy="82" r="34" fill="#d7a94f"/><text x="560" y="88" textAnchor="middle" fill="#102a33" fontWeight="900">MCP</text><text x="560" y="140" textAnchor="middle" fill="#f4ead2" fontWeight="800">{t.gate}</text>
        <rect x="892" y="62" width="76" height="56" rx="8" fill="#f4ead2"/><circle cx="930" cy="90" r="13" fill="#073642"/><text x="930" y="150" textAnchor="middle" fill="#f4ead2" fontWeight="800">{t.wallet}</text>
        <g className="mcp-ship"><path d="M300 92 L350 92 L338 112 L312 112 Z" fill="#f4ead2"/><path d="M325 92 L325 48 L352 88 Z" fill="#d7a94f"/></g>
        <g className="mcp-compass"><circle cx="910" cy="38" r="26" fill="none" stroke="#d7a94f" strokeWidth="3"/><path d="M910 14 L918 38 L910 62 L902 38Z" fill="#d7a94f"/></g>
        <text x="250" y="158" fill="#ff9a82" fontWeight="900">{selected.seal==="high"?t.reef:t.safe}</text>
      </svg>
      {!compact&&<div className="mcp-finding">{t.finding}</div>}
      <div className="mcp-controls">
        <input aria-label={t.search} placeholder={t.search} value={query} onChange={e=>setQuery(e.target.value)}/>
        <select aria-label={t.all} value={seal} onChange={e=>setSeal(e.target.value as "all"|Seal)}>
          <option value="all">{t.all}</option><option value="guarded">{t.guarded}</option><option value="elevated">{t.elevated}</option><option value="high">{t.high}</option><option value="pending">{t.pending}</option>
        </select>
      </div>
      <div className="mcp-grid">
        <div>{rows.length?(compact?rows.slice(0,4):rows).map(r=><button key={r.id} className={`mcp-row ${r.id===selected.id?"active":""}`} onClick={()=>setSelectedId(r.id)}><span><b>{r.name}</b><small>{r.maker} · {r.custody[lang]}</small></span><span className={`mcp-seal seal-${r.seal}`}>{sealLabel(r.seal)}</span></button>):<p>{t.none}</p>}</div>
        <article className="mcp-detail" aria-live="polite">
          <span className={`mcp-seal seal-${selected.seal}`}>{sealLabel(selected.seal)}</span><h3>{selected.name}</h3>
          <div className="mcp-depth"><i style={{left:`calc(${selected.depth}% - 2px)`}}/></div>
          <dl><dt>{t.custody}</dt><dd>{selected.custody[lang]}</dd>{!compact&&<><dt>{t.signing}</dt><dd>{selected.signing[lang]}</dd><dt>{t.guardrail}</dt><dd>{selected.guardrail[lang]}</dd></>}<dt>{t.verdict}</dt><dd>{selected.verdict[lang]}</dd></dl>
          <p><a href={selected.source} target="_blank" rel="noreferrer">{t.source} ↗</a></p>
          {compact&&<Link className="mcp-open" href="/mcp-fiscal">{t.open} →</Link>}
        </article>
      </div>
      {!compact&&<div className="mcp-below"><div><h2>{t.method}</h2><p>{t.methodText}</p></div><div><h2>{t.limits}</h2><p>{t.limitsText}</p><p>{t.finding}</p></div></div>}
    </div>
  </section>;
}

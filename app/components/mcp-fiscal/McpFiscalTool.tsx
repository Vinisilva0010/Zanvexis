"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";
import { SUMMARY, type ControlType, type McpRecord, type Seal, type Tier } from "./data";

const copy = {
  en: {
    kicker: "ZANVEXIS CUSTODY CHART", title: "MCP Fiscal",
    sub: "Before an agent touches money, check who holds the key.",
    descriptor: "MCP custody inspector for money-touching MCP servers",
    hireText: "Want this custody check on your own MCP server or agent wallet? Hire Zanvexis for a short project or consulting in crypto and AI agents.",
    hireButton: "Hire for a short project",
    hireOr: "or write to",
    compact: "Check custody before funding an agent wallet.",
    search: "Search name, maker, repo, network…",
    allTiers: "All money contact", inspectedOnly: "Inspected only",
    executes: "Executes money", custodyTier: "Holds keys / wallet", payment: "Charges / pays per call", adjacent: "Money-adjacent",
    allNetworks: "All networks", allCategories: "All categories",
    guarded: "GUARDED", elevated: "ELEVATED", high: "HIGH CUSTODY", pending: "NOT INSPECTED",
    updated: "Registry collected", daily: "Collected daily from the official MCP registry, npm, GitHub, crates.io, PyPI and awesome lists, merged with a curated 807-server universe. Pending means custody unknown — never safe.",
    total: "servers charted", inspected: "evidence-scanned with seal", pendingCount: "pending, custody unknown", sealLine: "Seals (automated docs-evidence scan, not an audit)", curatedLine: "curated universe merged", executesCount: "say they execute money", solana: "touch Solana",
    custody: "Custody", signing: "Signing path", guardrail: "Guardrail", verdict: "Chart verdict",
    description: "What it says it does", actions: "Money actions in its description", version: "Version",
    lastUpdated: "Source updated", firstSeen: "First seen here", lastSeen: "Last seen here",
    sources: "Sources", open: "Open full chart", prev: "← Previous", next: "Next →", page: "Page", showing: "Showing", allSeals: "All seals", allStatuses: "All statuses", statusInspected: "Evidence-scanned", statusPending: "Pending (unknown)", evidence: "Docs evidence (automated scan)", guardEvidence: "Guardrail evidence in docs", custodyEvidence: "Custody evidence", controlType: "Typed control in docs", checked: "Evidence checked", history: "Chart history", humanSeal: "Human inspection", autoSeal: "Automated evidence scan — docs claim, not verified in code",
    of: "of", none: "No server matches this route.", loading: "Loading the full registry…",
    loadError: "The full registry did not load. Inspected servers are still shown; reload to try again.",
    agent: "AGENT", gate: "MCP GATE", wallet: "WALLET", reef: "REEF: RAW KEY", safe: "SAFE WATER",
    method: "How this chart stays current",
    methodText: "A collector runs every day over the official MCP registry, npm, GitHub, crates.io, PyPI and awesome lists, deduplicates by repository or package, keeps first/last seen and records what changed. It merges a curated universe of 807 deduped money-touching servers: 349 had their README/docs scanned for custody evidence and carry a seal; the rest stay pending. A few seals are human inspections. The automated scan reads docs only — guarded means the docs claim an affirmative typed control — human/hardware/multisig approval or unsigned-only; unknown control never sustains guarded. It is not a code audit and not a safety guarantee. Glama and Smithery need API keys (Glama also a data licence); PulseMCP and mcp.so are manual-seed only, so they are not harvested.",
    limits: "Limits, said plainly",
    limitsText: "No public registry lists literally every MCP server, and descriptions can lie or go stale between collections. Tier labels come from each server's own description. Seals come from regex evidence in docs: a guarded seal is a documented claim, not verified behaviour, and evidence can be misread. Unknown means pending, never safe. Re-check the exact installed version before funding any agent wallet.",
    submit: "Send an MCP for inspection",
    submitText: "Know a money-touching MCP that is missing or wrong here? Send its public link. Never send a private key, seed phrase or password.",
    recent: "Latest registry changes", baseline: "First full collection",
    partial: "partial today (rate limit; known servers kept)",
    tierMeaning: {
      executes: "Its own description says it signs, transfers, swaps, trades or otherwise moves money. Not verified until inspected.",
      custody: "Its own description says it creates or holds a wallet or keys. Not verified until inspected.",
      payment: "It charges or pays per call, checkout or invoice, so agent money moves when it is used. Not verified until inspected.",
      adjacent: "It touches wallets, payments or markets without clear execution in its description. Not verified until inspected.",
    } as Record<Tier, string>,
  },
  pt: {
    kicker: "CARTA DE CUSTÓDIA ZANVEXIS", title: "Fiscal de MCP",
    sub: "Antes de um agente tocar dinheiro, confira quem segura a chave.",
    descriptor: "MCP custody inspector — inspetor de custódia de servidores MCP que mexem com dinheiro",
    hireText: "Quer essa checagem de custódia no seu servidor MCP ou na carteira do seu agente? Contrate a Zanvexis para um projeto curto ou consultoria em cripto e agentes de IA.",
    hireButton: "Contratar projeto curto",
    hireOr: "ou escreva para",
    compact: "Confira a custódia antes de depositar na carteira do agente.",
    search: "Buscar nome, autor, repositório, rede…",
    allTiers: "Todo contato com dinheiro", inspectedOnly: "Só inspecionados",
    executes: "Executa dinheiro", custodyTier: "Segura chave / carteira", payment: "Cobra / paga por chamada", adjacent: "Encosta em dinheiro",
    allNetworks: "Todas as redes", allCategories: "Todas as categorias",
    guarded: "GUARDADO", elevated: "ELEVADO", high: "CUSTÓDIA ALTA", pending: "NÃO INSPECIONADO",
    updated: "Registro coletado em", daily: "Coletado todo dia do registro oficial de MCP, npm, GitHub, crates.io, PyPI e listas awesome, junto de um universo curado de 807 servidores. Pendente significa custódia desconhecida — nunca seguro.",
    total: "servidores na carta", inspected: "com evidência e selo", pendingCount: "pendentes, custódia desconhecida", sealLine: "Selos (varredura automática de evidência na documentação, não é auditoria)", curatedLine: "universo curado incorporado", executesCount: "dizem executar dinheiro", solana: "mexem com Solana",
    custody: "Custódia", signing: "Caminho da assinatura", guardrail: "Proteção", verdict: "Veredito da carta",
    description: "O que ele diz que faz", actions: "Ações de dinheiro na descrição", version: "Versão",
    lastUpdated: "Fonte atualizada", firstSeen: "Visto aqui desde", lastSeen: "Visto aqui por último",
    sources: "Fontes", open: "Abrir carta completa", prev: "← Anterior", next: "Próxima →", page: "Página", showing: "Mostrando", allSeals: "Todos os selos", allStatuses: "Todos os estados", statusInspected: "Com evidência", statusPending: "Pendente (desconhecido)", evidence: "Evidência na documentação (varredura automática)", guardEvidence: "Evidência de proteção na documentação", custodyEvidence: "Evidência de custódia", controlType: "Tipo de controle na documentação", checked: "Evidência conferida em", history: "Histórico na carta", humanSeal: "Inspeção humana", autoSeal: "Varredura automática de evidência — a documentação afirma, não foi verificado no código",
    of: "de", none: "Nenhum servidor nesta rota.", loading: "Carregando o registro completo…",
    loadError: "O registro completo não carregou. Os inspecionados continuam aqui; recarregue para tentar de novo.",
    agent: "AGENTE", gate: "PORTEIRO MCP", wallet: "CARTEIRA", reef: "RECIFE: CHAVE BRUTA", safe: "ÁGUA SEGURA",
    method: "Como esta carta fica atualizada",
    methodText: "Um coletor roda todo dia no registro oficial de MCP, npm, GitHub, crates.io, PyPI e listas awesome, junta duplicados pelo repositório ou pacote, guarda quando cada servidor apareceu e foi visto por último e registra o que mudou. Ele incorpora um universo curado de 807 servidores que mexem com dinheiro, sem duplicados: 349 tiveram README/documentação varridos em busca de evidência de custódia e têm selo; o resto fica pendente. Alguns selos são inspeção humana. A varredura automática lê só a documentação — guardado significa que a documentação afirma um controle tipado afirmativo — aprovação humana, hardware ou multisig, ou só transação não assinada; controle desconhecido nunca sustenta guardado. Não é auditoria de código nem garantia de segurança. Glama e Smithery exigem chave de API (Glama também licença de dados); PulseMCP e mcp.so são só semente manual, então não são coletados.",
    limits: "Limites, sem enrolação",
    limitsText: "Nenhum registro público lista literalmente todos os servidores MCP, e descrição pode mentir ou envelhecer entre coletas. O nível de contato com dinheiro vem da descrição do próprio servidor. Os selos vêm de evidência por regex na documentação: selo guardado é afirmação documentada, não comportamento verificado, e a evidência pode ser lida errado. Desconhecido significa pendente, nunca seguro. Confira a versão exata instalada antes de depositar.",
    submit: "Enviar um MCP para inspeção",
    submitText: "Conhece um MCP que mexe com dinheiro e falta aqui ou está errado? Manda o link público. Nunca mande chave privada, frase-semente ou senha.",
    recent: "Últimas mudanças do registro", baseline: "Primeira coleta completa",
    partial: "parcial hoje (limite da fonte; servidores conhecidos mantidos)",
    tierMeaning: {
      executes: "A própria descrição diz que assina, transfere, troca, negocia ou move dinheiro. Sem verificação até a inspeção.",
      custody: "A própria descrição diz que cria ou segura carteira ou chaves. Sem verificação até a inspeção.",
      payment: "Cobra ou paga por chamada, checkout ou fatura, então dinheiro do agente se move no uso. Sem verificação até a inspeção.",
      adjacent: "Encosta em carteira, pagamento ou mercado sem execução clara na descrição. Sem verificação até a inspeção.",
    } as Record<Tier, string>,
  },
};

const PAGE_SIZE = 25;

const controlLabels: Record<"en" | "pt", Record<ControlType, string>> = {
  en: {
    "human-approval": "human/hardware/multisig approval",
    "unsigned-only": "unsigned-only",
    "spend-limit": "spend limit",
    policy: "policy",
    "dedicated-wallet": "dedicated wallet",
    "signing-service": "signing service",
    "read-only": "read-only",
    unknown: "unknown",
  },
  pt: {
    "human-approval": "aprovação humana/hardware/multisig",
    "unsigned-only": "só transação não assinada",
    "spend-limit": "limite de gasto",
    policy: "política",
    "dedicated-wallet": "carteira dedicada",
    "signing-service": "serviço de assinatura",
    "read-only": "somente leitura",
    unknown: "desconhecido",
  },
};

function formatDate(value: string | null | undefined, lang: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10);
  return date.toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", {
    day: "2-digit", month: "short", year: "numeric", timeZone: "America/Sao_Paulo",
  });
}

export default function McpFiscalTool({ compact = false }: { compact?: boolean }) {
  const { lang } = useLanguage();
  const t = copy[lang];
  const coverage = SUMMARY.coverage;
  const [records, setRecords] = useState<McpRecord[]>(SUMMARY.featuredRecords);
  const [loadState, setLoadState] = useState<"idle" | "loading" | "done" | "error">(compact ? "idle" : "loading");
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState<"all" | "inspected" | Tier>(compact ? "inspected" : "all");
  const [network, setNetwork] = useState("all");
  const [category, setCategory] = useState("all");
  const [seal, setSeal] = useState<"all" | Seal>("all");
  const [status, setStatus] = useState<"all" | "inspected" | "pending">("all");
  const [page, setPage] = useState(1);
  const [recentChanges, setRecentChanges] = useState(SUMMARY.recentChanges);
  const [selectedId, setSelectedId] = useState(SUMMARY.featuredRecords[0]?.id || "");

  useEffect(() => {
    if (compact) return;
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q");
    if (initialQuery) setQuery(initialQuery);
    let cancelled = false;
    fetch(SUMMARY.fullRegistryUrl)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((registry) => {
        if (cancelled) return;
        setRecords((registry.records || []).filter((r: McpRecord) => !r.missingSince));
        if (registry.recentChanges) setRecentChanges(registry.recentChanges);
        setLoadState("done");
      })
      .catch(() => {
        if (!cancelled) setLoadState("error");
      });
    return () => { cancelled = true; };
  }, [compact]);

  useEffect(() => { setPage(1); }, [query, tier, network, category, seal, status]);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return records.filter((record) => {
      if (tier === "inspected" && record.status !== "inspected") return false;
      if (tier !== "all" && tier !== "inspected" && record.tier !== tier) return false;
      if (network !== "all" && !record.networks.includes(network)) return false;
      if (category !== "all" && record.category !== category) return false;
      if (seal !== "all" && record.seal !== seal) return false;
      if (status === "inspected" && record.status !== "inspected") return false;
      if (status === "pending" && record.status === "inspected") return false;
      if (!needle) return true;
      return `${record.name} ${record.maker || ""} ${record.repo || ""} ${record.packageName || ""} ${record.description} ${record.networks.join(" ")} ${record.category}`
        .toLowerCase().includes(needle);
    });
  }, [records, query, tier, network, category, seal, status]);

  const selected = records.find((r) => r.id === selectedId) || rows[0] || records[0];
  const sealLabel = (seal: Seal) => t[seal];
  const tierLabel = (value: Tier) =>
    value === "executes" ? t.executes : value === "custody" ? t.custodyTier : value === "payment" ? t.payment : t.adjacent;
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageRows = rows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const finding = lang === "pt"
    ? `Dos ${coverage.inspected} com evidência na documentação: ${coverage.seals.high} em custódia alta, ${coverage.seals.guarded} guardados (a documentação afirma um controle), ${coverage.seals.elevated} elevados. ${coverage.discovered.toLocaleString("pt-BR")} seguem pendentes — custódia desconhecida, nunca segura.`
    : `Of ${coverage.inspected} with docs evidence: ${coverage.seals.high} high custody, ${coverage.seals.guarded} guarded (docs claim a control), ${coverage.seals.elevated} elevated. ${coverage.discovered.toLocaleString("en-US")} remain pending — custody unknown, never safe.`;
  const submitHref = `mailto:zanvexistech@gmail.com?subject=${encodeURIComponent("Fiscal de MCP — enviar para inspeção")}&body=${encodeURIComponent("Link público do MCP:\nO que ele faz com dinheiro:\nRede/categoria:\n\n(Não envie chave privada, frase-semente ou senha.)")}`;

  return (
    <section className={`mcp-chart ${compact ? "is-compact" : ""}`} data-no-translate aria-label={t.title}>
      <style jsx global>{`
        .mcp-chart{--sea:#073642;--paper:#f4ead2;--ink:#102a33;--brass:#d7a94f;--reef:#c8432b;--safe:#2e8b72;position:relative;overflow:hidden;background:radial-gradient(circle at 82% 8%,#17718a 0,transparent 34%),linear-gradient(145deg,var(--sea),#041f29 72%);color:var(--paper);font-family:var(--font-inter),sans-serif;padding:${compact ? "42px 20px" : "118px 20px 72px"};isolation:isolate}
        .mcp-chart:before{content:"";position:absolute;inset:0;background:repeating-radial-gradient(ellipse at 78% 20%,transparent 0 54px,rgba(244,234,210,.09) 55px 56px,transparent 57px 112px);animation:mcpTide 9s ease-in-out infinite alternate;z-index:-2}
        .mcp-chart:after{content:"";position:absolute;left:-10%;right:-10%;bottom:-70px;height:150px;background:radial-gradient(ellipse at 20% 0,rgba(46,139,114,.5),transparent 55%),radial-gradient(ellipse at 75% 0,rgba(215,169,79,.35),transparent 52%);animation:mcpWave 7s ease-in-out infinite alternate;z-index:-1}
        @keyframes mcpTide{to{transform:translate3d(-24px,14px,0) scale(1.04)}} @keyframes mcpWave{to{transform:translateX(42px) translateY(-12px)}}
        @keyframes mcpRoute{to{stroke-dashoffset:-28}} @keyframes mcpShip{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}
        @keyframes mcpCompass{to{transform:rotate(360deg)}}
        .mcp-wrap{max-width:1180px;margin:auto}.mcp-kicker{font:700 13px var(--font-fira-code),monospace;letter-spacing:.22em;color:var(--brass)}
        .mcp-title{font-family:var(--font-anton),sans-serif;font-size:clamp(48px,8vw,104px);line-height:.92;margin:10px 0;text-transform:uppercase}
        .is-compact .mcp-title{font-size:clamp(40px,6vw,72px)} .mcp-sub{font-size:clamp(19px,2.4vw,28px);font-weight:700;max-width:780px;line-height:1.25}
        .mcp-descriptor{font:700 14px var(--font-fira-code),monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--brass);margin:2px 0 0}
        .mcp-hire{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin:20px 0 4px;padding:14px 16px;border:1px solid rgba(215,169,79,.65);border-left:6px solid var(--brass);background:rgba(4,31,41,.45)}
        .mcp-hire p{margin:0;flex:1 1 320px;font-weight:700;line-height:1.45}
        .mcp-hire-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
        .mcp-hire-btn{display:inline-flex;align-items:center;min-height:48px;background:var(--brass);color:#17262b;padding:12px 18px;font-weight:900;text-decoration:none;box-shadow:5px 5px 0 rgba(0,0,0,.28)}
        .mcp-hire-mail{display:inline-flex;align-items:center;min-height:48px;color:var(--paper);font-weight:800;overflow-wrap:anywhere}
        .mcp-coverage{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:24px 0 8px}
        .mcp-coverage div{border:1px solid rgba(244,234,210,.4);background:rgba(4,31,41,.45);padding:16px}
        .mcp-coverage b{display:block;font-family:var(--font-anton),sans-serif;font-size:clamp(34px,5vw,58px);line-height:1;color:#fff}
        .mcp-coverage span{display:block;margin-top:6px;font-weight:800;opacity:.88}
        .mcp-daily{font-weight:700;line-height:1.5;max-width:900px}
        .mcp-finding{margin:18px 0;padding:16px 18px;border-left:6px solid var(--reef);background:rgba(244,234,210,.1);font-weight:800;font-size:18px}
        .mcp-route{width:100%;height:${compact ? "104px" : "150px"};display:block;margin:4px 0 10px}.mcp-route .dash{stroke-dasharray:7 7;animation:mcpRoute 1.2s linear infinite}.mcp-ship{animation:mcpShip 3.4s ease-in-out infinite;transform-origin:center}.mcp-compass{animation:mcpCompass 24s linear infinite;transform-origin:center}
        .mcp-controls{display:grid;grid-template-columns:1.4fr repeat(5,minmax(140px,.55fr));gap:12px;margin:18px 0}
        .is-compact .mcp-controls{grid-template-columns:1fr}
        .mcp-controls input,.mcp-controls select{min-height:56px;border:2px solid rgba(244,234,210,.55);background:#f8f0dc;color:var(--ink);font:800 16px var(--font-inter),sans-serif;padding:0 14px;border-radius:4px;width:100%}
        .mcp-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(320px,.85fr);gap:26px;align-items:start}.is-compact .mcp-grid{grid-template-columns:minmax(0,1fr) minmax(280px,.8fr)}
        .mcp-row{width:100%;display:grid;grid-template-columns:1fr auto;gap:14px;align-items:center;text-align:left;background:transparent;color:var(--paper);border:0;border-bottom:1px solid rgba(244,234,210,.28);padding:15px 8px;cursor:pointer;font:inherit}.mcp-row:hover,.mcp-row.active{background:rgba(244,234,210,.1)}
        .mcp-row b{font-size:19px;overflow-wrap:anywhere}.mcp-row small{display:block;opacity:.8;font-weight:700;margin-top:3px;line-height:1.35}
        .mcp-seal{font:800 12px var(--font-fira-code),monospace;letter-spacing:.08em;padding:8px 10px;border:2px solid currentColor;white-space:nowrap;text-align:center}
        .seal-guarded{color:#7ee0bd}.seal-elevated{color:#ffd27a}.seal-high{color:#ff9a82}.seal-pending{color:#d8e6ea}
        .mcp-detail{background:var(--paper);color:var(--ink);padding:26px;box-shadow:14px 14px 0 rgba(0,0,0,.22);position:sticky;top:96px;overflow-wrap:anywhere}
        .mcp-detail h3{font-family:var(--font-anton),sans-serif;font-size:36px;line-height:1.02;margin:10px 0 14px;text-transform:uppercase}
        .mcp-depth{height:16px;background:linear-gradient(90deg,var(--safe),var(--brass),var(--reef));position:relative;margin:16px 0 20px}.mcp-depth i{position:absolute;top:-7px;width:4px;height:30px;background:var(--ink);transition:left .5s cubic-bezier(.2,1.4,.3,1)}
        .mcp-detail dt{font:800 12px var(--font-fira-code),monospace;letter-spacing:.16em;text-transform:uppercase;color:#8a5a13;margin-top:16px}.mcp-detail dd{margin:5px 0 0;font-weight:700;line-height:1.45}
        .mcp-detail a{color:#07556b;font-weight:900}
        .mcp-pager{display:flex;gap:12px;align-items:center;margin-top:20px;font-weight:900}.mcp-pager button{background:var(--brass);color:#17262b;padding:12px 16px;font-weight:900;border:0;cursor:pointer;font:inherit}.mcp-pager button:disabled{opacity:.4;cursor:default}.mcp-evidence{font-family:var(--font-fira-code),monospace;font-size:13px;background:rgba(7,54,66,.08);padding:10px;white-space:pre-wrap}.mcp-sealline{font:800 14px var(--font-fira-code),monospace;color:var(--brass);line-height:1.6}.mcp-open,.mcp-more{display:inline-flex;margin-top:20px;background:var(--brass);color:#17262b;padding:15px 19px;font-weight:900;text-decoration:none;border:0;cursor:pointer;font:inherit;box-shadow:6px 6px 0 rgba(0,0,0,.28)}
        .mcp-below{display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:60px;border-top:1px solid rgba(244,234,210,.35);padding-top:32px}
        .mcp-below h2{font-family:var(--font-anton),sans-serif;font-size:36px;text-transform:uppercase}.mcp-below p,.mcp-below li{font-size:17px;font-weight:650;line-height:1.55}
        .mcp-status{font-weight:800}
        @media(max-width:900px){.mcp-coverage{grid-template-columns:1fr 1fr}.mcp-controls{grid-template-columns:1fr 1fr}.mcp-controls input{grid-column:1/-1}}
        @media(max-width:820px){.mcp-grid,.is-compact .mcp-grid,.mcp-below{grid-template-columns:1fr}.mcp-detail{position:static}.mcp-row{grid-template-columns:1fr}.mcp-seal{justify-self:start}.mcp-chart{padding:${compact ? "38px 16px" : "104px 16px 54px"}}}
        @media(max-width:560px){.mcp-controls{grid-template-columns:1fr}.mcp-coverage{grid-template-columns:1fr 1fr}}
        @media(prefers-reduced-motion:reduce){.mcp-chart *,.mcp-chart:before,.mcp-chart:after{animation:none!important;transition:none!important}}
      `}</style>
      <div className="mcp-wrap">
        <div className="mcp-kicker">{t.kicker} · {t.updated} {formatDate(SUMMARY.generatedAt, lang)}</div>
        <h2 className="mcp-title">{t.title}</h2>
        {!compact && <p className="mcp-descriptor">{t.descriptor}</p>}
        <p className="mcp-sub">{compact ? t.compact : t.sub}</p>
        {!compact && (
          <div className="mcp-hire">
            <p>{t.hireText}</p>
            <div className="mcp-hire-actions">
              <Link className="mcp-hire-btn" href="/contact">{t.hireButton} →</Link>
              <span>{t.hireOr}{" "}
                <a className="mcp-hire-mail" href="mailto:zanvexistech@gmail.com">zanvexistech@gmail.com</a>
              </span>
            </div>
          </div>
        )}

        <div className="mcp-coverage" aria-label={t.total}>
          <div><b>{coverage.total.toLocaleString(lang === "pt" ? "pt-BR" : "en-US")}</b><span>{t.total}</span></div>
          <div><b>{coverage.inspected}</b><span>{t.inspected}</span></div>
          <div><b>{coverage.discovered.toLocaleString(lang === "pt" ? "pt-BR" : "en-US")}</b><span>{t.pendingCount}</span></div>
          <div><b>{(coverage.networks.solana || 0).toLocaleString(lang === "pt" ? "pt-BR" : "en-US")}</b><span>{t.solana}</span></div>
        </div>
        <p className="mcp-sealline">{t.sealLine}: {t.guarded} {coverage.seals.guarded} · {t.elevated} {coverage.seals.elevated} · {t.high} {coverage.seals.high} · {t.pending} {coverage.seals.pending.toLocaleString(lang === "pt" ? "pt-BR" : "en-US")} · {coverage.curated.total} {t.curatedLine} ({coverage.curated.inspected} + {coverage.curated.pending})</p>
        <p className="mcp-daily">{t.daily}</p>

        <svg className="mcp-route" viewBox="0 0 1000 180" role="img" aria-label={`${t.agent} → ${t.gate} → ${t.wallet}`}>
          <path d="M70 128 C250 30 420 150 560 82 S850 42 930 96" fill="none" stroke="#f4ead2" strokeWidth="4" className="dash" />
          <circle cx="70" cy="128" r="28" fill="#2e8b72" /><text x="70" y="172" textAnchor="middle" fill="#f4ead2" fontWeight="800">{t.agent}</text>
          <circle cx="560" cy="82" r="34" fill="#d7a94f" /><text x="560" y="88" textAnchor="middle" fill="#102a33" fontWeight="900">MCP</text>
          <text x="560" y="140" textAnchor="middle" fill="#f4ead2" fontWeight="800">{t.gate}</text>
          <rect x="892" y="62" width="76" height="56" rx="8" fill="#f4ead2" /><circle cx="930" cy="90" r="13" fill="#073642" />
          <text x="930" y="150" textAnchor="middle" fill="#f4ead2" fontWeight="800">{t.wallet}</text>
          <g className="mcp-ship"><path d="M300 92 L350 92 L338 112 L312 112 Z" fill="#f4ead2" /><path d="M325 92 L325 48 L352 88 Z" fill="#d7a94f" /></g>
          <g className="mcp-compass"><circle cx="910" cy="38" r="26" fill="none" stroke="#d7a94f" strokeWidth="3" /><path d="M910 14 L918 38 L910 62 L902 38Z" fill="#d7a94f" /></g>
          <text x="250" y="158" fill="#ff9a82" fontWeight="900">{selected?.seal === "high" ? t.reef : t.safe}</text>
        </svg>

        {!compact && <div className="mcp-finding">{finding}</div>}
        {!compact && loadState === "loading" && <p className="mcp-status">{t.loading}</p>}
        {!compact && loadState === "error" && <p className="mcp-status">{t.loadError}</p>}

        <div className="mcp-controls">
          <input aria-label={t.search} placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} />
          {!compact && (
            <>
              <select aria-label={t.allTiers} value={tier} onChange={(e) => setTier(e.target.value as typeof tier)}>
                <option value="all">{t.allTiers} ({coverage.total})</option>
                <option value="inspected">{t.inspectedOnly} ({coverage.inspected})</option>
                <option value="executes">{t.executes} ({coverage.executes})</option>
                <option value="custody">{t.custodyTier} ({coverage.custody})</option>
                <option value="payment">{t.payment} ({coverage.payment})</option>
                <option value="adjacent">{t.adjacent} ({coverage.adjacent})</option>
              </select>
              <select aria-label={t.allNetworks} value={network} onChange={(e) => setNetwork(e.target.value)}>
                <option value="all">{t.allNetworks}</option>
                {Object.entries(coverage.networks).sort((a, b) => b[1] - a[1]).map(([name, count]) => (
                  <option key={name} value={name}>{name} ({count})</option>
                ))}
              </select>
              <select aria-label={t.allCategories} value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">{t.allCategories}</option>
                {Object.entries(coverage.categories).sort((a, b) => b[1] - a[1]).map(([name, count]) => (
                  <option key={name} value={name}>{name} ({count})</option>
                ))}
              </select>
              <select aria-label={t.allSeals} value={seal} onChange={(e) => setSeal(e.target.value as typeof seal)}>
                <option value="all">{t.allSeals}</option>
                <option value="guarded">{t.guarded} ({coverage.seals.guarded})</option>
                <option value="elevated">{t.elevated} ({coverage.seals.elevated})</option>
                <option value="high">{t.high} ({coverage.seals.high})</option>
                <option value="pending">{t.pending} ({coverage.seals.pending})</option>
              </select>
              <select aria-label={t.allStatuses} value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
                <option value="all">{t.allStatuses}</option>
                <option value="inspected">{t.statusInspected} ({coverage.inspected})</option>
                <option value="pending">{t.statusPending} ({coverage.discovered})</option>
              </select>
            </>
          )}
        </div>

        <p className="mcp-status" aria-live="polite">{t.showing} {compact ? Math.min(4, rows.length) : `${rows.length ? (safePage - 1) * PAGE_SIZE + 1 : 0}–${Math.min(safePage * PAGE_SIZE, rows.length)}`} {t.of} {(compact ? coverage.inspected : rows.length).toLocaleString(lang === "pt" ? "pt-BR" : "en-US")}{compact ? "" : ` · ${t.page} ${safePage} ${t.of} ${pageCount}`}</p>
        <div className="mcp-grid">
          <div>
            {rows.length ? (compact ? rows.slice(0, 4) : pageRows).map((record) => (
              <button key={record.id} className={`mcp-row ${selected && record.id === selected.id ? "active" : ""}`} onClick={() => setSelectedId(record.id)}>
                <span>
                  <b>{record.name}</b>
                  <small>{[record.maker, tierLabel(record.tier), record.networks.join(", ")].filter(Boolean).join(" · ")}</small>
                  <small>{record.description.slice(0, 150)}</small>
                </span>
                <span className={`mcp-seal seal-${record.seal}`}>{sealLabel(record.seal)}</span>
              </button>
            )) : <p>{t.none}</p>}
            {!compact && pageCount > 1 && (
              <div className="mcp-pager">
                <button disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>{t.prev}</button>
                <span>{t.page} {safePage} {t.of} {pageCount}</span>
                <button disabled={safePage >= pageCount} onClick={() => setPage(safePage + 1)}>{t.next}</button>
              </div>
            )}
          </div>

          {selected && (
            <article className="mcp-detail" aria-live="polite">
              <span className={`mcp-seal seal-${selected.seal}`}>{sealLabel(selected.seal)}</span>
              <h3>{selected.name}</h3>
              <p><strong>{tierLabel(selected.tier)}.</strong> {t.tierMeaning[selected.tier]}</p>
              {selected.inspection && (
                <div className="mcp-depth"><i style={{ left: `calc(${selected.inspection.depth}% - 2px)` }} /></div>
              )}
              <dl>
                {selected.inspection ? (
                  <>
                    <dt>{t.custody}</dt><dd>{selected.inspection.custody[lang]}</dd>
                    {!compact && <><dt>{t.signing}</dt><dd>{selected.inspection.signing[lang]}</dd>
                    <dt>{t.guardrail}</dt><dd>{selected.inspection.guardrail[lang]}</dd></>}
                    <dt>{t.controlType}</dt><dd>{(selected.controlTypes || ["unknown"]).map((type) => controlLabels[lang][type]).join(", ")}</dd>
                    <dt>{t.verdict}</dt><dd>{selected.inspection.verdict[lang]}</dd>
                  </>
                ) : (
                  <>
                    <dt>{t.description}</dt><dd>{selected.description || "—"}</dd>
                    <dt>{t.actions}</dt><dd>{selected.actions.length ? selected.actions.join(", ") : "—"}</dd>
                  </>
                )}
                {selected.evidence && !selected.inspection && (
                  <>
                    <dt>{t.autoSeal}</dt>
                    <dd>{t.custodyEvidence}: {selected.evidence.custody} · {t.controlType}: {(selected.evidence.controlTypes || selected.controlTypes || ["unknown"]).map((type) => controlLabels[lang][type]).join(", ")} · {t.checked} {formatDate(selected.evidence.checkedDate, lang)}</dd>
                    {selected.evidence.snippet && <><dt>{t.evidence}</dt><dd className="mcp-evidence">{selected.evidence.snippet}</dd></>}
                    {selected.evidence.guardSnippet && <><dt>{t.guardEvidence}</dt><dd className="mcp-evidence">{selected.evidence.guardSnippet}</dd></>}
                  </>
                )}
                {selected.inspection && <><dt>{t.humanSeal}</dt><dd>{formatDate(selected.inspection.checkedAt, lang)}</dd></>}
                {!compact && (
                  <>
                    <dt>{t.version}</dt><dd>{selected.version || "—"}</dd>
                    <dt>{t.lastUpdated}</dt><dd>{formatDate(selected.updatedAt, lang)}</dd>
                    <dt>{t.firstSeen}</dt><dd>{formatDate(selected.firstSeenAt, lang)}</dd>
                    <dt>{t.lastSeen}</dt><dd>{formatDate(selected.lastSeenAt, lang)}</dd>
                  </>
                )}
              </dl>
              <p>
                <strong>{t.sources}:</strong>{" "}
                {selected.sources.map((source, index) => (
                  <span key={`${source.kind}-${source.url}`}>
                    {index > 0 ? " · " : ""}
                    <a href={source.url} target="_blank" rel="noreferrer">{source.kind} ↗</a>
                  </span>
                ))}
              </p>
              {!compact && recentChanges.some((c) => c.id === selected.id) && (
                <p><strong>{t.history}:</strong><br />
                  {recentChanges.filter((c) => c.id === selected.id).slice(0, 5).map((c, i) => (
                    <span key={i}>{formatDate(c.at, lang)} — {c.type}<br /></span>
                  ))}
                </p>
              )}
              {compact && (
                <Link className="mcp-open" href={query ? `/mcp-fiscal?q=${encodeURIComponent(query)}` : "/mcp-fiscal"}>
                  {t.open} →
                </Link>
              )}
            </article>
          )}
        </div>

        {!compact && (
          <div className="mcp-below">
            <div>
              <h2>{t.method}</h2><p>{t.methodText}</p>
              <p><strong>{t.sources}:</strong></p>
              <ul>
                {SUMMARY.sources.map((source) => (
                  <li key={source.kind}>
                    {source.label}: {source.kept.toLocaleString(lang === "pt" ? "pt-BR" : "en-US")}
                    {source.partial ? ` — ${t.partial}` : ""}
                  </li>
                ))}
              </ul>
              <p><strong>{t.recent}:</strong></p>
              <ul>
                {SUMMARY.recentChanges.slice(0, 8).map((change, index) => (
                  <li key={`${change.at}-${index}`}>
                    {formatDate(change.at, lang)} — {change.type === "baseline" ? `${t.baseline}: ${change.count}` : `${change.type}: ${change.name || ""}`}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>{t.limits}</h2><p>{t.limitsText}</p><p>{finding}</p>
              <h2>{t.submit}</h2><p>{t.submitText}</p>
              <a className="mcp-open" href={submitHref}>{t.submit} →</a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

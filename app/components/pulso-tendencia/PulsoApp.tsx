"use client";

// Pulso de Tendência / Trend Pulse — public, read-only copy of the daily
// trend-pullback readings, recomputed Zanvexis-side from public sources.
// No password, no writes, no books/journal/push/Telegram, no Long Tail.
// Language comes from the site i18n provider (PT | EN toggle persists);
// this component renders both languages itself, hence data-no-translate.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";
import styles from "./PulsoApp.module.css";

const S = styles as Record<string, string>;
type Lang = "pt" | "en";
export type PulsoView =
  | "inicio" | "acoes" | "mercados" | "avisos" | "sinais"
  | "grafico" | "crash" | "coleta" | "eventos" | "config";

const VIEWS: { id: PulsoView; path: string; pt: string; en: string; ic: string }[] = [
  { id: "inicio", path: "/pulso-tendencia", pt: "Início", en: "Home", ic: "⌂" },
  { id: "acoes", path: "/pulso-tendencia/acoes", pt: "Ações", en: "Stocks", ic: "▦" },
  { id: "mercados", path: "/pulso-tendencia/mercados", pt: "Mercados", en: "Markets", ic: "◈" },
  { id: "sinais", path: "/pulso-tendencia/sinais", pt: "Sinais", en: "Signals", ic: "▤" },
  { id: "grafico", path: "/pulso-tendencia/grafico", pt: "Gráfico", en: "Chart", ic: "⌁" },
  { id: "crash", path: "/pulso-tendencia/crash", pt: "Crash", en: "Crash", ic: "▽" },
  { id: "coleta", path: "/pulso-tendencia/coleta", pt: "Coleta", en: "Collection", ic: "◎" },
  { id: "eventos", path: "/pulso-tendencia/eventos", pt: "Eventos", en: "Events", ic: "◷" },
  { id: "config", path: "/pulso-tendencia/config", pt: "Config", en: "Settings", ic: "⚙" },
  { id: "avisos", path: "/pulso-tendencia/avisos", pt: "Avisos", en: "Alerts", ic: "!" },
];
const MORE: PulsoView[] = ["crash", "eventos", "coleta", "sinais", "grafico", "config"];

const T = {
  pt: {
    title: "Pulso de Tendência", sub: "Zanvexis · ferramenta pública",
    updated: "Atualizado", stale: "Sem atualização desde", degraded: "Atualizado com falhas de fonte",
    loading: "Carregando os dados públicos…", loadError: "Não consegui carregar os dados agora.",
    retry: "Tentar de novo", lastCandle: "último candle fechado",
    search: "Buscar símbolo ou nome…", clear: "Limpar", results: "resultados",
    nothingFound: "Nada encontrado para", noData: "Ainda não chegaram dados desta seção.",
    observation: "em observação, sem prova", candidate: "candidato", follow: "só acompanhar",
    waiting: "Esperando o gatilho", open: "Trades abertos", closedRecent: "Fechados recentes",
    trigger: "gatilho", stop: "stop", target: "alvo", limit: "limite", price: "preço",
    deadline: "vale até", distance: "distância do gatilho", result: "resultado",
    buy: "Compra", sell: "Venda", signalDay: "dia do sinal", entry: "entrada",
    how: "Como funciona", limits: "Limites — leia antes de usar qualquer número daqui",
    more: "Mais", close: "Fechar", all: "Tudo", daily: "diário", weekly: "semanal",
    trend: "tendência", up: "alta", down: "baixa", side: "lateral",
    day: "dia", week: "semana", viewChart: "Ver gráfico", detail: "detalhe",
    notFound: "Esta página não existe. Mostrando o Início.",
    staleBanner: "Os números abaixo são os últimos recebidos. Confira antes de qualquer decisão.",
    sourceNote: "Dados recalculados na Zanvexis a partir de fontes públicas (Yahoo, Binance, alternative.me, Nasdaq, RSS). Não é o painel privado e nada aqui é recomendação de compra ou venda.",
  },
  en: {
    title: "Trend Pulse", sub: "Zanvexis · public tool",
    updated: "Updated", stale: "No update since", degraded: "Updated with source failures",
    loading: "Loading the public data…", loadError: "Could not load the data right now.",
    retry: "Retry", lastCandle: "last closed candle",
    search: "Search symbol or name…", clear: "Clear", results: "results",
    nothingFound: "Nothing found for", noData: "No data has arrived for this section yet.",
    observation: "observation only, unproven", candidate: "candidate", follow: "watch only",
    waiting: "Waiting for the trigger", open: "Open trades", closedRecent: "Recently closed",
    trigger: "trigger", stop: "stop", target: "target", limit: "limit", price: "price",
    deadline: "valid until", distance: "distance to trigger", result: "result",
    buy: "Buy", sell: "Sell", signalDay: "signal day", entry: "entry",
    how: "How it works", limits: "Limits — read before using any number here",
    more: "More", close: "Close", all: "All", daily: "daily", weekly: "weekly",
    trend: "trend", up: "up", down: "down", side: "sideways",
    day: "day", week: "week", viewChart: "View chart", detail: "detail",
    notFound: "This page does not exist. Showing Home.",
    staleBanner: "The numbers below are the last ones received. Check before any decision.",
    sourceNote: "Data recomputed at Zanvexis from public sources (Yahoo, Binance, alternative.me, Nasdaq, RSS). This is not the private dashboard and nothing here is a buy or sell recommendation.",
  },
} as const;

type Dict = (typeof T)["pt"];
const fmt = (lang: Lang, v: number | null | undefined, digits = 2) =>
  v == null || !Number.isFinite(v)
    ? "—"
    : v.toLocaleString(lang === "pt" ? "pt-BR" : "en-US", {
        minimumFractionDigits: Math.abs(v) >= 1000 ? 0 : digits,
        maximumFractionDigits: Math.abs(v) >= 1000 ? 0 : digits,
      });
const fmtPct = (lang: Lang, v: number | null | undefined) =>
  v == null || !Number.isFinite(v) ? "—" : `${v > 0 ? "+" : ""}${fmt(lang, v, 1)}%`;
const fmtR = (lang: Lang, v: number | null | undefined) =>
  v == null || !Number.isFinite(v) ? "—" : `${v > 0 ? "+" : ""}${fmt(lang, v, 2)}R`;
const fmtDate = (lang: Lang, ms: number | null | undefined) =>
  ms ? new Date(ms).toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", { timeZone: "UTC" }) : "—";
const fmtDateTime = (lang: Lang, ms: number | null | undefined) =>
  ms
    ? new Date(ms).toLocaleString(lang === "pt" ? "pt-BR" : "en-US", {
        timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit",
        hour: "2-digit", minute: "2-digit",
      })
    : "—";
const ago = (lang: Lang, ms: number) => {
  const mins = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (mins < 60) return lang === "pt" ? `há ${mins} min` : `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 48) return lang === "pt" ? `há ${hours} h` : `${hours} h ago`;
  const days = Math.round(hours / 24);
  return lang === "pt" ? `há ${days} dias` : `${days} days ago`;
};
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const trendWord = (t: Dict, v: string) => (v === "alta" ? t.up : v === "baixa" ? t.down : t.side);
const statusWord = (lang: Lang, s: string) =>
  ({
    sinal: lang === "pt" ? "esperando o gatilho" : "waiting for trigger",
    aberto: lang === "pt" ? "aberto" : "open",
    alvo: lang === "pt" ? "bateu o alvo" : "hit target",
    stop: lang === "pt" ? "bateu o stop" : "hit stop",
    prazo: lang === "pt" ? "saiu pelo prazo" : "time exit",
  } as Record<string, string>)[s] ?? s;
const roleWord = (t: Dict, r: string) =>
  r === "candidato" ? t.candidate : r === "acompanhar" ? t.follow : t.observation;
const patternWord = (lang: Lang, p: string) =>
  p === "trap"
    ? lang === "pt" ? "trap (rompeu o fundo e fechou acima)" : "trap (broke the low, closed back above)"
    : p;

function useQueryState(key: string, initial: string) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get(key);
    if (q != null) setValue(q);
  }, [key]);
  const set = useCallback(
    (next: string) => {
      setValue(next);
      const url = new URL(window.location.href);
      if (next) url.searchParams.set(key, next);
      else url.searchParams.delete(key);
      window.history.replaceState(null, "", url.toString());
    },
    [key],
  );
  return [value, set] as const;
}

type Candle = [number, number, number, number, number];

function Chart({
  lang, candles, ema, levels, height = 340,
}: {
  lang: Lang;
  candles: Candle[];
  ema?: ([number | null, number | null])[];
  levels?: { label: string; value: number; color: string; dash?: boolean }[];
  height?: number;
}) {
  const [period, setPeriod] = useState(126);
  const [hover, setHover] = useState<number | null>(null);
  const [asTable, setAsTable] = useState(false);
  const data = candles.slice(-period);
  const emaData = ema ? ema.slice(-period) : undefined;
  const W = 1100;
  const H = height;
  const padR = 92;
  const padL = 8;
  const padT = 14;
  const padB = 26;
  const prices = data.flatMap((c) => [c[2], c[3]]);
  (levels ?? []).forEach((l) => prices.push(l.value));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const span = max - min || 1;
  const y = (v: number) => padT + ((max - v) / span) * (H - padT - padB);
  const step = (W - padL - padR) / Math.max(data.length, 1);
  const x = (i: number) => padL + step * (i + 0.5);
  const line = (idx: 0 | 1) =>
    emaData
      ? emaData
          .map((e, i) => (e[idx] == null ? null : `${x(i).toFixed(1)},${y(e[idx] as number).toFixed(1)}`))
          .filter(Boolean)
          .join(" ")
      : "";
  const hoverCandle = hover != null ? data[hover] : data[data.length - 1];
  const hoverEma = hover != null ? emaData?.[hover] : emaData?.[emaData.length - 1];
  if (!data.length) return <div className={S.empty}>{lang === "pt" ? "Sem candles para desenhar." : "No candles to draw."}</div>;
  return (
    <div className={S.chartbox}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        {[[63, "3m"], [126, "6m"], [252, "1a"], [10000, lang === "pt" ? "tudo" : "all"]].map(([n, label]) => (
          <button key={label as string} type="button" className={`${S.fbtn} ${period === n ? S.on : ""}`}
            style={{ minHeight: 40 }} onClick={() => { setPeriod(n as number); setHover(null); }}>
            {label as string}
          </button>
        ))}
        <button type="button" className={S.fbtn} style={{ minHeight: 40 }} onClick={() => setAsTable(!asTable)}>
          {lang === "pt" ? "Ver como tabela" : "View as table"}
        </button>
        <span aria-live="polite" style={{ marginLeft: "auto", fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
          {hoverCandle
            ? `${fmtDate(lang, hoverCandle[0])} · O ${fmt(lang, hoverCandle[1])} H ${fmt(lang, hoverCandle[2])} L ${fmt(lang, hoverCandle[3])} C ${fmt(lang, hoverCandle[4])}` +
              (hoverEma ? ` · EMA8 ${fmt(lang, hoverEma[0])} · EMA80 ${fmt(lang, hoverEma[1])}` : "")
            : ""}
        </span>
      </div>
      {asTable ? (
        <div className={S.tablewrap}>
          <table className={S.plain}>
            <thead><tr><th>{lang === "pt" ? "Data" : "Date"}</th><th>O</th><th>H</th><th>L</th><th>C</th><th>EMA8</th><th>EMA80</th></tr></thead>
            <tbody>
              {data.slice(-30).map((c, i) => {
                const e = emaData?.[data.length - Math.min(30, data.length) + i];
                return (
                  <tr key={c[0]}><td>{fmtDate(lang, c[0])}</td><td>{fmt(lang, c[1])}</td><td>{fmt(lang, c[2])}</td>
                    <td>{fmt(lang, c[3])}</td><td>{fmt(lang, c[4])}</td><td>{fmt(lang, e?.[0])}</td><td>{fmt(lang, e?.[1])}</td></tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} role="img" tabIndex={0}
          aria-label={lang === "pt" ? "Gráfico de candles com médias de 8 e 80" : "Candle chart with 8 and 80 averages"}
          onMouseLeave={() => setHover(null)}
          onMouseMove={(ev) => {
            const rect = (ev.currentTarget as SVGSVGElement).getBoundingClientRect();
            const px = ((ev.clientX - rect.left) / rect.width) * W;
            const i = Math.floor((px - padL) / step);
            setHover(Math.max(0, Math.min(data.length - 1, i)));
          }}
          onKeyDown={(ev) => {
            if (ev.key === "ArrowLeft") setHover(Math.max(0, (hover ?? data.length - 1) - 1));
            if (ev.key === "ArrowRight") setHover(Math.min(data.length - 1, (hover ?? data.length - 1) + 1));
          }}>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={padL} x2={W - padR} y1={padT + f * (H - padT - padB)} y2={padT + f * (H - padT - padB)} stroke="#c4d2dc" strokeWidth="1" />
          ))}
          {data.map((c, i) => {
            const up = c[4] >= c[1];
            const color = up ? "#0e7a4d" : "#c62f2f";
            const bw = Math.max(1.5, step * 0.62);
            return (
              <g key={c[0]}>
                <line x1={x(i)} x2={x(i)} y1={y(c[2])} y2={y(c[3])} stroke={color} strokeWidth="1.4" />
                <rect x={x(i) - bw / 2} y={y(Math.max(c[1], c[4]))} width={bw}
                  height={Math.max(1.5, Math.abs(y(c[1]) - y(c[4])))} fill={color} />
              </g>
            );
          })}
          {emaData && <polyline points={line(1)} fill="none" stroke="#5a6d7a" strokeWidth="2.6" />}
          {emaData && <polyline points={line(0)} fill="none" stroke="#0b5fa5" strokeWidth="3" />}
          {(levels ?? []).map((l) => (
            <g key={l.label}>
              <line x1={padL} x2={W - padR} y1={y(l.value)} y2={y(l.value)} stroke={l.color}
                strokeWidth="2.4" strokeDasharray={l.dash ? "8 6" : undefined} />
              <text x={W - padR + 8} y={y(l.value) + 5} fill={l.color} fontSize="15" fontWeight="800">
                {l.label} {fmt(lang, l.value)}
              </text>
            </g>
          ))}
          {hover != null && <line x1={x(hover)} x2={x(hover)} y1={padT} y2={H - padB} stroke="#12202b" strokeWidth="1" strokeDasharray="4 4" />}
          <text x={padL} y={H - 6} fill="#5a6d7a" fontSize="13" fontWeight="700">{fmtDate(lang, data[0][0])}</text>
          <text x={W - padR - 90} y={H - 6} fill="#5a6d7a" fontSize="13" fontWeight="700">{fmtDate(lang, data[data.length - 1][0])}</text>
        </svg>
      )}
      <div className={S.legend}>
        <span><i style={{ background: "#0b5fa5" }} />{lang === "pt" ? "média de 8 (EMA8)" : "8 average (EMA8)"}</span>
        <span><i style={{ background: "#5a6d7a" }} />{lang === "pt" ? "média de 80 (EMA80)" : "80 average (EMA80)"}</span>
        <span>{lang === "pt"
          ? "alta = preço acima da média de 8, e a de 8 acima da de 80"
          : "uptrend = price above the 8 average, and the 8 above the 80"}</span>
      </div>
    </div>
  );
}

function PullbackMark() {
  return (
    <svg className={S.mark} width="54" height="38" viewBox="0 0 54 38" aria-hidden="true">
      <path d="M2 34 L18 12 L26 22 L52 4" fill="none" stroke="#12202b" strokeWidth="5" strokeLinejoin="round" />
      <path d="M2 36 L20 20 L28 27 L52 12" fill="none" stroke="#0b5fa5" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function Section({ title, count, note, children }: { title: string; count?: number; note?: string; children: React.ReactNode }) {
  return (
    <section className={S.section}>
      <div className={S["section-head"]}>
        <h2>{title}</h2>
        {count != null && <span className={S.count}>({count})</span>}
        {note && <span className={S.note}>{note}</span>}
      </div>
      {children}
    </section>
  );
}

function Bar({ label, points, weight, lang }: { label: string; points: number; weight: number; lang: Lang }) {
  const color = points >= 65 ? S.red : points >= 40 ? S.amber : "";
  return (
    <div className={S["bar-row"]}>
      <span>{label}</span>
      <span className={S["bar-track"]}><span className={`${S["bar-fill"]} ${color}`} style={{ width: `${Math.min(100, Math.max(0, points))}%` }} /></span>
      <b style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
        {fmt(lang, points, 0)}/100 · {lang === "pt" ? "peso" : "w"} {weight}
      </b>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;

function signalLevels(lang: Lang, t: Dict, item: Any) {
  const trigger = item.signal_trigger ?? item.trigger;
  const risk = Math.abs(trigger - item.stop);
  const limit = item.side === "long" ? trigger + 0.5 * risk : trigger - 0.5 * risk;
  return [
    { label: t.trigger, value: trigger, color: "#c77400" },
    { label: t.limit, value: limit, color: "#c77400", dash: true },
    { label: t.stop, value: item.stop, color: "#c62f2f" },
    { label: t.target, value: item.target, color: "#0e7a4d" },
  ];
}

function SignalRow({ lang, t, asset, item, showObs }: { lang: Lang; t: Dict; asset: Any; item: Any; showObs: boolean }) {
  const [open, setOpen] = useState(false);
  const trigger = item.signal_trigger ?? item.trigger;
  const risk = Math.abs(trigger - item.stop);
  const limit = item.side === "long" ? trigger + 0.5 * risk : trigger - 0.5 * risk;
  const isCandidateDaily = item.role === "candidato" && item.tf === "1d";
  const dist = asset?.price && trigger ? ((asset.price / trigger - 1) * 100) : null;
  if (!showObs && item.role !== "candidato") return null;
  return (
    <div className={S.row}>
      <button type="button" className={S["row-main"]} onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className={`${S.chip} ${item.side === "long" ? S["chip-green"] : S["chip-red"]}`}>
          {item.side === "long" ? t.buy : t.sell}
        </span>
        <span className={S.sym}>{asset?.symbol ?? item.key.split("|")[0]}</span>
        <span className={S.name}>{asset?.name ?? ""}</span>
        <span className={`${S.chip} ${item.status === "sinal" ? S["chip-amber"] : item.status === "aberto" ? S["chip-sky"] : ""}`}>
          {statusWord(lang, item.status)}
        </span>
        <span className={S.chip}>{item.tf === "1w" ? t.weekly : t.daily}</span>
        <span className={`${S.chip} ${isCandidateDaily ? S["chip-bone"] : ""}`}>{roleWord(t, item.role)}</span>
        <span className={S.nums}>
          <span className={S.num}><b>{fmt(lang, trigger)}</b><span>{t.trigger}</span></span>
          <span className={S.num}><b>{fmt(lang, item.stop)}</b><span>{t.stop}</span></span>
          <span className={S.num}><b>{fmt(lang, item.target)}</b><span>{t.target}</span></span>
          {item.r != null
            ? <span className={S.num}><b className={item.r >= 0 ? S.up : S.down}>{fmtR(lang, item.r)}</b><span>{t.result}</span></span>
            : <span className={S.num}><b>{fmtPct(lang, dist)}</b><span>{t.distance}</span></span>}
        </span>
      </button>
      {open && (
        <div className={S.detail}>
          <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
            {patternWord(lang, item.pattern)} · {t.signalDay} {fmtDate(lang, item.signal_ms)}
            {item.deadline_ms ? ` · ${t.deadline} ${fmtDateTime(lang, item.deadline_ms)} (Brasília)` : ""}
            {item.entry_ms ? ` · ${t.entry} ${fmtDate(lang, item.entry_ms)} @ ${fmt(lang, item.trigger)}` : ""}
            {item.exit_ms ? ` · ${lang === "pt" ? "saída" : "exit"} ${fmtDate(lang, item.exit_ms)} @ ${fmt(lang, item.exit)}` : ""}
          </p>
          {isCandidateDaily ? (
            <div className={S.execbox}>
              {lang === "pt" ? (
                <><b>Não comprar hoje.</b> Deixar ordem limitada para a <b>abertura do próximo pregão</b>, até{" "}
                <b>gatilho + 0,5R = {fmt(lang, limit)}</b>. Acima disso, não perseguir: a compra fica de fora.
                R = gatilho − stop = {fmt(lang, risk)}; alvo = 2R. Comprar tarde no mesmo dia matou a vantagem
                (−0,02R); a abertura seguinte com limite sobreviveu (+0,34R/+0,35R no estudo).</>
              ) : (
                <><b>Do not buy today.</b> Leave a limit order for the <b>next session&apos;s open</b>, up to{" "}
                <b>trigger + 0.5R = {fmt(lang, limit)}</b>. Above that, do not chase: the buy is skipped.
                R = trigger − stop = {fmt(lang, risk)}; target = 2R. Buying late the same day killed the edge
                (−0.02R); the next-open limit survived (+0.34R/+0.35R in the study).</>
              )}
            </div>
          ) : (
            <div className={S.obsbox}>
              {lang === "pt"
                ? "Só observação: este sinal não é o setup diário provado, não gera alerta na ferramenta real e não tem instrução de compra."
                : "Observation only: this is not the proven daily setup, it raises no alert in the real tool and carries no buy instruction."}
            </div>
          )}
          {asset?.daily && (
            <Chart lang={lang} candles={asset.daily} ema={asset.ema_daily} levels={signalLevels(lang, t, item)} height={300} />
          )}
          {asset?.symbol && (
            <p>
              <Link href={`/pulso-tendencia/grafico?ativo=${encodeURIComponent(asset.symbol)}`} style={{ color: "#0b5fa5", fontWeight: 800 }}>
                {t.viewChart} →
              </Link>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function allSignals(data: Any) {
  const out: { asset: Any; item: Any }[] = [];
  for (const asset of data?.markets?.assets ?? [])
    for (const item of asset.stormer ?? []) out.push({ asset, item });
  return out;
}
function cryptoSignals(data: Any) {
  const out: { asset: Any; item: Any }[] = [];
  for (const asset of data?.crypto?.assets ?? [])
    for (const item of asset.stormer ?? []) out.push({ asset, item });
  return out;
}

function InicioView({ lang, t, data, showObs }: { lang: Lang; t: Dict; data: Any; showObs: boolean }) {
  const sigs = allSignals(data);
  const waiting = sigs.filter(({ item }) => item.role === "candidato" && item.tf === "1d" && item.status === "sinal");
  const openCand = sigs.filter(({ item }) => item.role === "candidato" && item.tf === "1d" && item.status === "aberto");
  const actions = [...waiting, ...openCand];
  const fg = data.fear_greed;
  const moodC = data.mood?.cripto;
  const moodA = data.mood?.acoes;
  const trendCount = (group: string, trend: string) =>
    (data.markets.assets ?? []).filter((a: Any) => a.group === group && a.trend === trend).length;
  const news = [
    ...(moodC?.items ?? []).map((i: Any) => ({ ...i, market: lang === "pt" ? "cripto" : "crypto" })),
    ...(moodA?.items ?? []).map((i: Any) => ({ ...i, market: lang === "pt" ? "ações" : "stocks" })),
  ].sort((a, b) => b.level - a.level || b.ms - a.ms).slice(0, 8);
  return (
    <>
      <Section title={lang === "pt" ? "O que fazer agora" : "What to do now"} count={actions.length}
        note={lang === "pt" ? "só o setup diário provado" : "only the proven daily setup"}>
        {actions.length === 0 ? (
          <div className={S.empty}>
            <b>{lang === "pt" ? "Nada a fazer agora." : "Nothing to do now."}</b>{" "}
            {lang === "pt"
              ? `${waiting.length} sinais esperando o gatilho, ${openCand.length} trades abertos do setup diário.`
              : `${waiting.length} signals waiting for the trigger, ${openCand.length} open daily-setup trades.`}
          </div>
        ) : actions.map(({ asset, item }) => (
          <SignalRow key={item.key} lang={lang} t={t} asset={asset} item={item} showObs={showObs} />
        ))}
      </Section>

      <div className={S.grid2}>
        <Section title={lang === "pt" ? "Leitura do dia — Cripto" : "Daily reading — Crypto"}>
          {(data.crypto.assets ?? []).map((a: Any) => (
            <div className={S.kv} key={a.symbol}>
              <span>{a.name} · {trendWord(t, a.trend)}</span>
              <b>{fmt(lang, a.price)} <span className={a.change_day >= 0 ? S.up : S.down}>{fmtPct(lang, a.change_day)}</span></b>
            </div>
          ))}
          <p className={S.muted} style={{ fontWeight: 700 }}>
            {lang === "pt"
              ? "Sinais cripto são observação: o trap cripto não passou no teste (+0,03R até out/2024, −0,13R depois)."
              : "Crypto signals are observation only: the crypto trap did not pass testing (+0.03R to Oct/2024, −0.13R after)."}
          </p>
        </Section>
        <Section title={lang === "pt" ? "Leitura do dia — Ações" : "Daily reading — Stocks"}>
          <div className={S.kv}><span>{lang === "pt" ? "EUA em alta / baixa / lateral" : "US up / down / sideways"}</span>
            <b>{trendCount("EUA", "alta")} / {trendCount("EUA", "baixa")} / {trendCount("EUA", "lateral")}</b></div>
          <div className={S.kv}><span>{lang === "pt" ? "Brasil em alta / baixa / lateral" : "Brazil up / down / sideways"}</span>
            <b>{trendCount("Brasil", "alta")} / {trendCount("Brasil", "baixa")} / {trendCount("Brasil", "lateral")}</b></div>
          <div className={S.kv}><span>S&amp;P 500</span>
            <b>{fmt(lang, data.spx?.price, 0)} <span className={(data.spx?.change_day ?? 0) >= 0 ? S.up : S.down}>{fmtPct(lang, data.spx?.change_day)}</span></b></div>
          <div className={S.kv}><span>{lang === "pt" ? "queda desde o topo (3 anos)" : "drawdown from 3y high"}</span>
            <b>{fmtPct(lang, data.spx ? -data.spx.drawdown : null)}</b></div>
          {data.events?.next && (
            <div className={S.kv}><span>{lang === "pt" ? "próximo evento" : "next event"}</span>
              <b>{data.events.next.description} · {fmtDate(lang, data.events.next.ms)}</b></div>
          )}
        </Section>
      </div>

      <Section title={lang === "pt" ? "Termômetro do mercado" : "Market thermometer"}
        note={lang === "pt" ? "notícias 24h (classificação simplificada) + medo e ganância" : "24h news (simplified classifier) + fear & greed"}>
        {fg ? (
          <div className={S["bar-row"]}>
            <span>{lang === "pt" ? "Medo e ganância" : "Fear & greed"}</span>
            <span className={S["bar-track"]}><span className={`${S["bar-fill"]} ${fg.value <= 25 ? S.red : fg.value >= 75 ? S.green : S.amber}`} style={{ width: `${fg.value}%` }} /></span>
            <b style={{ textAlign: "right" }}>{fg.value} · {fg.label}</b>
          </div>
        ) : <div className={S.empty}>{t.noData}</div>}
        {fg && <p className={S.muted} style={{ fontWeight: 700 }}>
          {lang === "pt" ? `Semana atrás ${fg.week_ago ?? "—"}, mês atrás ${fg.month_ago ?? "—"}. Termômetro nunca decide sozinho.`
            : `Week ago ${fg.week_ago ?? "—"}, month ago ${fg.month_ago ?? "—"}. A thermometer never decides alone.`}
        </p>}
        {moodC && <Bar lang={lang} label={lang === "pt" ? "Notícias cripto" : "Crypto news"} points={50 + moodC.score / 2} weight={moodC.up + moodC.down + moodC.unclear} />}
        {moodA && <Bar lang={lang} label={lang === "pt" ? "Notícias ações" : "Stock news"} points={50 + moodA.score / 2} weight={moodA.up + moodA.down + moodA.unclear} />}
        {data.crash_risk && (
          <p style={{ fontWeight: 800 }}>
            {lang === "pt" ? "Termômetro de crash" : "Crash thermometer"}: {fmt(lang, data.crash_risk.score, 0)}/100 ({data.crash_risk.band}) —{" "}
            <Link href="/pulso-tendencia/crash" style={{ color: "#0b5fa5" }}>{lang === "pt" ? "ver a página Crash" : "see the Crash page"}</Link>
            {" "}({t.observation})
          </p>
        )}
      </Section>

      <Section title={lang === "pt" ? "Notícias mais importantes (24h)" : "Top news (24h)"} count={news.length}>
        {news.length === 0 ? <div className={S.empty}>{t.noData}</div> : news.map((n: Any) => (
          <div className={`${S.row} ${S.news}`} key={n.link}>
            <span className={`${S.chip} ${n.lean === "alta" ? S["chip-green"] : n.lean === "queda" ? S["chip-red"] : ""}`}>
              {n.lean === "alta" ? t.up : n.lean === "queda" ? t.down : lang === "pt" ? "incerto" : "unclear"}
            </span>{" "}
            <span className={S.chip}>{n.market}</span>{" "}
            <a href={n.link} target="_blank" rel="noreferrer">{n.title}</a>
            <div className={S.muted} style={{ fontSize: 14, fontWeight: 700 }}>{n.source} · {ago(lang, n.ms)}</div>
          </div>
        ))}
      </Section>
    </>
  );
}

function AcoesView({ lang, t, data, showObs }: { lang: Lang; t: Dict; data: Any; showObs: boolean }) {
  const [q, setQ] = useQueryState("q", "");
  const [tf, setTf] = useQueryState("tf", "");
  const [role, setRole] = useQueryState("papel", "");
  const sigs = allSignals(data).filter(({ asset, item }) => {
    if (q && !norm(`${asset.symbol} ${asset.name}`).includes(norm(q))) return false;
    if (tf && item.tf !== tf) return false;
    if (role && item.role !== role) return false;
    return true;
  });
  const groups: [string, string][] = [
    [t.waiting, "sinal"], [t.open, "aberto"], [t.closedRecent, "fechado"],
  ];
  return (
    <>
      <div className={S.controls}>
        <input className={S.search} value={q} placeholder={t.search} aria-label={t.search}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Escape") setQ(""); }} />
        {[["", t.all], ["1d", t.daily], ["1w", t.weekly]].map(([v, label]) => (
          <button key={v} type="button" className={`${S.fbtn} ${tf === v ? S.on : ""}`} onClick={() => setTf(v)}>{label}</button>
        ))}
        {[["", t.all], ["candidato", t.candidate], ["acompanhar", t.follow]].map(([v, label]) => (
          <button key={v} type="button" className={`${S.fbtn} ${role === v ? S.on : ""}`} onClick={() => setRole(v)}>{label}</button>
        ))}
      </div>
      <p className={S.resultline}>{sigs.length} {t.results}. {lang === "pt"
        ? "Candidato = ganhou da base no teste. Semanal = só acompanhar, nunca alerta. Brasil não tem sinal (nada ganhou da base)."
        : "Candidate = beat the base rate in testing. Weekly = watch only, never an alert. Brazil has no signals (nothing beat the base)."}</p>
      {sigs.length === 0 && <div className={S.empty}><b>{t.nothingFound} “{q}”.</b> <button type="button" className={S.fbtn} onClick={() => { setQ(""); setTf(""); setRole(""); }}>{t.clear}</button></div>}
      {groups.map(([title, status]) => {
        const rows = sigs.filter(({ item }) =>
          status === "fechado" ? ["alvo", "stop", "prazo"].includes(item.status) : item.status === status);
        if (!rows.length) return null;
        return (
          <Section key={status} title={title} count={rows.length}>
            {rows.slice(0, status === "fechado" ? 40 : 100).map(({ asset, item }) => (
              <SignalRow key={item.key} lang={lang} t={t} asset={asset} item={item} showObs={showObs} />
            ))}
          </Section>
        );
      })}
    </>
  );
}

function MercadosView({ lang, t, data, defaultGroup }: { lang: Lang; t: Dict; data: Any; defaultGroup: string }) {
  const [q, setQ] = useQueryState("q", "");
  const [group, setGroup] = useState(defaultGroup || "EUA");
  const [sort, setSort] = useState("change_day");
  const assets = (data.markets.assets ?? [])
    .filter((a: Any) => a.group === group)
    .filter((a: Any) => !q || norm(`${a.symbol} ${a.name}`).includes(norm(q)))
    .sort((a: Any, b: Any) =>
      sort === "symbol" ? a.symbol.localeCompare(b.symbol) : (b[sort] ?? -999) - (a[sort] ?? -999));
  return (
    <>
      <div className={S.controls}>
        <input className={S.search} value={q} placeholder={t.search} aria-label={t.search}
          onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setQ(""); }} />
        {["EUA", "Brasil", "Cripto"].map((g) => (
          <button key={g} type="button" className={`${S.fbtn} ${group === g ? S.on : ""}`} onClick={() => setGroup(g)}>
            {g === "EUA" && lang === "en" ? "US" : g === "Brasil" && lang === "en" ? "Brazil" : g === "Cripto" && lang === "en" ? "Crypto" : g}
          </button>
        ))}
        {[["change_day", t.day], ["change_week", t.week], ["symbol", "A–Z"]].map(([v, label]) => (
          <button key={v} type="button" className={`${S.fbtn} ${sort === v ? S.on : ""}`} onClick={() => setSort(v)}>{label}</button>
        ))}
      </div>
      <p className={S.resultline}>{assets.length} {t.results} · {lang === "pt" ? "preço do último candle fechado, não cotação ao vivo" : "last closed candle price, not a live quote"}</p>
      {assets.length === 0 ? (
        <div className={S.empty}><b>{t.nothingFound} “{q}”.</b></div>
      ) : (
        <div className={S.tablewrap}>
          <table className={S.plain}>
            <thead><tr>
              <th>{lang === "pt" ? "Ativo" : "Asset"}</th><th>{t.price}</th><th>{t.day}</th><th>{t.week}</th>
              <th>{t.trend}</th><th>{t.weekly}</th><th>{lang === "pt" ? "sinais vivos" : "live signals"}</th>
            </tr></thead>
            <tbody>
              {assets.map((a: Any) => {
                const live = (a.stormer ?? []).filter((i: Any) => i.status === "sinal" || i.status === "aberto").length;
                return (
                  <tr key={a.symbol}>
                    <td><Link href={`/pulso-tendencia/mercados/${encodeURIComponent(a.symbol)}`}>{a.symbol}</Link>{" "}
                      <span className={S.muted}>{a.name}</span></td>
                    <td>{fmt(lang, a.price)} {a.currency === "BRL" ? "R$" : "US$"}</td>
                    <td className={a.change_day >= 0 ? S.up : S.down}>{fmtPct(lang, a.change_day)}</td>
                    <td className={a.change_week >= 0 ? S.up : S.down}>{fmtPct(lang, a.change_week)}</td>
                    <td><span className={`${S.chip} ${a.trend === "alta" ? S["chip-green"] : a.trend === "baixa" ? S["chip-red"] : ""}`}>{trendWord(t, a.trend)}</span></td>
                    <td>{trendWord(t, a.weekly_trend)}</td>
                    <td>{live ? <span className={`${S.chip} ${S["chip-amber"]}`}>{live}</span> : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function MercadoDetail({ lang, t, data, symbol, showObs }: { lang: Lang; t: Dict; data: Any; symbol: string; showObs: boolean }) {
  const [tf, setTf] = useState<"1d" | "1w" | "1m">("1d");
  const asset = (data.markets.assets ?? []).find((a: Any) => a.symbol === symbol)
    ?? (data.crypto.assets ?? []).find((a: Any) => a.symbol === symbol || a.name === symbol);
  if (!asset) return <div className={S.empty}><b>{symbol}</b> — {lang === "pt" ? "não está na lista pública atual." : "is not in the current public list."}</div>;
  const candles = tf === "1d" ? asset.daily : tf === "1w" ? asset.weekly : asset.monthly;
  const ema = tf === "1d" ? asset.ema_daily : tf === "1w" ? asset.ema_weekly : undefined;
  const live = (asset.stormer ?? []).find((i: Any) => i.status === "sinal" || i.status === "aberto");
  const closed = (asset.stormer ?? []).filter((i: Any) => ["alvo", "stop", "prazo"].includes(i.status));
  return (
    <>
      <p className={S.freshline}>
        {asset.group ?? "Cripto"} · {t.price} {fmt(lang, asset.price)} · {t.day} {fmtPct(lang, asset.change_day)} ·{" "}
        {t.trend} {trendWord(t, asset.trend)} · {t.lastCandle} {fmtDate(lang, asset.last_candle_ms)}
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        {([["1d", t.daily], ["1w", t.weekly], ["1m", lang === "pt" ? "mensal" : "monthly"]] as const).map(([v, label]) => (
          <button key={v} type="button" className={`${S.fbtn} ${tf === v ? S.on : ""}`} onClick={() => setTf(v)}>{label}</button>
        ))}
      </div>
      <Chart lang={lang} candles={candles ?? []} ema={ema} levels={live ? signalLevels(lang, t, live) : undefined} />
      {tf === "1m" && <p className={S.muted} style={{ fontWeight: 700 }}>{lang === "pt" ? "Mensal derivado do semanal, sem médias desenhadas." : "Monthly derived from weekly, averages not drawn."}</p>}
      {asset.long && (
        <Section title={lang === "pt" ? "Visão longa" : "Long view"}>
          <div className={S.grid2}>
            <div>
              <div className={S.kv}><span>{lang === "pt" ? "topo histórico do período buscado" : "all-time high of fetched history"}</span><b>{fmt(lang, asset.long.ath)}</b></div>
              <div className={S.kv}><span>{lang === "pt" ? "distância do topo" : "distance from high"}</span><b>{fmtPct(lang, asset.long.from_ath)}</b></div>
              <div className={S.kv}><span>{lang === "pt" ? "faixa de 52 semanas" : "52-week range"}</span><b>{fmt(lang, asset.long.low_52w)} – {fmt(lang, asset.long.high_52w)}</b></div>
            </div>
            <div>
              <div className={S.kv}><span>{lang === "pt" ? "variação em 12 meses" : "12-month change"}</span><b>{fmtPct(lang, asset.long.change_12m)}</b></div>
              <div className={S.kv}><span>{lang === "pt" ? "tendência de 10 meses" : "10-month trend"}</span><b>{asset.long.trend_10m ? trendWord(t, asset.long.trend_10m) : "—"}</b></div>
              <div className={S.kv}><span>{lang === "pt" ? "anos de histórico semanal" : "years of weekly history"}</span><b>{asset.long.years}</b></div>
            </div>
          </div>
        </Section>
      )}
      <Section title={lang === "pt" ? "Sinais agora" : "Signals now"} count={(asset.stormer ?? []).filter((i: Any) => i.status === "sinal" || i.status === "aberto").length}>
        {(asset.stormer ?? []).filter((i: Any) => i.status === "sinal" || i.status === "aberto").length === 0
          ? <div className={S.empty}>{lang === "pt" ? "Nenhum sinal vivo neste ativo agora." : "No live signal on this asset now."}</div>
          : (asset.stormer ?? []).filter((i: Any) => i.status === "sinal" || i.status === "aberto")
              .map((item: Any) => <SignalRow key={item.key} lang={lang} t={t} asset={asset} item={item} showObs={showObs} />)}
      </Section>
      <Section title={lang === "pt" ? "Últimos trades desses setups" : "Latest trades of these setups"} count={closed.length}>
        {closed.length === 0
          ? <div className={S.empty}>{lang === "pt" ? "Nenhum trade fechado recente neste ativo." : "No recent closed trade on this asset."}</div>
          : closed.map((item: Any) => <SignalRow key={item.key} lang={lang} t={t} asset={asset} item={item} showObs={showObs} />)}
      </Section>
    </>
  );
}

function AvisosView({ lang, t, data }: { lang: Lang; t: Dict; data: Any }) {
  const [q, setQ] = useQueryState("q", "");
  const [market, setMarket] = useQueryState("mercado", "");
  const [important, setImportant] = useState(false);
  const alerts = (data.alerts ?? []).filter((a: Any) => {
    if (market && a.market !== market) return false;
    if (important && a.level < 2) return false;
    if (q && !norm(`${a.asset} ${a.title} ${a.text}`).includes(norm(q))) return false;
    return true;
  });
  return (
    <>
      <div className={S.obsbox}>
        {lang === "pt"
          ? "Estes avisos são derivados dos sinais e eventos públicos desta página — não são o feed privado da ferramenta, não têm tamanho de posição e nada aqui é recomendação de compra."
          : "These alerts are derived from this page's public signals and events — not the tool's private feed, no position sizing, and nothing here is a buy recommendation."}
      </div>
      <div className={S.controls}>
        <input className={S.search} value={q} placeholder={t.search} aria-label={t.search}
          onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setQ(""); }} />
        {[["", t.all], ["acoes", lang === "pt" ? "Ações" : "Stocks"], ["cripto", lang === "pt" ? "Cripto" : "Crypto"]].map(([v, label]) => (
          <button key={v} type="button" className={`${S.fbtn} ${market === v ? S.on : ""}`} onClick={() => setMarket(v)}>{label}</button>
        ))}
        <button type="button" className={`${S.fbtn} ${important ? S.on : ""}`} onClick={() => setImportant(!important)}>
          {lang === "pt" ? "Importantes (nível 2+)" : "Important (level 2+)"}
        </button>
      </div>
      <p className={S.resultline}>{alerts.length} {t.results}</p>
      {alerts.length === 0
        ? <div className={S.empty}><b>{t.nothingFound} “{q}”.</b></div>
        : alerts.slice(0, 80).map((a: Any) => (
          <div className={S.row} key={a.id}>
            <span className={`${S.chip} ${a.level >= 3 ? S["chip-amber"] : a.level === 2 ? S["chip-sky"] : ""}`}>
              {lang === "pt" ? "nível" : "level"} {a.level}
            </span>{" "}
            <span className={S.chip}>{a.market === "acoes" ? (lang === "pt" ? "ações" : "stocks") : (lang === "pt" ? "cripto" : "crypto")}</span>{" "}
            <span className={S.chip}>{a.asset}</span>{" "}
            {a.link
              ? <a href={a.link} target="_blank" rel="noreferrer" style={{ color: "#12202b", fontWeight: 800 }}>{a.title}</a>
              : <b>{a.title}</b>}
            <div style={{ fontWeight: 600, color: "#12202b" }}>{a.text}</div>
            <div className={S.muted} style={{ fontSize: 14, fontWeight: 700 }}>{ago(lang, a.ms)} · {fmtDateTime(lang, a.ms)} (Brasília)</div>
          </div>
        ))}
    </>
  );
}

function SinaisView({ lang, t, data, showObs }: { lang: Lang; t: Dict; data: Any; showObs: boolean }) {
  const [assetFilter, setAssetFilter] = useQueryState("ativo", "");
  const sigs = cryptoSignals(data).filter(({ asset }) => !assetFilter || asset.name === assetFilter);
  const groups: [string, (s: string) => boolean][] = [
    [lang === "pt" ? "Esperando / armados" : "Waiting / armed", (s) => s === "sinal"],
    [t.open, (s) => s === "aberto"],
    [t.closedRecent, (s) => ["alvo", "stop", "prazo"].includes(s)],
  ];
  return (
    <>
      <div className={S.obsbox}>
        {lang === "pt"
          ? "Cripto em observação, sem prova: o trap diário/semanal de BTC/ETH/SOL não passou no teste (+0,03R até out/2024, −0,13R depois). Smart Money (1h/4h) não foi portado para esta página — também não passou no histórico."
          : "Crypto is observation only, unproven: the BTC/ETH/SOL daily/weekly trap did not pass testing (+0.03R to Oct/2024, −0.13R after). Smart Money (1h/4h) was not ported to this page — it also failed historically."}
      </div>
      <div className={S.controls}>
        {["", "BTC", "ETH", "SOL"].map((v) => (
          <button key={v || "all"} type="button" className={`${S.fbtn} ${assetFilter === v ? S.on : ""}`} onClick={() => setAssetFilter(v)}>
            {v || t.all}
          </button>
        ))}
      </div>
      {groups.map(([title, pred]) => {
        const rows = sigs.filter(({ item }) => pred(item.status));
        return (
          <Section key={title} title={title} count={rows.length}>
            {rows.length === 0
              ? <div className={S.empty}>{lang === "pt" ? "Nada aqui agora." : "Nothing here now."}</div>
              : rows.slice(0, 40).map(({ asset, item }) => (
                  <SignalRow key={item.key} lang={lang} t={t} asset={asset} item={item} showObs={showObs} />
                ))}
          </Section>
        );
      })}
    </>
  );
}

function GraficoView({ lang, t, data, showObs, defaultTf }: { lang: Lang; t: Dict; data: Any; showObs: boolean; defaultTf: string }) {
  const [ativo, setAtivo] = useQueryState("ativo", "BTC");
  const [tf, setTf] = useState<"1d" | "1w">(defaultTf === "1w" ? "1w" : "1d");
  const options = [
    ...(data.crypto.assets ?? []).map((a: Any) => ({ symbol: a.name, label: `${a.name} (cripto)` })),
    ...(data.markets.assets ?? []).map((a: Any) => ({ symbol: a.symbol, label: `${a.symbol} — ${a.name}` })),
  ];
  const asset = (data.crypto.assets ?? []).find((a: Any) => a.name === ativo || a.symbol === ativo)
    ?? (data.markets.assets ?? []).find((a: Any) => a.symbol === ativo)
    ?? data.crypto.assets?.[0];
  if (!asset) return <div className={S.empty}>{t.noData}</div>;
  const live = (asset.stormer ?? []).find((i: Any) => i.status === "sinal" || i.status === "aberto");
  const isCrypto = Boolean(asset.name && ["BTC", "ETH", "SOL"].includes(asset.name) && !asset.group);
  return (
    <>
      <div className={S.controls}>
        <select className={S.search} value={asset.name && isCrypto ? asset.name : asset.symbol}
          aria-label={lang === "pt" ? "Ativo" : "Asset"} onChange={(e) => setAtivo(e.target.value)}>
          {options.map((o) => <option key={o.symbol} value={o.symbol}>{o.label}</option>)}
        </select>
        {([["1d", t.daily], ["1w", t.weekly]] as const).map(([v, label]) => (
          <button key={v} type="button" className={`${S.fbtn} ${tf === v ? S.on : ""}`} onClick={() => setTf(v)}>{label}</button>
        ))}
        <span className={S.muted} style={{ fontWeight: 700 }}>
          {lang === "pt" ? "1h/4h não entram: a coleta pública é diária, só candle fechado." : "No 1h/4h: the public collection is daily, closed candles only."}
        </span>
      </div>
      <p className={S.freshline}>
        <b style={{ color: "#12202b", fontSize: 20 }}>{asset.symbol}</b> {asset.name} · {t.price} {fmt(lang, asset.price)} ·{" "}
        {t.trend} {trendWord(t, asset.trend)} · {t.lastCandle} {fmtDate(lang, asset.last_candle_ms)}
      </p>
      <Chart lang={lang} candles={tf === "1d" ? asset.daily : asset.weekly}
        ema={tf === "1d" ? asset.ema_daily : asset.ema_weekly}
        levels={live ? signalLevels(lang, t, live) : undefined} height={420} />
      {isCrypto && (
        <Section title={lang === "pt" ? "Leitura de ciclo (derivada)" : "Cycle reading (derived)"}>
          <div className={S.kv}><span>{lang === "pt" ? "tendência diária / semanal" : "daily / weekly trend"}</span>
            <b>{trendWord(t, asset.trend)} / {trendWord(t, asset.weekly_trend)}</b></div>
          <div className={S.kv}><span>{lang === "pt" ? "distância do topo do período" : "distance from period high"}</span>
            <b>{fmtPct(lang, asset.long?.from_ath)}</b></div>
          <p className={S.muted} style={{ fontWeight: 700 }}>
            {lang === "pt"
              ? "Leitura derivada das médias e da distância do topo nesta página. As linhas de ciclo da ferramenta privada não são publicadas aqui."
              : "Derived from the averages and distance from the high on this page. The private tool's cycle lines are not published here."}
          </p>
        </Section>
      )}
      <Section title={lang === "pt" ? "Setups deste ativo" : "Setups on this asset"} count={(asset.stormer ?? []).length}>
        {(asset.stormer ?? []).length === 0
          ? <div className={S.empty}>{lang === "pt" ? "Nenhum setup seguido neste ativo." : "No followed setup on this asset."}</div>
          : (asset.stormer ?? []).map((item: Any) => (
              <SignalRow key={item.key} lang={lang} t={t} asset={asset} item={item} showObs={showObs} />
            ))}
      </Section>
    </>
  );
}

function CrashView({ lang, t, data }: { lang: Lang; t: Dict; data: Any }) {
  const crash = data.crash_risk;
  const cap = data.capitulation;
  const hist: [number, number | null, number | null, number][] = data.crash_history ?? [];
  const [hover, setHover] = useState<number | null>(null);
  if (!crash || !cap) return <div className={S.empty}><b>{t.noData}</b> {lang === "pt" ? "As séries do S&P 500/VIX não chegaram nesta coleta." : "The S&P 500/VIX series did not arrive in this collection."}</div>;
  const W = 1100, H = 300, padR = 30, padL = 8, padT = 14, padB = 30;
  const x = (i: number) => padL + (i / Math.max(1, hist.length - 1)) * (W - padL - padR);
  const y = (v: number) => padT + (1 - v / 100) * (H - padT - padB);
  const lineFor = (idx: 1 | 2) => hist.map((h, i) => (h[idx] == null ? null : `${x(i).toFixed(1)},${y(h[idx] as number).toFixed(1)}`)).filter(Boolean).join(" ");
  const hoverRow = hover != null ? hist[hover] : hist[hist.length - 1];
  return (
    <>
      <div className={S.obsbox}>
        {lang === "pt"
          ? "Observação apenas. O termômetro de crash não prevê queda: ele estava baixo nos topos de 2000, 2007, 2020, 2022 e 2026. Ele confirma estresse já visível. A escada de capitulação também não teve passe limpo nos dois períodos do teste."
          : "Observation only. The crash thermometer does not predict falls: it was low at the 2000, 2007, 2020, 2022 and 2026 peaks. It confirms visible stress. The capitulation ladder also had no clean pass in both test periods."}
      </div>
      <p style={{ fontSize: 24, fontWeight: 800 }}>
        {cap.ladder_released > 0
          ? lang === "pt"
            ? `Hoje: a escada conservadora já liberou ${fmt(lang, cap.ladder_released * 100, 0)}% do dinheiro neste episódio de queda.`
            : `Today: the conservative ladder has released ${fmt(lang, cap.ladder_released * 100, 0)}% of the cash in this fall episode.`
          : lang === "pt"
            ? "Hoje: nenhuma parte da escada foi liberada. Esperar."
            : "Today: no ladder part has been released. Wait."}
      </p>
      <div className={S.grid3}>
        <div className={S.gauge}>
          <div className={S.muted} style={{ fontWeight: 800, textTransform: "uppercase", fontSize: 13 }}>
            {lang === "pt" ? "Risco de crash (nota 0–100)" : "Crash risk (score 0–100)"}
          </div>
          <div className={S.bigscore}>{fmt(lang, crash.score, 0)}</div>
          <b>{crash.band}</b>
          <div className={S.muted} style={{ fontWeight: 700 }}>{lang === "pt" ? "maior peso hoje" : "biggest driver today"}: {crash.top}</div>
        </div>
        <div className={S.gauge}>
          <div className={S.muted} style={{ fontWeight: 800, textTransform: "uppercase", fontSize: 13 }}>
            {lang === "pt" ? "Pânico de venda (capitulação)" : "Selling panic (capitulation)"}
          </div>
          <div className={S.bigscore}>{fmt(lang, cap.score, 0)}</div>
          <b>{lang === "pt" ? "queda desde o topo" : "drawdown"} {fmtPct(lang, -cap.drawdown)}</b>
          <div className={S.muted} style={{ fontWeight: 700 }}>VIX {fmt(lang, cap.vix, 1)} · RSI {fmt(lang, cap.rsi, 0)}</div>
        </div>
        <div className={S.gauge}>
          <div className={S.muted} style={{ fontWeight: 800, textTransform: "uppercase", fontSize: 13 }}>
            {lang === "pt" ? "Empresas boas que caíram muito" : "Quality names down a lot"}
          </div>
          <div className={S.bigscore}>—</div>
          <b>{lang === "pt" ? "indisponível nesta página" : "unavailable on this page"}</b>
          <div className={S.muted} style={{ fontWeight: 700 }}>{lang === "pt" ? data.quality?.reason_pt : data.quality?.reason_en}</div>
        </div>
      </div>

      <Section title={lang === "pt" ? "A escada conservadora (5 partes do dinheiro)" : "The conservative ladder (5 parts of the cash)"}
        note={lang === "pt" ? "cada parte só libera com queda E nota nos dois critérios" : "each part needs both drawdown AND score"}>
        <div className={S.ladder}>
          {cap.ladder.map((r: Any, i: number) => (
            <div key={i} className={`${S.rung} ${r.fired ? S.fired : cap.next && r.drawdown === cap.next.drawdown ? S.next : ""}`}>
              <b>{fmt(lang, r.fraction * 100, 0)}%</b>
              <span>{lang === "pt" ? `parte ${i + 1}: queda de ${r.drawdown}% e nota ${r.score}` : `part ${i + 1}: ${r.drawdown}% drawdown and score ${r.score}`}</span>
              <span>{r.fired ? (lang === "pt" ? "liberada neste episódio" : "released in this episode")
                : cap.next && r.drawdown === cap.next.drawdown
                  ? lang === "pt" ? `falta cair até −${r.drawdown}% e a nota chegar a ${r.score}` : `needs −${r.drawdown}% and score ${r.score}`
                  : lang === "pt" ? "esperando" : "waiting"}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title={lang === "pt" ? "O passado (mensal, desde 1990)" : "The past (monthly, since 1990)"}
        note={hoverRow ? `${fmtDate(lang, hoverRow[0])} · crash ${fmt(lang, hoverRow[1], 0)} · ${lang === "pt" ? "pânico" : "panic"} ${fmt(lang, hoverRow[2], 0)} · ${lang === "pt" ? "queda" : "drawdown"} ${fmt(lang, hoverRow[3], 0)}%` : undefined}>
        <div className={S.chartbox}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lang === "pt" ? "Histórico mensal das notas de crash e capitulação" : "Monthly history of crash and capitulation scores"}
            onMouseLeave={() => setHover(null)}
            onMouseMove={(ev) => {
              const rect = (ev.currentTarget as SVGSVGElement).getBoundingClientRect();
              const px = ((ev.clientX - rect.left) / rect.width) * W;
              setHover(Math.max(0, Math.min(hist.length - 1, Math.round(((px - padL) / (W - padL - padR)) * (hist.length - 1)))));
            }}>
            {[30, 50, 70].map((v) => (
              <g key={v}>
                <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} stroke="#333" strokeDasharray="5 5" />
                <text x={W - padR + 4} y={y(v) + 5} fill="#5a6d7a" fontSize="13" fontWeight="800">{v}</text>
              </g>
            ))}
            <polyline points={lineFor(2)} fill="none" stroke="#0b5fa5" strokeWidth="2.4" />
            <polyline points={lineFor(1)} fill="none" stroke="#c77400" strokeWidth="2.8" />
            {hover != null && <line x1={x(hover)} x2={x(hover)} y1={padT} y2={H - padB} stroke="#12202b" strokeDasharray="4 4" />}
            <text x={padL} y={H - 8} fill="#5a6d7a" fontSize="13" fontWeight="700">{hist[0] ? fmtDate(lang, hist[0][0]) : ""}</text>
            <text x={W - padR - 90} y={H - 8} fill="#5a6d7a" fontSize="13" fontWeight="700">{hist.length ? fmtDate(lang, hist[hist.length - 1][0]) : ""}</text>
          </svg>
          <div className={S.legend}>
            <span><i style={{ background: "#c77400" }} />{lang === "pt" ? "risco de crash" : "crash risk"}</span>
            <span><i style={{ background: "#0b5fa5" }} />{lang === "pt" ? "pânico de venda" : "selling panic"}</span>
            <span>50–60 = {lang === "pt" ? "meio da queda, não aviso" : "middle of the fall, not a warning"}</span>
          </div>
        </div>
      </Section>

      <div className={S.grid2}>
        <Section title={lang === "pt" ? "Do que a nota de crash é feita" : "What the crash score is made of"}>
          {crash.components.map((c: Any) => <Bar key={c.label} lang={lang} label={c.label} points={c.points} weight={c.weight} />)}
        </Section>
        <Section title={lang === "pt" ? "Do que a nota de pânico é feita" : "What the panic score is made of"}>
          {cap.components.map((c: Any) => <Bar key={c.label} lang={lang} label={c.label} points={c.points} weight={c.weight} />)}
        </Section>
      </div>
    </>
  );
}

function ColetaView({ lang, t, data, historyDays }: { lang: Lang; t: Dict; data: Any; historyDays: number | null }) {
  const c = data.collection;
  if (!c) return <div className={S.empty}>{t.noData}</div>;
  const pct = Math.min(100, (c.closed_practical / c.target_closed) * 100);
  const steps: [number, string][] = [
    [c.signals, lang === "pt" ? "sinais vistos" : "signals seen"],
    [c.counted, lang === "pt" ? "contam p/ o critério" : "count to criterion"],
    [c.entered, lang === "pt" ? "passaram do gatilho" : "passed trigger"],
    [c.practical_filled, lang === "pt" ? "compras práticas" : "practical buys"],
    [c.closed_practical, lang === "pt" ? "práticas fechadas" : "practical closed"],
  ];
  return (
    <>
      <div className={S.obsbox}>
        {lang === "pt"
          ? `Esta é a coleta da Zanvexis, começada em ${fmtDate(lang, c.started_ms)} — não é a coleta privada da ferramenta. Só conta para o critério o sinal que esta página viu ainda esperando o gatilho; nada é preenchido para trás. A coleta registra e não decide nada.`
          : `This is Zanvexis' own collection, started ${fmtDate(lang, c.started_ms)} — not the tool's private collection. Only signals this page first saw still waiting for the trigger count toward the criterion; nothing is backfilled. Collection records and decides nothing.`}
      </div>
      <div className={S.funnel}>
        {steps.map(([n, label]) => (
          <div className={S.fstep} key={label}><b>{n}</b><span>{label}</span></div>
        ))}
      </div>
      <Section title={lang === "pt" ? "Quanto falta para poder medir" : "How far to being able to measure"}>
        <p style={{ fontWeight: 800, fontSize: 19 }}>
          {c.closed_practical} / {c.target_closed} {lang === "pt" ? "compras práticas fechadas" : "closed practical buys"}
          {" "}· {lang === "pt" ? "ou 12 meses de coleta, até" : "or 12 months of collection, until"} {fmtDate(lang, c.criterion_deadline_ms)}
        </p>
        <div className={S.progress}><i style={{ width: `${pct}%` }} /></div>
        {c.closed_practical === 0 && (
          <p className={S.muted} style={{ fontWeight: 700 }}>
            {lang === "pt"
              ? "Ainda não há compras práticas fechadas para medir. Qualquer número agora seria sorte, não prova."
              : "No closed practical buys to measure yet. Any number now would be luck, not proof."}
          </p>
        )}
        <div className={S.grid2}>
          <div>
            <div className={S.kv}><span>{lang === "pt" ? "vitórias / derrotas (práticas)" : "wins / losses (practical)"}</span><b>{c.wins} / {c.losses}</b></div>
            <div className={S.kv}><span>{lang === "pt" ? "resultado total prático" : "total practical result"}</span><b>{fmtR(lang, c.total_r)}</b></div>
            <div className={S.kv}><span>{lang === "pt" ? "linhas de contexto" : "context rows"}</span><b>{c.context_rows}</b></div>
          </div>
          <div>
            <div className={S.kv}><span>{lang === "pt" ? "dentro da janela FOMC/CPI (±5 dias)" : "inside FOMC/CPI window (±5 days)"}</span>
              <b>{c.inside.signals} {lang === "pt" ? "sinais" : "signals"} · {c.inside.closed_practical} {lang === "pt" ? "fechadas" : "closed"} · {fmtR(lang, c.inside.total_r)}</b></div>
            <div className={S.kv}><span>{lang === "pt" ? "fora da janela" : "outside the window"}</span>
              <b>{c.outside.signals} {lang === "pt" ? "sinais" : "signals"} · {c.outside.closed_practical} {lang === "pt" ? "fechadas" : "closed"} · {fmtR(lang, c.outside.total_r)}</b></div>
            <div className={S.kv}><span>{lang === "pt" ? "dias de histórico público acumulado" : "days of accumulated public history"}</span><b>{historyDays ?? "—"}</b></div>
          </div>
        </div>
      </Section>
      <Section title={lang === "pt" ? "Últimas gravações" : "Latest recordings"} count={c.recent?.length ?? 0}>
        {!c.recent?.length
          ? <div className={S.empty}>{lang === "pt" ? "Nenhum sinal gravado ainda." : "No signal recorded yet."}</div>
          : c.recent.map((r: Any, i: number) => (
            <div className={S.row} key={`${r.symbol}-${r.date}-${i}`}>
              <b className={S.sym}>{r.symbol}</b>{" "}
              <span className={S.chip}>{r.kind}</span>{" "}
              <span className={S.chip}>{statusWord(lang, r.status)}</span>{" "}
              {r.counted
                ? <span className={`${S.chip} ${S["chip-sky"]}`}>{lang === "pt" ? "conta" : "counts"}</span>
                : <span className={S.chip}>{lang === "pt" ? "visto já aberto — não conta" : "seen already open — does not count"}</span>}{" "}
              {r.in_window && <span className={`${S.chip} ${S["chip-amber"]}`}>FOMC/CPI ±5d</span>}
              <span className={S.nums}>
                <span className={S.num}><b>{r.date}</b><span>{t.signalDay}</span></span>
                <span className={S.num}><b className={(r.result_r ?? 0) >= 0 ? S.up : S.down}>{fmtR(lang, r.result_r)}</b><span>{t.result}</span></span>
              </span>
            </div>
          ))}
      </Section>
    </>
  );
}

function EventosView({ lang, t, data }: { lang: Lang; t: Dict; data: Any }) {
  const now = Date.now();
  const future = (data.events?.all ?? []).filter((e: Any) => e.ms >= now - 86400000);
  const inWindow = (data.events?.all ?? []).some(
    (e: Any) => /fomc|cpi/i.test(e.description) && Math.abs(e.ms - now) <= 5 * 86400000,
  );
  const ipos = data.ipos;
  return (
    <>
      <div className={S.obsbox}>
        {lang === "pt"
          ? `Hoje ${inWindow ? "está" : "não está"} dentro da janela de ±5 dias de um FOMC/CPI. A janela só marca a coleta: ninguém pula sinal por calendário.`
          : `Today ${inWindow ? "is" : "is not"} inside a ±5-day FOMC/CPI window. The window only tags the collection: nobody skips signals by calendar.`}
      </div>
      <Section title={lang === "pt" ? "Próximos eventos (FOMC / CPI / payroll)" : "Upcoming events (FOMC / CPI / payroll)"} count={future.length}>
        {future.length === 0
          ? <div className={S.empty}>{t.noData}</div>
          : future.slice(0, 14).map((e: Any) => (
            <div className={S.kv} key={`${e.date}-${e.description}`}>
              <span>{e.description}</span>
              <b>{fmtDate(lang, e.ms)} {e.timeUtc} UTC · {Math.max(0, Math.ceil((e.ms - now) / 86400000))} {lang === "pt" ? "dias" : "days"}</b>
            </div>
          ))}
      </Section>
      <Section title={lang === "pt" ? "O que o estudo mediu (16/12/2026)" : "What the study measured (Dec 16, 2026)"}>
        <p style={{ fontWeight: 700, maxWidth: 900 }}>
          {lang === "pt"
            ? "Em 87 FOMC e 129 CPI de 2016 a 2026, o dia do evento mexeu parecido com um dia normal. Nas compras do setup diário, dentro da janela foram 322 trades a +0,30R em média e fora 156 a +0,42R — pular eventos descartaria cerca de 2/3 do setup sem prova de ganho. Observação apenas."
            : "Across 87 FOMC and 129 CPI releases from 2016 to 2026, event days moved much like normal days. Daily-setup buys inside the window: 322 trades at +0.30R average; outside: 156 at +0.42R — skipping events would discard about 2/3 of the setup with no proven gain. Observation only."}
        </p>
        <p><Link href="/pulso-tendencia/coleta" style={{ color: "#0b5fa5", fontWeight: 800 }}>
          {lang === "pt" ? "Ver dentro/fora na coleta desta página →" : "See inside/outside in this page's collection →"}
        </Link></p>
      </Section>
      <Section title="IPOs" note={lang === "pt" ? "calendário Nasdaq, observação" : "Nasdaq calendar, observation"}>
        {!ipos || ipos.status !== "ok" ? (
          <div className={S.empty}>
            <b>{lang === "pt" ? "Calendário de IPOs indisponível nesta coleta." : "IPO calendar unavailable in this collection."}</b>{" "}
            {lang === "pt" ? "A fonte (Nasdaq) não respondeu; nada é inventado no lugar." : "The source (Nasdaq) did not answer; nothing is invented in its place."}
          </div>
        ) : (
          <>
            <h3 style={{ fontWeight: 800 }}>{lang === "pt" ? "Grandes a caminho (≥ US$ 100 milhões)" : "Large upcoming (≥ US$100M)"} ({ipos.upcoming.length})</h3>
            {ipos.upcoming.length === 0
              ? <div className={S.empty}>{lang === "pt" ? "Nenhum IPO grande com data nos próximos meses do calendário." : "No large dated IPO in the calendar's next months."}</div>
              : ipos.upcoming.map((u: Any) => (
                <div className={S.row} key={u.symbol}>
                  <b className={S.sym}>{u.symbol}</b> <span className={S.name}>{u.company} · {u.exchange}</span>{" "}
                  {u.big && <span className={`${S.chip} ${S["chip-amber"]}`}>≥ US$ 1 bi</span>}
                  <span className={S.nums}>
                    <span className={S.num}><b>{fmtDate(lang, u.date_ms)}</b><span>{lang === "pt" ? "data" : "date"}</span></span>
                    <span className={S.num}><b>US$ {fmt(lang, u.amount / 1e9, 1)} bi</b><span>{lang === "pt" ? "oferta" : "offer"}</span></span>
                    <span className={S.num}><b>{fmt(lang, u.price_low)}–{fmt(lang, u.price_high)}</b><span>{lang === "pt" ? "faixa" : "range"}</span></span>
                  </span>
                </div>
              ))}
            <h3 style={{ fontWeight: 800, marginTop: 28 }}>{lang === "pt" ? "Estrearam há pouco (≥ US$ 500 milhões, 90 dias)" : "Recently listed (≥ US$500M, 90 days)"} ({ipos.recent.length})</h3>
            {ipos.recent.length === 0
              ? <div className={S.empty}>{lang === "pt" ? "Nenhum IPO grande recente no calendário." : "No recent large IPO in the calendar."}</div>
              : ipos.recent.map((p: Any) => (
                <div className={S.row} key={p.symbol}>
                  <b className={S.sym}>{p.symbol}</b> <span className={S.name}>{p.company} · {p.exchange}</span>
                  <span className={S.nums}>
                    <span className={S.num}><b>{fmtDate(lang, p.date_ms)}</b><span>{lang === "pt" ? "estreia" : "listed"}</span></span>
                    <span className={S.num}><b>{fmt(lang, p.price)}</b><span>{lang === "pt" ? "preço do IPO" : "IPO price"}</span></span>
                    <span className={S.num}><b>{fmt(lang, p.last)}</b><span>{lang === "pt" ? "último fechamento" : "last close"}</span></span>
                    <span className={S.num}><b className={(p.from_ipo ?? 0) >= 0 ? S.up : S.down}>{fmtPct(lang, p.from_ipo)}</b><span>{lang === "pt" ? "desde o IPO" : "from IPO"}</span></span>
                  </span>
                  {p.first && <div className={S.muted} style={{ fontWeight: 700, fontSize: 14 }}>
                    {lang === "pt" ? "1º dia" : "day 1"}: O {fmt(lang, p.first[0])} H {fmt(lang, p.first[1])} L {fmt(lang, p.first[2])} C {fmt(lang, p.first[3])} · {p.days} {lang === "pt" ? "pregões" : "sessions"}
                  </div>}
                </div>
              ))}
          </>
        )}
        <details style={{ marginTop: 18 }}>
          <summary style={{ fontWeight: 800, cursor: "pointer" }}>{lang === "pt" ? "Como entrar num IPO — e o que o histórico mostra" : "How entering an IPO works — and what history shows"}</summary>
          <p style={{ fontWeight: 600, maxWidth: 900 }}>
            {lang === "pt"
              ? "Pela corretora só dá para comprar depois que abre, pagando o preço de abertura — não o preço do IPO. Em 45 anos de IPOs nos EUA, a alta média do preço do IPO até o fechamento do primeiro dia foi de 19% (10% nas grandes) e fica com quem recebeu ações antes. Quem comprou no fechamento do primeiro dia e segurou 3 anos rendeu em média 21% menos que o mercado. No teste do painel (85 IPOs de US$ 1 bilhão ou mais desde 2019), só comprar no fechamento do primeiro dia e vender 5 pregões depois passou (+3,6% acima do S&P 500, 59% de acerto), sem stop e com pior caso de −32,5%. Observação, não instrução."
              : "Through a broker you can only buy after it opens, paying the opening price — not the IPO price. Over 45 years of US IPOs, the average first-day pop was 19% (10% for large ones) and goes to whoever got shares beforehand. Buying the first close and holding 3 years returned on average 21% less than the market. In the dashboard's test (85 IPOs of US$1B+ since 2019), only buying the first close and selling 5 sessions later passed (+3.6% vs S&P 500, 59% win rate), with no stop and a worst case of −32.5%. Observation, not instruction."}
          </p>
        </details>
      </Section>
    </>
  );
}

type Prefs = { density: "comfortable" | "compact"; group: string; tf: string; showObs: boolean };

function ConfigView({ lang, setLang, data, prefs, setPrefs }: {
  lang: Lang; setLang: (l: Lang) => void; data: Any; prefs: Prefs; setPrefs: (p: Prefs) => void;
}) {
  const seg = (options: [string, string][], value: string, onPick: (v: string) => void) => (
    <div className={S.seg}>
      {options.map(([v, label]) => (
        <button key={v} type="button" className={value === v ? S.on : ""} onClick={() => onPick(v)}>{label}</button>
      ))}
    </div>
  );
  return (
    <>
      <p className={S.muted} style={{ fontWeight: 700 }}>
        {lang === "pt"
          ? "Só preferências deste navegador. Nada aqui muda a ferramenta, os alertas ou os dados. Sem conta, sem senha."
          : "Only this browser's preferences. Nothing here changes the tool, the alerts or the data. No account, no password."}
      </p>
      <div className={S.configrow}>
        <div><b>{lang === "pt" ? "Idioma" : "Language"}</b><p>PT | EN — {lang === "pt" ? "mesma preferência do site" : "same preference as the site"}</p></div>
        {seg([["pt", "PT"], ["en", "EN"]], lang, (v) => setLang(v as Lang))}
      </div>
      <div className={S.configrow}>
        <div><b>{lang === "pt" ? "Densidade" : "Density"}</b></div>
        {seg([["comfortable", lang === "pt" ? "Confortável" : "Comfortable"], ["compact", lang === "pt" ? "Compacta" : "Compact"]],
          prefs.density, (v) => setPrefs({ ...prefs, density: v as Prefs["density"] }))}
      </div>
      <div className={S.configrow}>
        <div><b>{lang === "pt" ? "Grupo padrão em Mercados" : "Default Markets group"}</b></div>
        {seg([["EUA", lang === "en" ? "US" : "EUA"], ["Brasil", lang === "en" ? "Brazil" : "Brasil"], ["Cripto", lang === "en" ? "Crypto" : "Cripto"]],
          prefs.group, (v) => setPrefs({ ...prefs, group: v }))}
      </div>
      <div className={S.configrow}>
        <div><b>{lang === "pt" ? "Gráfico padrão" : "Default chart timeframe"}</b></div>
        {seg([["1d", lang === "pt" ? "Diário" : "Daily"], ["1w", lang === "pt" ? "Semanal" : "Weekly"]],
          prefs.tf, (v) => setPrefs({ ...prefs, tf: v }))}
      </div>
      <div className={S.configrow}>
        <div>
          <b>{lang === "pt" ? "Mostrar sinais em observação" : "Show observation-only signals"}</b>
          <p>{lang === "pt"
            ? "Desligar esconde semanal e cripto. O selo de observação continua em tudo que aparecer."
            : "Turning off hides weekly and crypto. The observation label stays on everything shown."}</p>
        </div>
        {seg([["on", lang === "pt" ? "Mostrar" : "Show"], ["off", lang === "pt" ? "Esconder" : "Hide"]],
          prefs.showObs ? "on" : "off", (v) => setPrefs({ ...prefs, showObs: v === "on" }))}
      </div>
      <div className={S.configrow}>
        <div><b>{lang === "pt" ? "Apagar preferências" : "Reset preferences"}</b></div>
        <button type="button" className={S.fbtn} onClick={() => {
          try { window.localStorage.removeItem("pulso-config"); } catch { /* ignore */ }
          setPrefs({ density: "comfortable", group: "EUA", tf: "1d", showObs: true });
        }}>{lang === "pt" ? "Apagar" : "Reset"}</button>
      </div>
      <Section title={lang === "pt" ? "Sobre os dados" : "About the data"}>
        <div className={S.kv}><span>{lang === "pt" ? "última coleta" : "last collection"}</span><b>{fmtDateTime(lang, data.generated_ms)} (Brasília)</b></div>
        <div className={S.kv}><span>{lang === "pt" ? "próxima coleta esperada" : "next expected collection"}</span><b>{fmtDateTime(lang, data.expected_next_ms)} (Brasília)</b></div>
        <div className={S.kv}><span>{lang === "pt" ? "ativos carregados / mostrados" : "assets loaded / shown"}</span>
          <b>{data.counts?.market_assets_loaded} / {data.counts?.market_assets_shown} + {data.counts?.crypto_assets} cripto</b></div>
        <div className={S.kv}><span>{lang === "pt" ? "falhas de fonte nesta coleta" : "source failures in this collection"}</span><b>{data.counts?.errors}</b></div>
        <div className={S.kv}><span>{lang === "pt" ? "versão do contrato de dados" : "data contract version"}</span><b>{data.contract}</b></div>
        {(data.provenance?.sources ?? []).map((s: string) => (
          <div className={S.kv} key={s}><span>{lang === "pt" ? "fonte" : "source"}</span><b style={{ fontFamily: "inherit", fontSize: 14 }}>{s}</b></div>
        ))}
        {(data.errors ?? []).map((e: Any, i: number) => (
          <div className={S.kv} key={i}><span className={S.amber}>{lang === "pt" ? "falha" : "failure"} · {e.source} · {e.symbol}</span><b style={{ fontFamily: "inherit", fontSize: 14 }}>{e.error}</b></div>
        ))}
      </Section>
    </>
  );
}

function Explain({ lang, t }: { lang: Lang; t: Dict }) {
  return (
    <div className={S.explain}>
      <details>
        <summary>{t.how}</summary>
        {lang === "pt" ? (
          <>
            <p>O setup é um <b>pullback</b>: o preço está em tendência de alta — acima da média de 8 candles
            (EMA8), e a média de 8 acima da média de 80 (EMA80) —, recua, rompe um fundo anterior e fecha
            de volta acima dele (o <b>trap</b>). Exemplo: gatilho 121, stop 114. R = 121 − 114 = 7.
            Alvo = gatilho + 2R = 135. A compra prática não é hoje: é ordem limitada na abertura do
            próximo pregão até gatilho + 0,5R = 124,50.</p>
            <p><b>Candidato</b> é o único setup com prova: ações dos EUA, gráfico diário, trap de compra com
            tendência. <b>Só acompanhar</b> (semanal) e <b>observação</b> (cripto) não passaram no teste e
            não geram alerta. A coleta pública roda uma vez por dia depois dos fechamentos (21h30 de
            Brasília), só com candle fechado.</p>
          </>
        ) : (
          <>
            <p>The setup is a <b>pullback</b>: price is in an uptrend — above the 8-candle average (EMA8),
            with the 8 above the 80 average (EMA80) — pulls back, breaks a prior low and closes back
            above it (the <b>trap</b>). Example: trigger 121, stop 114. R = 121 − 114 = 7.
            Target = trigger + 2R = 135. The practical buy is not today: a limit order at the next
            session&apos;s open, up to trigger + 0.5R = 124.50.</p>
            <p><b>Candidate</b> is the only proven setup: US stocks, daily chart, long trap with trend.
            <b> Watch only</b> (weekly) and <b>observation</b> (crypto) did not pass testing and raise no
            alert. The public collection runs once a day after the closes (21:30 Brasília), closed
            candles only.</p>
          </>
        )}
      </details>
      <div className={S.limits}>
        <h3>{t.limits}</h3>
        {lang === "pt" ? (
          <>
            <p>Só o setup diário tem vantagem provada, e ela é fraca: +0,18R por trade até out/2024 e
            +0,16R depois; começando em alguns anos ela some. Semanal reprovou. Cripto, crash,
            capitulação, qualidade, eventos e IPOs são observação, nenhum é alerta.</p>
            <p>A coleta registra e não decide nada. R passado não é promessa. Os dados podem atrasar ou
            estar errados (Yahoo/Nasdaq são fontes não oficiais). Nada aqui é recomendação de compra
            ou venda, e não há tamanho de posição: isso depende de cada pessoa.</p>
          </>
        ) : (
          <>
            <p>Only the daily setup has a proven edge, and it is weak: +0.18R per trade to Oct/2024 and
            +0.16R after; starting in some years it disappears. Weekly failed. Crypto, crash,
            capitulation, quality, events and IPOs are observation only; none is an alert.</p>
            <p>Collection records and decides nothing. Past R is not a promise. Data can be delayed or
            wrong (Yahoo/Nasdaq are unofficial sources). Nothing here is a buy or sell recommendation,
            and there is no position sizing: that depends on each person.</p>
          </>
        )}
        <p className={S.muted}>{t.sourceNote}</p>
      </div>
    </div>
  );
}

export default function PulsoApp({ view, symbol, notFound }: { view: PulsoView; symbol?: string; notFound?: boolean }) {
  const { lang: siteLang, setLang } = useLanguage();
  const lang: Lang = siteLang === "pt" ? "pt" : "en";
  const t = T[lang];
  const [data, setData] = useState<Any>(null);
  const [historyDays, setHistoryDays] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [prefs, setPrefsState] = useState<Prefs>({ density: "comfortable", group: "EUA", tf: "1d", showObs: true });
  const loadSeq = useRef(0);

  const load = useCallback(async () => {
    const seq = ++loadSeq.current;
    setError(null);
    try {
      const res = await fetch("/pulso-tendencia/snapshot.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (seq !== loadSeq.current) return;
      setData(json);
      fetch("/pulso-tendencia/history.json", { cache: "no-cache" })
        .then((r) => (r.ok ? r.json() : null))
        .then((h) => { if (Array.isArray(h)) setHistoryDays(h.length); })
        .catch(() => undefined);
    } catch (e) {
      if (seq === loadSeq.current) setError(String((e as Error)?.message ?? e));
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("pulso-config");
      if (saved) setPrefsState({ density: "comfortable", group: "EUA", tf: "1d", showObs: true, ...JSON.parse(saved) });
    } catch { /* defaults */ }
  }, []);
  const setPrefs = useCallback((p: Prefs) => {
    setPrefsState(p);
    try { window.localStorage.setItem("pulso-config", JSON.stringify(p)); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    if (!data) return;
    try {
      if (view === "avisos") {
        window.localStorage.setItem("pulso-avisos-visto", String(Date.now()));
        setUnread(0);
      } else {
        const seen = Number(window.localStorage.getItem("pulso-avisos-visto") ?? 0);
        setUnread((data.alerts ?? []).filter((a: Any) => a.level >= 2 && a.ms > seen).length);
      }
    } catch { setUnread(0); }
  }, [data, view]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMoreOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const freshness = useMemo(() => {
    if (!data) return null;
    const ageH = (Date.now() - data.generated_ms) / 3600000;
    const overdue = data.expected_next_ms && Date.now() > data.expected_next_ms + 6 * 3600000;
    if (ageH > 26 || overdue) return "stale";
    if (data.freshness?.state === "degraded" || (data.errors?.length ?? 0) > 0) return "degraded";
    return "fresh";
  }, [data]);

  const viewMeta = VIEWS.find((v) => v.id === view) ?? VIEWS[0];
  const title = symbol ? `${symbol}` : lang === "pt" ? viewMeta.pt : viewMeta.en;
  const ledes: Record<PulsoView, [string, string]> = {
    inicio: ["O que o setup diário pede agora, a leitura do dia e o termômetro — sem senha, só candle fechado.",
      "What the daily setup asks for now, the daily reading and the thermometer — no password, closed candles only."],
    acoes: ["Sinais de ações dos EUA: esperando o gatilho, abertos e fechados recentes, com a regra de compra prática.",
      "US stock signals: waiting for the trigger, open and recently closed, with the practical buy rule."],
    mercados: ["A lista de mercados com preço do último candle fechado, variação e tendência pelas médias de 8 e 80.",
      "The market list with last closed candle price, change and 8/80-average trend."],
    avisos: ["Avisos derivados dos sinais e eventos públicos desta página.", "Alerts derived from this page's public signals and events."],
    sinais: ["BTC, ETH e SOL no gráfico diário/semanal. Observação apenas.", "BTC, ETH and SOL on daily/weekly charts. Observation only."],
    grafico: ["Candles com média de 8 e de 80, gatilho, limite, stop e alvo desenhados.", "Candles with 8 and 80 averages, trigger, limit, stop and target drawn."],
    crash: ["Três leituras de estresse em observação: crash, pânico de venda e a escada de partes do dinheiro.",
      "Three observation-only stress readings: crash, selling panic and the cash ladder."],
    coleta: ["A coleta pública desta página, do primeiro dia, rumo ao critério escrito antes: 100 compras práticas fechadas ou 12 meses.",
      "This page's public collection, from day one, toward the pre-written criterion: 100 closed practical buys or 12 months."],
    eventos: ["FOMC, CPI e IPOs grandes, com o que o estudo mediu — observação, sem pular sinal por calendário.",
      "FOMC, CPI and large IPOs, with what the study measured — observation, no skipping signals by calendar."],
    config: ["Preferências locais e a origem dos dados.", "Local preferences and where the data comes from."],
  };

  return (
    <div className={`${S.root} ${prefs.density === "compact" ? S.compact : ""}`} data-no-translate>
      <div className={S.subhead}>
        <div className={S["subhead-in"]}>
          <Link href="/pulso-tendencia" className={S.brand}>
            <PullbackMark />
            <span>
              <span className={S["brand-name"]}>{t.title}</span>
              <span className={S["brand-sub"]}>{t.sub}</span>
            </span>
          </Link>
          <div className={S.status}>
            {data && (
              <span className={`${S.pill} ${S[`pill-${freshness}`]}`}>
                {freshness === "stale" ? `${t.stale} ${fmtDateTime(lang, data.generated_ms)}`
                  : freshness === "degraded" ? `${t.degraded} · ${ago(lang, data.generated_ms)}`
                  : `${t.updated} ${ago(lang, data.generated_ms)}`}
              </span>
            )}
            <Link href="/pulso-tendencia/avisos" className={S["avisos-btn"]}
              aria-current={view === "avisos" && !symbol ? "page" : undefined}>
              <span className={S.dot} aria-hidden="true" />
              {lang === "pt" ? "AVISOS" : "ALERTS"}
              {unread > 0 && <span>{unread > 9 ? "9+" : unread}</span>}
            </Link>
          </div>
        </div>
      </div>

      <div className={S.shell}>
        <aside className={S.sidebar} aria-label={t.title}>
          <nav>
            <div className={S["nav-label"]}>App</div>
            <div className={S.nav}>
              {(["inicio", "acoes", "mercados", "avisos"] as PulsoView[]).map((id) => {
                const v = VIEWS.find((x) => x.id === id)!;
                return (
                  <Link key={id} href={v.path}
                    className={view === id && !symbol ? S.active : ""}
                    aria-current={view === id && !symbol ? "page" : undefined}>
                    <span className={S.ic} aria-hidden="true">{v.ic}</span>
                    {lang === "pt" ? v.pt : v.en}
                    {id === "avisos" && unread > 0 && (
                      <span className={S.dot} aria-label={lang === "pt" ? `${unread} avisos novos` : `${unread} new alerts`}>
                        {unread > 9 ? "9+" : unread}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>
          <nav>
            <div className={S["nav-label"]}>{lang === "pt" ? "Ferramentas" : "Tools"}</div>
            <div className={S.nav}>
              {(["sinais", "grafico", "crash", "coleta", "eventos", "config"] as PulsoView[]).map((id) => {
                const v = VIEWS.find((x) => x.id === id)!;
                return (
                  <Link key={id} href={v.path}
                    className={view === id && !symbol ? S.active : ""}
                    aria-current={view === id && !symbol ? "page" : undefined}>
                    <span className={S.ic} aria-hidden="true">{v.ic}</span>
                    {lang === "pt" ? v.pt : v.en}
                  </Link>
                );
              })}
            </div>
          </nav>
          <div className={S["side-status"]}>
            <b>{lang === "pt" ? "Estado" : "Status"}</b>
            {data ? (
              <>
                {t.updated} {ago(lang, data.generated_ms)}<br />
                {data.counts?.market_assets_shown} {lang === "pt" ? "mercados" : "markets"} ·{" "}
                {data.counts?.live_market_signals}+{data.counts?.live_crypto_signals}{" "}
                {lang === "pt" ? "sinais vivos" : "live signals"}<br />
              </>
            ) : null}
            <span className={S.muted}>
              {lang === "pt"
                ? "Sem chave de corretora. Nenhuma ordem é enviada."
                : "No broker key. No order is ever sent."}
            </span>
          </div>
        </aside>

      <main className={S.wrap}>
        <h1 className={S["view-title"]}>{symbol ? title : view === "inicio" ? t.title : title}</h1>
        <p className={S.lede}>{lang === "pt" ? ledes[view][0] : ledes[view][1]}</p>
        {notFound && <div className={S.banner}>{t.notFound}</div>}
        {data && (
          <p className={S.freshline}>
            {t.updated} {ago(lang, data.generated_ms)} ({fmtDateTime(lang, data.generated_ms)} Brasília) ·{" "}
            {data.counts?.market_assets_shown} {lang === "pt" ? "mercados" : "markets"} ·{" "}
            {data.counts?.live_market_signals}+{data.counts?.live_crypto_signals} {lang === "pt" ? "sinais vivos" : "live signals"}
          </p>
        )}
        {freshness === "stale" && data && (
          <div className={`${S.banner} ${S["banner-red"]}`}>{t.stale} {fmtDateTime(lang, data.generated_ms)}. {t.staleBanner}</div>
        )}
        {freshness === "degraded" && data && (
          <div className={S.banner}>
            {t.degraded}: {(data.errors ?? []).map((e: Any) => `${e.source}/${e.symbol}`).join(", ") || data.freshness?.reasons?.join("; ")}
          </div>
        )}

        {!data && !error && (
          <div aria-live="polite">
            <div className={S.skel}>{t.loading}</div>
            {[1, 2, 3, 4, 5].map((i) => <div className={S.skel} key={i}>— — —</div>)}
          </div>
        )}
        {error && !data && (
          <div className={`${S.banner} ${S["banner-red"]}`}>
            {t.loadError} ({error}){" "}
            <button type="button" className={S.fbtn} onClick={load}>{t.retry}</button>
          </div>
        )}

        {data && (
          <>
            {symbol
              ? <MercadoDetail lang={lang} t={t} data={data} symbol={symbol} showObs={prefs.showObs} />
              : view === "inicio" ? <InicioView lang={lang} t={t} data={data} showObs={prefs.showObs} />
              : view === "acoes" ? <AcoesView lang={lang} t={t} data={data} showObs={prefs.showObs} />
              : view === "mercados" ? <MercadosView lang={lang} t={t} data={data} defaultGroup={prefs.group} />
              : view === "avisos" ? <AvisosView lang={lang} t={t} data={data} />
              : view === "sinais" ? <SinaisView lang={lang} t={t} data={data} showObs={prefs.showObs} />
              : view === "grafico" ? <GraficoView lang={lang} t={t} data={data} showObs={prefs.showObs} defaultTf={prefs.tf} />
              : view === "crash" ? <CrashView lang={lang} t={t} data={data} />
              : view === "coleta" ? <ColetaView lang={lang} t={t} data={data} historyDays={historyDays} />
              : view === "eventos" ? <EventosView lang={lang} t={t} data={data} />
              : <ConfigView lang={lang} setLang={setLang} data={data} prefs={prefs} setPrefs={setPrefs} />}
            <Explain lang={lang} t={t} />
          </>
        )}
      </main>
      </div>

      {moreOpen && (
        <div className={S.sheet} role="menu" aria-label={t.more}>
          {MORE.map((id) => {
            const v = VIEWS.find((x) => x.id === id)!;
            return (
              <Link key={id} href={v.path} className={view === id ? S.active : ""} onClick={() => setMoreOpen(false)}>
                <span>{lang === "pt" ? v.pt : v.en}</span><span aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>
      )}
      <nav className={S.bottombar} aria-label={t.title}>
        {(["inicio", "acoes", "mercados", "avisos"] as PulsoView[]).map((id) => {
          const v = VIEWS.find((x) => x.id === id)!;
          return (
            <Link key={id} href={v.path}
              className={`${view === id && !symbol ? S.active : ""} ${id === "avisos" ? S["avisos-link"] : ""}`}
              aria-current={view === id && !symbol ? "page" : undefined} onClick={() => setMoreOpen(false)}>
              <span aria-hidden="true">{v.ic}</span>
              {lang === "pt" ? v.pt : v.en}
              {id === "avisos" && unread > 0 && <span className={S.dot}>{unread > 9 ? "9+" : unread}</span>}
            </Link>
          );
        })}
        <button type="button" aria-expanded={moreOpen} onClick={() => setMoreOpen(!moreOpen)}>
          <span aria-hidden="true">≡</span>
          {moreOpen ? t.close : t.more}
        </button>
      </nav>
    </div>
  );
}

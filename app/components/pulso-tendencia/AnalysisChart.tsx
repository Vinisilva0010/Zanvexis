"use client";

// Analysis chart for Pulso de Tendência — same tool family as the private
// trend-pullback chart (lightweight-charts): live forming candle, volume,
// EMA 8/80, setup levels, liquidity (confirmed ±3 swings, unbroken),
// estimated liquidation zones, marks, cycle lines, ruler (% / price /
// candles / R), crosshair OHLC, zoom/pan, fullscreen, black/white.
// Quote/candles come from /api/pulso-chart (Binance crypto near real time,
// Yahoo stocks with honest delay state). The setup signal itself remains
// the closed-candle daily snapshot reading — never recomputed intraday.
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CandlestickSeries, ColorType, CrosshairMode, HistogramSeries, LineSeries,
  LineStyle, createChart, createSeriesMarkers,
  type IChartApi, type IPriceLine, type ISeriesApi, type UTCTimestamp,
} from "lightweight-charts";

type Lang = "pt" | "en";
type Candle = [number, number, number, number, number, number?];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;
type Tf = "15m" | "1h" | "4h" | "1d" | "1w" | "1mo";
const TFS: { id: Tf; pt: string; en: string }[] = [
  { id: "15m", pt: "15m", en: "15m" }, { id: "1h", pt: "1h", en: "1h" },
  { id: "4h", pt: "4h", en: "4h" }, { id: "1d", pt: "1D", en: "1D" },
  { id: "1w", pt: "1S", en: "1W" }, { id: "1mo", pt: "1M", en: "1M" },
];

const fmt = (lang: Lang, v: number | null | undefined, d = 2) =>
  v == null || !Number.isFinite(v) ? "—"
    : v.toLocaleString(lang === "pt" ? "pt-BR" : "en-US", {
        minimumFractionDigits: Math.abs(v) >= 1000 ? 0 : d,
        maximumFractionDigits: Math.abs(v) >= 1000 ? 0 : d,
      });
const fmtTime = (lang: Lang, ms: number) =>
  new Date(ms).toLocaleString(lang === "pt" ? "pt-BR" : "en-US", {
    timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });

function emaSeries(candles: Candle[], period: number) {
  const k = 2 / (period + 1);
  let ema: number | null = null;
  return candles.map((c) => {
    ema = ema == null ? c[4] : c[4] * k + ema * (1 - k);
    return { time: Math.floor(c[0] / 1000) as UTCTimestamp, value: ema };
  });
}

/** Confirmed swing highs/lows (±3 candles) not yet broken — liquidity. */
function liquidity(candles: Candle[]) {
  const highs: number[] = [], lows: number[] = [];
  for (let i = 3; i < candles.length - 3; i++) {
    const win = candles.slice(i - 3, i + 4);
    if (candles[i][2] === Math.max(...win.map((c) => c[2]))) {
      if (candles.slice(i + 1).every((c) => c[2] <= candles[i][2])) highs.push(candles[i][2]);
    }
    if (candles[i][3] === Math.min(...win.map((c) => c[3]))) {
      if (candles.slice(i + 1).every((c) => c[3] >= candles[i][3])) lows.push(candles[i][3]);
    }
  }
  const price = candles[candles.length - 1]?.[4] ?? 0;
  const above = [...new Set(highs.filter((v) => v > price))].sort((a, b) => a - b).slice(0, 2);
  const below = [...new Set(lows.filter((v) => v < price))].sort((a, b) => b - a).slice(0, 2);
  return { above, below };
}

export default function AnalysisChart({
  lang, symbol, name, item, fallback, height = 460,
}: {
  lang: Lang; symbol: string; name?: string; item?: Any;
  fallback?: Candle[]; height?: number;
}) {
  const pt = lang === "pt";
  const wrapRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const [tf, setTf] = useState<Tf>("1d");
  const [dark, setDark] = useState(false);
  const [show, setShow] = useState({
    setup: true, liquidity: true, liquidation: true, marks: true,
    cycle: true, ema: true, volume: true,
  });
  const [rulerOn, setRulerOn] = useState(false);
  const [ruler, setRuler] = useState<{ x: number; y: number; time: number; price: number }[]>([]);
  const [data, setData] = useState<Any>(null);
  const [error, setError] = useState<string | null>(null);
  const [cross, setCross] = useState<Any>(null);
  const [fs, setFs] = useState(false);
  const isCrypto = /USDT$/.test(symbol);

  const candles: Candle[] = data?.candles?.length ? data.candles : (fallback ?? []);
  const risk = item ? Math.abs((item.signal_trigger ?? item.trigger) - item.stop) : null;

  // Live fetch + visible-tab refresh (crypto 5s, stocks 60s).
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch(`/api/pulso-chart?symbol=${encodeURIComponent(symbol)}&tf=${tf}`, { cache: "no-store" });
        const json = await res.json();
        if (!alive) return;
        if (!res.ok || !json.candles?.length) throw new Error(json.error ?? `HTTP ${res.status}`);
        setData(json); setError(json.stale ? (json.error ?? "stale") : null);
      } catch (e) {
        if (alive) setError(String((e as Error)?.message ?? e));
      }
    };
    load();
    const id = setInterval(() => { if (!document.hidden) load(); }, isCrypto ? 5000 : 60000);
    return () => { alive = false; clearInterval(id); };
  }, [symbol, tf, isCrypto]);

  useEffect(() => {
    const onFs = () => setFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const liq = useMemo(() => liquidity(candles), [candles]);

  // Build / rebuild chart when data, theme or toggles change.
  useEffect(() => {
    if (!hostRef.current || !candles.length) return;
    const bg = dark ? "#0e0d0d" : "#ffffff";
    const ink = dark ? "#f4ead2" : "#2b1608";
    const grid = dark ? "#2a2320" : "#ffe8d6";
    const chart = createChart(hostRef.current, {
      autoSize: true,
      layout: { background: { type: ColorType.Solid, color: bg }, textColor: ink, fontFamily: "IBM Plex Mono, monospace", fontSize: 12 },
      grid: { vertLines: { color: grid }, horzLines: { color: grid } },
      crosshair: { mode: CrosshairMode.Normal },
      rightPriceScale: { borderColor: "#f0c9a8" },
      timeScale: { borderColor: "#f0c9a8", timeVisible: tf !== "1d" && tf !== "1w" && tf !== "1mo", secondsVisible: false },
      handleScroll: true, handleScale: true,
    });
    chartRef.current = chart;
    const cs = chart.addSeries(CandlestickSeries, {
      upColor: "#0e7a4d", downColor: "#c62f2f",
      wickUpColor: "#0e7a4d", wickDownColor: "#c62f2f", borderVisible: false,
    });
    candleRef.current = cs;
    const seen = new Set<number>();
    const bars = candles
      .map((c) => ({ time: Math.floor(c[0] / 1000) as UTCTimestamp, open: c[1], high: c[2], low: c[3], close: c[4] }))
      .filter((b) => (seen.has(b.time) ? false : (seen.add(b.time), true)));
    cs.setData(bars);

    if (show.volume) {
      const vol = chart.addSeries(HistogramSeries, { priceScaleId: "vol", priceFormat: { type: "volume" } });
      chart.priceScale("vol").applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
      vol.setData(candles.map((c) => ({
        time: Math.floor(c[0] / 1000) as UTCTimestamp, value: c[5] ?? 0,
        color: c[4] >= c[1] ? "rgba(14,122,77,.45)" : "rgba(198,47,47,.45)",
      })).filter((b, i, a) => i === 0 || b.time !== a[i - 1].time));
    }
    if (show.ema) {
      const e8 = chart.addSeries(LineSeries, { color: "#e85d04", lineWidth: 2, priceLineVisible: false, lastValueVisible: false });
      e8.setData(emaSeries(candles, 8));
      const e80 = chart.addSeries(LineSeries, { color: "#7a5a44", lineWidth: 2, priceLineVisible: false, lastValueVisible: false });
      e80.setData(emaSeries(candles, 80));
    }
    const lines: IPriceLine[] = [];
    const addLine = (price: number, color: string, title: string, style = LineStyle.Solid) => {
      if (Number.isFinite(price)) lines.push(cs.createPriceLine({ price, color, lineWidth: 2, lineStyle: style, axisLabelVisible: true, title }));
    };
    if (show.setup && item) {
      const trigger = item.signal_trigger ?? item.trigger;
      const r = Math.abs(trigger - item.stop);
      const limit = item.side === "long" ? trigger + 0.5 * r : trigger - 0.5 * r;
      addLine(trigger, "#a16207", pt ? "gatilho" : "trigger");
      addLine(limit, "#a16207", pt ? "limite +0,5R" : "limit +0.5R", LineStyle.Dashed);
      addLine(item.stop, "#c62f2f", "stop");
      addLine(item.target, "#0e7a4d", pt ? "alvo" : "target");
    }
    if (show.liquidity) {
      liq.above.forEach((v, i) => addLine(v, "#c2410c", `${pt ? "liquidez acima" : "liquidity above"}${i ? " 2" : ""}`, LineStyle.Dotted));
      liq.below.forEach((v, i) => addLine(v, "#c2410c", `${pt ? "liquidez abaixo" : "liquidity below"}${i ? " 2" : ""}`, LineStyle.Dotted));
    }
    if (show.liquidation) {
      [...liq.above, ...liq.below].forEach((v) => {
        addLine(v * 1.0035, "#b5179e", pt ? "zona liq. est." : "est. liq. zone", LineStyle.Dashed);
        addLine(v * 0.9965, "#b5179e", "", LineStyle.Dashed);
      });
    }
    if (show.cycle && candles.length) {
      addLine(Math.max(...candles.map((c) => c[2])), "#7a5a44", pt ? "topo do período" : "period high", LineStyle.Dotted);
      addLine(Math.min(...candles.map((c) => c[3])), "#7a5a44", pt ? "fundo do período" : "period low", LineStyle.Dotted);
    }
    if (show.marks && item) {
      const marks: Any[] = [];
      const at = (ms: number | null, text: string, color: string, pos: string, shape: string) => {
        if (!ms) return;
        const near = candles.reduce((best, c) => (Math.abs(c[0] - ms) < Math.abs(best[0] - ms) ? c : best), candles[0]);
        marks.push({ time: Math.floor(near[0] / 1000), position: pos, color, shape, text });
      };
      at(item.signal_ms, pt ? "sinal" : "signal", "#a16207", "aboveBar", "arrowDown");
      at(item.entry_ms, pt ? "entrada" : "entry", "#0e7a4d", "belowBar", "arrowUp");
      at(item.exit_ms, pt ? "saída" : "exit", "#c62f2f", "aboveBar", "circle");
      if (marks.length) createSeriesMarkers(cs, marks.sort((a, b) => a.time - b.time));
    }
    chart.subscribeCrosshairMove((param) => {
      const bar = param.seriesData.get(cs) as Any;
      if (!bar || param.time == null) { setCross(null); return; }
      const idx = candles.findIndex((c) => Math.floor(c[0] / 1000) === Number(param.time));
      setCross({ ...bar, ms: Number(param.time) * 1000, idx });
    });
    chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, bars.length - 160), to: bars.length + 4 });
    return () => { chart.remove(); chartRef.current = null; candleRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, dark, show, tf, symbol, fs]);

  const quote = data?.quote;
  const stateLabel = !quote ? (pt ? "carregando cotação…" : "loading quote…")
    : quote.state === "live" ? (pt ? "AO VIVO" : "LIVE")
    : quote.state === "delayed" ? (pt ? `atrasado ${Math.round(quote.delay_sec / 60)} min` : `delayed ${Math.round(quote.delay_sec / 60)} min`)
    : quote.state === "closed" ? (pt ? "mercado fechado / último preço" : "market closed / last price")
    : (pt ? "fonte indisponível, último dado válido" : "source unavailable, last valid data");
  const crossPct = cross && cross.open ? ((cross.close / cross.open) - 1) * 100 : null;
  const crossR = cross && risk && item
    ? (((item.side === "long" ? 1 : -1) * (cross.close - (item.signal_trigger ?? item.trigger))) / risk) : null;

  const rulerInfo = ruler.length === 2 ? (() => {
    const [a, b] = ruler;
    const pct = ((b.price / a.price) - 1) * 100;
    const bars = Math.abs(b.time - a.time);
    return { pct, diff: b.price - a.price, bars, r: risk ? Math.abs(b.price - a.price) / risk : null };
  })() : null;

  const toggle = (key: keyof typeof show, label: string) => (
    <button type="button" aria-pressed={show[key]}
      onClick={() => setShow((s) => ({ ...s, [key]: !s[key] }))}
      style={{
        minHeight: 40, padding: "6px 10px", fontWeight: 800, cursor: "pointer",
        border: "2px solid #c2410c", borderRadius: 6,
        background: show[key] ? "#c2410c" : "#fff4ec", color: show[key] ? "#fff" : "#2b1608",
      }}>{label}</button>
  );

  return (
    <div ref={wrapRef} style={{ background: dark ? "#0e0d0d" : "#fff4ec", padding: 10, border: "2px solid #f0c9a8", borderRadius: 8, height: fs ? "100%" : undefined, maxWidth: "100%", boxSizing: "border-box", overflow: "hidden" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
        <b style={{ fontSize: 20, color: dark ? "#f4ead2" : "#2b1608" }}>{symbol}{name ? ` · ${name}` : ""}</b>
        <b style={{ fontSize: 24, color: "#c2410c", fontVariantNumeric: "tabular-nums" }}>{fmt(lang, quote?.price)}</b>
        <span style={{ fontWeight: 900, color: quote?.state === "live" ? "#0e7a4d" : "#a16207" }}>{stateLabel}</span>
        <span style={{ fontWeight: 700, color: dark ? "#f4ead2" : "#7a5a44" }}>
          {data ? `${data.source} · ${fmtTime(lang, quote?.ts ?? data.fetched_at)} (Brasília) · ${pt ? "atualiza" : "refresh"} ${isCrypto ? "5s" : "60s"}` : ""}
        </span>
        <span style={{ marginLeft: "auto", display: "flex", gap: 6, flexWrap: "wrap" }}>
          {TFS.map((t) => (
            <button key={t.id} type="button" onClick={() => { setTf(t.id); setRuler([]); }}
              style={{ minHeight: 40, padding: "6px 12px", fontWeight: 900, cursor: "pointer", border: "2px solid #c2410c", borderRadius: 6, background: tf === t.id ? "#c2410c" : "#fff", color: tf === t.id ? "#fff" : "#2b1608" }}>
              {pt ? t.pt : t.en}
            </button>
          ))}
        </span>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
        <button type="button" onClick={() => wrapRef.current?.requestFullscreen?.()}
          style={{ minHeight: 40, padding: "6px 10px", fontWeight: 800, cursor: "pointer", border: "2px solid #2b1608", borderRadius: 6, background: "#fff", color: "#2b1608" }}>
          {pt ? "Tela cheia" : "Fullscreen"}
        </button>
        <button type="button" onClick={() => setDark(!dark)}
          style={{ minHeight: 40, padding: "6px 10px", fontWeight: 800, cursor: "pointer", border: "2px solid #2b1608", borderRadius: 6, background: dark ? "#fff" : "#0e0d0d", color: dark ? "#2b1608" : "#f4ead2" }}>
          {pt ? "Fundo preto/branco" : "Black/white background"}
        </button>
        <button type="button" aria-pressed={rulerOn} onClick={() => { setRulerOn(!rulerOn); setRuler([]); }}
          style={{ minHeight: 40, padding: "6px 10px", fontWeight: 800, cursor: "pointer", border: "2px solid #b5179e", borderRadius: 6, background: rulerOn ? "#b5179e" : "#fff", color: rulerOn ? "#fff" : "#2b1608" }}>
          {pt ? "Régua (medir %)" : "Ruler (measure %)"}
        </button>
        <button type="button" onClick={() => chartRef.current?.timeScale().setVisibleLogicalRange({ from: Math.max(0, candles.length - 160), to: candles.length + 4 })}
          style={{ minHeight: 40, padding: "6px 10px", fontWeight: 800, cursor: "pointer", border: "2px solid #2b1608", borderRadius: 6, background: "#fff", color: "#2b1608" }}>
          {pt ? "Resetar zoom" : "Reset zoom"}
        </button>
        {toggle("setup", pt ? "Setup (entrada, stop, alvo)" : "Setup (entry, stop, target)")}
        {toggle("liquidity", pt ? "Liquidez" : "Liquidity")}
        {toggle("liquidation", pt ? "Zonas de liquidação" : "Liquidation zones")}
        {toggle("marks", pt ? "Marcas no gráfico" : "Chart marks")}
        {toggle("cycle", pt ? "Ciclo (quedas e repiques)" : "Cycle (falls and bounces)")}
        {toggle("ema", "EMA 8/80")}
        {toggle("volume", pt ? "Volume" : "Volume")}
      </div>
      <div aria-live="polite" style={{ fontWeight: 800, fontVariantNumeric: "tabular-nums", color: dark ? "#f4ead2" : "#2b1608", marginBottom: 6, minHeight: 22 }}>
        {rulerOn && ruler.length < 2
          ? (pt ? `Régua: toque/clique no ${ruler.length === 0 ? "primeiro" : "segundo"} ponto.` : `Ruler: tap/click the ${ruler.length === 0 ? "first" : "second"} point.`)
          : rulerInfo
            ? `${pt ? "Régua" : "Ruler"}: ${rulerInfo.pct >= 0 ? "+" : ""}${fmt(lang, rulerInfo.pct)}% · ${fmt(lang, rulerInfo.diff)} · ${rulerInfo.bars} ${pt ? "candles" : "candles"}${rulerInfo.r != null ? ` · ${fmt(lang, rulerInfo.r)}R` : ""}`
            : cross
              ? `${fmtTime(lang, cross.ms)} · O ${fmt(lang, cross.open)} H ${fmt(lang, cross.high)} L ${fmt(lang, cross.low)} C ${fmt(lang, cross.close)} · ${crossPct != null ? `${crossPct >= 0 ? "+" : ""}${fmt(lang, crossPct)}%` : ""}${crossR != null ? ` · ${crossR >= 0 ? "+" : ""}${fmt(lang, crossR)}R ${pt ? "do gatilho" : "from trigger"}` : ""}`
              : (pt ? "Passe o dedo/mouse para OHLC · arraste para mover · pinça/scroll para zoom." : "Hover/touch for OHLC · drag to pan · pinch/scroll to zoom.")}
      </div>
      {error && (
        <div style={{ fontWeight: 800, color: "#c62f2f", marginBottom: 6 }}>
          {pt ? "Fonte ao vivo falhou" : "Live source failed"}: {error}. {pt ? "Mostrando último dado válido/coletado, com horário acima." : "Showing last valid/collected data, timestamp above."}
        </div>
      )}
      <div style={{ position: "relative", height: fs ? "calc(100% - 150px)" : height }}>
        <div ref={hostRef} style={{ position: "absolute", inset: 0 }} />
        {rulerOn && (
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", cursor: "crosshair", touchAction: "none" }}
            onPointerDown={(ev) => {
              const rect = (ev.currentTarget as SVGSVGElement).getBoundingClientRect();
              const x = ev.clientX - rect.left, y = ev.clientY - rect.top;
              const time = chartRef.current?.timeScale().coordinateToTime(x);
              const price = candleRef.current?.coordinateToPrice(y);
              if (time == null || price == null) return;
              const idx = candles.findIndex((c) => Math.floor(c[0] / 1000) === Number(time));
              setRuler((r) => (r.length >= 2 ? [{ x, y, time: idx, price }] : [...r, { x, y, time: idx, price }]));
            }}>
            {ruler.length === 2 && (
              <>
                <line x1={ruler[0].x} y1={ruler[0].y} x2={ruler[1].x} y2={ruler[1].y} stroke="#b5179e" strokeWidth="3" strokeDasharray="7 5" />
                <rect x={Math.min(ruler[0].x, ruler[1].x)} y={Math.min(ruler[0].y, ruler[1].y)}
                  width={Math.abs(ruler[1].x - ruler[0].x)} height={Math.abs(ruler[1].y - ruler[0].y)}
                  fill="rgba(181,23,158,.12)" stroke="#b5179e" />
              </>
            )}
            {ruler.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="7" fill="#b5179e" stroke="#fff" strokeWidth="2" />)}
          </svg>
        )}
      </div>
      <div style={{ fontWeight: 700, color: dark ? "#f4ead2" : "#7a5a44", marginTop: 8 }}>
        {pt
          ? `EMA8 laranja · EMA80 marrom · liquidez = topos/fundos confirmados (±3) ainda não rompidos (acima: ${liq.above.map((v) => fmt(lang, v)).join(", ") || "—"}; abaixo: ${liq.below.map((v) => fmt(lang, v)).join(", ") || "—"}) · zona de liquidação é estimativa em volta da liquidez, não dado de corretora · sinal do setup continua no candle diário fechado, separado do preço ao vivo.`
          : `EMA8 orange · EMA80 brown · liquidity = confirmed swings (±3) not yet broken (above: ${liq.above.map((v) => fmt(lang, v)).join(", ") || "—"}; below: ${liq.below.map((v) => fmt(lang, v)).join(", ") || "—"}) · liquidation zone is an estimate around liquidity, not exchange data · setup signal stays on the closed daily candle, separate from the live price.`}
      </div>
    </div>
  );
}

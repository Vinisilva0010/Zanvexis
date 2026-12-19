import { NextRequest, NextResponse } from "next/server";

// Live quote + candles for the Pulso de Tendência analysis chart.
// Crypto: Binance public market data (near real time, forming candle included).
// Stocks/indices/FX: Yahoo chart endpoint (unofficial; may be delayed —
// B3 roughly 15 min). The response always carries the source timestamp and
// an honest state; the setup signal itself stays on closed daily candles
// from the daily snapshot and is never recomputed here.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CRYPTO = new Set(["BTCUSDT", "ETHUSDT", "SOLUSDT"]);
const YAHOO = new Set([
  "^BVSP", "USDBRL=X", "ITUB4.SA", "ITSA4.SA", "BBDC4.SA", "BPAC11.SA",
  "B3SA3.SA", "BBAS3.SA", "VALE3.SA", "PETR4.SA", "PRIO3.SA", "SBSP3.SA",
  "CMIG4.SA", "CPLE3.SA", "CPFE3.SA", "LREN3.SA", "ENEV3.SA", "PSSA3.SA",
  "ALPA4.SA", "ABEV3.SA", "SPY", "QQQ", "XLV", "XLP", "SMH", "GLD", "AU",
  "GFI", "T", "IBKR", "NVDA", "AAPL", "GOOGL", "AMZN", "PLTR", "SHOP",
  "SOFI", "RKLB", "QTUM", "INJ-USD", "XLF", "XLB", "AVGO", "AMD", "ORCL",
  "CSCO", "QCOM", "AXP", "JNJ", "ABBV", "TMO", "PEP", "DE", "BA",
]);
const TFS = new Set(["15m", "1h", "4h", "1d", "1w", "1mo"]);
const UA = "Mozilla/5.0 (X11; Linux x86_64) zanvexis-pulso-chart/1.0";

type Candle = [number, number, number, number, number, number];
type Payload = {
  symbol: string; tf: string; source: string; fetched_at: number;
  quote: { price: number; ts: number; state: "live" | "delayed" | "closed" | "unavailable"; delay_sec: number };
  candles: Candle[]; stale?: boolean; error?: string;
};
const cache = new Map<string, { at: number; payload: Payload }>();

async function fetchJson(url: string) {
  const res = await fetch(url, {
    headers: { "user-agent": UA, accept: "application/json" },
    signal: AbortSignal.timeout(15000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${new URL(url).host}`);
  return res.json();
}

async function binance(symbol: string, tf: string): Promise<Payload> {
  const interval = tf === "1mo" ? "1M" : tf;
  const rows = await fetchJson(
    `https://data-api.binance.vision/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=500`,
  );
  const candles: Candle[] = (rows as unknown[][]).map((r) => [
    Number(r[0]), Number(r[1]), Number(r[2]), Number(r[3]), Number(r[4]), Number(r[5]),
  ]).filter((c) => c.every(Number.isFinite));
  const last = candles[candles.length - 1];
  const now = Date.now();
  return {
    symbol, tf, source: "Binance", fetched_at: now,
    quote: { price: last[4], ts: now, state: "live", delay_sec: 0 },
    candles,
  };
}

const YAHOO_RANGE: Record<string, [string, string]> = {
  "15m": ["5d", "15m"], "1h": ["1mo", "60m"], "4h": ["3mo", "60m"],
  "1d": ["5y", "1d"], "1w": ["10y", "1wk"], "1mo": ["max", "1mo"],
};

function aggregate4h(candles: Candle[]): Candle[] {
  const out: Candle[] = [];
  for (const c of candles) {
    const bucket = Math.floor(c[0] / (4 * 3600_000)) * 4 * 3600_000;
    const last = out[out.length - 1];
    if (last && last[0] === bucket) {
      last[2] = Math.max(last[2], c[2]); last[3] = Math.min(last[3], c[3]);
      last[4] = c[4]; last[5] += c[5];
    } else out.push([bucket, c[1], c[2], c[3], c[4], c[5]]);
  }
  return out;
}

async function yahoo(symbol: string, tf: string): Promise<Payload> {
  const [range, interval] = YAHOO_RANGE[tf];
  const enc = symbol.replaceAll("^", "%5E").replaceAll("=", "%3D");
  const json = await fetchJson(
    `https://query1.finance.yahoo.com/v8/finance/chart/${enc}?range=${range}&interval=${interval}&includePrePost=false`,
  );
  const result = json?.chart?.result?.[0];
  if (!result) throw new Error("Yahoo sem resultado");
  const ts: number[] = result.timestamp ?? [];
  const q = result.indicators?.quote?.[0] ?? {};
  let candles: Candle[] = ts.map((t, i) => [
    t * 1000, q.open?.[i], q.high?.[i], q.low?.[i], q.close?.[i], q.volume?.[i] ?? 0,
  ] as Candle).filter((c) => c.slice(0, 5).every((v) => Number.isFinite(v)));
  if (tf === "4h") candles = aggregate4h(candles);
  candles = candles.slice(-500);
  const meta = result.meta ?? {};
  const now = Date.now();
  const quoteTs = meta.regularMarketTime ? meta.regularMarketTime * 1000 : now;
  const price = Number(meta.regularMarketPrice ?? candles[candles.length - 1]?.[4]);
  const ageSec = Math.max(0, Math.round((now - quoteTs) / 1000));
  const isB3 = symbol.endsWith(".SA") || symbol === "^BVSP";
  const state = ageSec > 20 * 60 ? "closed" : "delayed";
  return {
    symbol, tf, source: isB3 ? "Yahoo (B3, atraso ~15 min)" : "Yahoo",
    fetched_at: now,
    quote: { price, ts: quoteTs, state, delay_sec: ageSec },
    candles,
  };
}

export async function GET(req: NextRequest) {
  const symbol = (req.nextUrl.searchParams.get("symbol") ?? "").toUpperCase();
  const tf = req.nextUrl.searchParams.get("tf") ?? "1d";
  const isCrypto = CRYPTO.has(symbol);
  if ((!isCrypto && !YAHOO.has(symbol)) || !TFS.has(tf)) {
    return NextResponse.json({ error: "symbol/tf fora da lista" }, { status: 400 });
  }
  const key = `${symbol}|${tf}`;
  const ttl = isCrypto ? 4000 : 55000;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ttl) return NextResponse.json(hit.payload);
  try {
    const payload = isCrypto ? await binance(symbol, tf) : await yahoo(symbol, tf);
    if (!payload.candles.length) throw new Error("sem candles");
    cache.set(key, { at: Date.now(), payload });
    return NextResponse.json(payload);
  } catch (e) {
    if (hit) {
      return NextResponse.json({
        ...hit.payload, stale: true,
        quote: { ...hit.payload.quote, state: "unavailable" },
        error: String((e as Error)?.message ?? e),
      });
    }
    return NextResponse.json(
      { error: String((e as Error)?.message ?? e), symbol, tf, candles: [] },
      { status: 502 },
    );
  }
}

// Public, keyless market sources — the same ones upstream uses.
// Yahoo is an unofficial endpoint (upstream says so too): per-symbol errors
// are collected, never fatal, and 429/5xx get two backed-off retries.
import { closedOnly, isValidYahooSymbol, parseBinanceDaily, parseFearGreed, parseIpoCalendar, parseRss, parseYahooChart } from "./lib.mjs";

const UA = "Mozilla/5.0 (X11; Linux x86_64) zanvexis-trend-public/0.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function fetchText(url, { fetchImpl = fetch, timeoutMs = 20000, retries = 2 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetchImpl(url, {
        headers: { "user-agent": UA, accept: "application/json,text/plain,*/*" },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (res.ok) return await res.text();
      lastError = new Error(`HTTP ${res.status} for ${new URL(url).host}`);
      if (!(res.status === 429 || res.status >= 500)) throw lastError;
    } catch (e) {
      lastError = e;
      if (e?.message?.startsWith("HTTP 4") && !e.message.startsWith("HTTP 429")) throw e;
    }
    if (attempt < retries) await sleep(1000 * 3 ** attempt);
  }
  throw lastError;
}

const encodeYahoo = (s) => s.replaceAll("^", "%5E").replaceAll("=", "%3D");

/** Up to 10 years of closed daily/weekly candles, like upstream fetch_chart. */
export async function fetchYahoo(symbol, interval, nowMs, opts = {}) {
  if (!isValidYahooSymbol(symbol)) throw new Error(`invalid symbol ${symbol}`);
  const step = interval === "1w" ? "1wk" : "1d";
  const text = await fetchText(
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeYahoo(symbol)}?range=10y&interval=${step}`,
    opts,
  );
  return closedOnly(parseYahooChart(text), interval, nowMs);
}

/**
 * Full closed daily history from Binance's public market-data API,
 * paginated 1000 candles at a time from 2017. Upstream instead extends a
 * monthly-archive history kept in data/ on Vini's computer; the candles
 * are the same source either way.
 */
export async function fetchBinanceDaily(symbol, nowMs, opts = {}) {
  if (!/^[A-Z0-9]{2,15}USDT$/.test(symbol)) throw new Error(`invalid symbol ${symbol}`);
  const bars = [];
  let start = Date.UTC(2017, 0, 1);
  for (let page = 0; page < 20; page++) {
    const text = await fetchText(
      `https://data-api.binance.vision/api/v3/klines?symbol=${symbol}&interval=1d&startTime=${start}&limit=1000`,
      opts,
    );
    const rows = JSON.parse(text);
    const closed = parseBinanceDaily(rows, nowMs);
    bars.push(...closed);
    if (!Array.isArray(rows) || rows.length < 1000) break;
    const lastOpen = rows[rows.length - 1][0];
    if (!Number.isInteger(lastOpen) || lastOpen + 86400000 >= nowMs) break;
    start = lastOpen + 86400000;
  }
  return bars;
}

export async function fetchFearGreed(opts = {}) {
  const text = await fetchText("https://api.alternative.me/fng/?limit=40&format=json", opts);
  return parseFearGreed(text);
}

/** Bounded-concurrency map; results keep input order, errors are values. */
export async function pool(items, size, fn) {
  const out = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      try {
        out[i] = { ok: true, value: await fn(items[i], i) };
      } catch (e) {
        out[i] = { ok: false, error: String(e?.message ?? e) };
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, worker));
  return out;
}

/** Long daily history for the crash/capitulation indices, from 1990.
 * range=max would silently return quarterly bars; period1/period2 keeps 1d. */
export async function fetchYahooLong(symbol, nowMs, opts = {}) {
  if (!isValidYahooSymbol(symbol)) throw new Error(`invalid symbol ${symbol}`);
  const period2 = Math.floor(nowMs / 1000);
  const text = await fetchText(
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeYahoo(symbol)}?period1=631152000&period2=${period2}&interval=1d`,
    { timeoutMs: 30000, ...opts },
  );
  return closedOnly(parseYahooChart(text), "1d", nowMs);
}

/** One month of the Nasdaq IPO calendar (unofficial, like upstream). */
export async function fetchIpoMonth(year, month, opts = {}) {
  const text = await fetchText(
    `https://api.nasdaq.com/api/ipo/calendar?date=${year}-${String(month).padStart(2, "0")}`,
    { timeoutMs: 25000, retries: 1, ...opts },
  );
  return parseIpoCalendar(text);
}

/** One RSS feed from the committed lists; failures are the caller's to log. */
export async function fetchRss(url, opts = {}) {
  const text = await fetchText(url, { timeoutMs: 15000, retries: 1, ...opts });
  return parseRss(text, new URL(url).hostname.replace(/^www\./, ""));
}

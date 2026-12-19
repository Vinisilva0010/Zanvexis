#!/usr/bin/env node
// Pulso de Tendência collector (Zanvexis-side).
//
// Reads the committed public lists of trend-pullback, recomputes the public
// readings from the same keyless sources the real tool uses (Yahoo chart,
// Binance public klines, alternative.me, Nasdaq IPO calendar, RSS feeds),
// and writes the public snapshot + accumulated history + status + this
// page's own signal collection. It never touches the real repo, the
// login-only dashboard, Telegram, or any secret. Long Tail is excluded.
//
//   node scripts/pulso-tendencia/collect.mjs [--out <dir>] [--limit N]
//        [--symbols SPY,NVDA] [--config-dir <local upstream checkout>]
//        [--no-crypto] [--no-extras] [--concurrency 4]
//
// Default out: public/pulso-tendencia (committed by the daily workflow).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  UPSTREAM, assertPublic, assessFreshness, buildAlerts,
  buildCryptoAsset, buildMarketAsset, buyLimit, classifyMood,
  collectionSummary, crashCapitulation, expectedNextMs, inEventWindow,
  isSpac, mergeAlerts, mergeCollection, mergeHistory, parseEvents,
  parseWatchlist, practicalOutcome, DAY_MS,
} from "./lib.mjs";
import {
  fetchBinanceDaily, fetchFearGreed, fetchIpoMonth, fetchRss, fetchText,
  fetchYahoo, fetchYahooLong, pool,
} from "./sources.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_OUT = path.resolve(here, "../../public/pulso-tendencia");

function args(argv) {
  const o = { out: DEFAULT_OUT, limit: null, symbols: null, configDir: null, crypto: true, extras: true, concurrency: 4 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--out") o.out = argv[++i];
    else if (a === "--limit") o.limit = Number(argv[++i]);
    else if (a === "--symbols") o.symbols = argv[++i].split(",").map((s) => s.trim()).filter(Boolean);
    else if (a === "--config-dir") o.configDir = argv[++i];
    else if (a === "--concurrency") o.concurrency = Math.max(1, Number(argv[++i]) || 4);
    else if (a === "--no-crypto") o.crypto = false;
    else if (a === "--no-extras") o.extras = false;
    else throw new Error(`unknown argument ${a}`);
  }
  return o;
}

async function configText(name, configDir) {
  if (configDir) return readFile(path.join(configDir, "config", name), "utf8");
  return fetchText(`${UPSTREAM.configBase}/${name}`);
}

const feedUrls = (text) => text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));

async function collectCrash(nowMs, errors) {
  const symbols = { spx: "^GSPC", vix: "^VIX", vix3m: "^VIX3M", tnx: "^TNX", fvx: "^FVX", dollar: "DX-Y.NYB", spy: "SPY" };
  const series = {};
  await Promise.all(Object.entries(symbols).map(async ([key, symbol]) => {
    try { series[key] = await fetchYahooLong(symbol, nowMs); }
    catch (e) { series[key] = []; errors.push({ source: "yahoo-crash", symbol, error: String(e?.message ?? e) }); }
  }));
  if (!series.spx?.length) return null;
  return crashCapitulation(series.spx, series);
}

async function collectIpos(nowMs, errors) {
  const today = new Date(nowMs);
  const months = [-1, 0, 1].map((off) => {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + off, 1));
    return [d.getUTCFullYear(), d.getUTCMonth() + 1];
  });
  const upcoming = [];
  const priced = [];
  let ok = 0;
  await Promise.all(months.map(async ([y, m]) => {
    try {
      const cal = await fetchIpoMonth(y, m);
      upcoming.push(...cal.upcoming);
      priced.push(...cal.priced);
      ok++;
    } catch (e) {
      errors.push({ source: "nasdaq-ipo", symbol: `${y}-${m}`, error: String(e?.message ?? e) });
    }
  }));
  if (!ok) return { status: "unavailable", upcoming: [], recent: [], observation_only: true };
  const dedupe = (list) => [...new Map(list.map((x) => [x.symbol, x])).values()];
  const up = dedupe(upcoming)
    .filter((u) => u.amount >= 1e8 && !isSpac(u.company) && u.date_ms >= nowMs - DAY_MS)
    .sort((a, b) => a.date_ms - b.date_ms);
  const recentRaw = dedupe(priced)
    .filter((p) => p.amount >= 5e8 && !isSpac(p.company) && p.date_ms <= nowMs && nowMs - p.date_ms <= 90 * DAY_MS)
    .sort((a, b) => b.date_ms - a.date_ms)
    .slice(0, 24);
  const enriched = await pool(recentRaw, 4, async (p) => {
    try {
      const daily = await fetchYahoo(p.symbol, "1d", nowMs);
      const first = daily.find((b) => b.open_time_ms >= p.date_ms && b.open_time_ms < p.date_ms + 7 * DAY_MS);
      const last = daily[daily.length - 1];
      return {
        ...p,
        first: first ? [first.open, first.high, first.low, first.close] : null,
        days: first ? daily.filter((b) => b.open_time_ms >= first.open_time_ms).length : 0,
        last: last?.close ?? null,
        from_ipo: last && p.price > 0 ? (last.close / p.price - 1) * 100 : null,
      };
    } catch {
      return { ...p, first: null, days: 0, last: null, from_ipo: null };
    }
  });
  return {
    status: "ok", observation_only: true,
    upcoming: up,
    recent: enriched.map((r) => (r.ok ? r.value : null)).filter(Boolean),
  };
}

async function collectMood(configDir, nowMs, errors) {
  const out = { status: "ok", simplified: true };
  for (const [market, file] of [["cripto", "news_feeds.txt"], ["acoes", "news_feeds_stocks.txt"]]) {
    try {
      const urls = feedUrls(await configText(file, configDir));
      const results = await pool(urls, 4, (url) => fetchRss(url));
      const items = [];
      results.forEach((r, i) => {
        if (r.ok) items.push(...r.value);
        else errors.push({ source: "rss", symbol: new URL(urls[i]).hostname, error: r.error });
      });
      out[market] = classifyMood(items, nowMs);
      if (!items.length) out.status = "degraded";
    } catch (e) {
      out[market] = { hours: 24, up: 0, down: 0, unclear: 0, score: 0, items: [] };
      out.status = "degraded";
      errors.push({ source: "rss-config", symbol: file, error: String(e?.message ?? e) });
    }
  }
  return out;
}

export async function collect(opts, nowMs = Date.now(), prev = {}) {
  const errors = [];
  const [watchText, universeText, eventsText] = await Promise.all([
    configText("watchlist.csv", opts.configDir),
    configText("trade_universe.csv", opts.configDir),
    configText("events.csv", opts.configDir),
  ]);
  const listed = parseWatchlist(watchText);
  const universe = parseWatchlist(universeText);
  const listedSymbols = new Set(listed.map((i) => i.symbol));
  let items = [...listed, ...universe.filter((i) => i.group === "EUA" && !listedSymbols.has(i.symbol))];
  if (opts.symbols) items = items.filter((i) => opts.symbols.includes(i.symbol));
  if (opts.limit) items = items.slice(0, opts.limit);

  let attempted = 0;
  const marketResults = await pool(items, opts.concurrency, async (item) => {
    attempted += 2;
    const [daily, weekly] = await Promise.all([
      fetchYahoo(item.symbol, "1d", nowMs),
      fetchYahoo(item.symbol, "1w", nowMs),
    ]);
    if (daily.length <= 2 || weekly.length <= 2)
      throw new Error(`too few candles (${daily.length}d/${weekly.length}w)`);
    return { item, daily, asset: buildMarketAsset(item, daily, weekly), listed: listedSymbols.has(item.symbol) };
  });
  const assets = [];
  const candidates = [];
  const events = parseEvents(eventsText);
  marketResults.forEach((r, i) => {
    if (!r.ok) return errors.push({ source: "yahoo", symbol: items[i].symbol, error: r.error });
    const { item, daily, asset, listed: isListed } = r.value;
    const live = asset.stormer.some((x) => x.status === "sinal" || x.status === "aberto");
    if (isListed || live) assets.push(asset);
    // Own collection: US daily candidato only (the proven setup), as upstream.
    // Only live signals are recorded, plus ones this collector already knows
    // (so their closing is captured) — historical closed trades are not backfilled.
    if (item.group === "EUA")
      for (const it of asset.stormer)
        if (it.role === "candidato" && it.tf === "1d" &&
            (it.status === "sinal" || it.status === "aberto" || prev.collection?.records?.[it.key])) {
          const trigger = it.signal_trigger ?? it.trigger;
          candidates.push({
            key: it.key, symbol: item.symbol, name: item.name,
            signal_ms: it.signal_ms, trigger, stop: it.stop, target: it.target,
            limit: buyLimit(trigger, it.stop), status: it.status, result_r: it.r,
            in_window: inEventWindow(it.signal_ms, events),
            practical: practicalOutcome(daily, { signal_ms: it.signal_ms, trigger, stop: it.stop, target: it.target }),
          });
        }
  });

  const cryptoAssets = [];
  if (opts.crypto) {
    for (const symbol of ["BTCUSDT", "ETHUSDT", "SOLUSDT"]) {
      attempted += 1;
      try {
        cryptoAssets.push(buildCryptoAsset(symbol, await fetchBinanceDaily(symbol, nowMs)));
      } catch (e) {
        errors.push({ source: "binance", symbol, error: String(e?.message ?? e) });
      }
    }
  }

  let fearGreed = null;
  attempted += 1;
  try {
    fearGreed = await fetchFearGreed();
  } catch (e) {
    errors.push({ source: "alternative.me", symbol: "fear_greed", error: String(e?.message ?? e) });
  }

  let crash = null;
  let ipos = { status: "unavailable", upcoming: [], recent: [], observation_only: true };
  let mood = { status: "unavailable", simplified: true, cripto: null, acoes: null };
  if (opts.extras) {
    attempted += 7;
    crash = await collectCrash(nowMs, errors);
    ipos = await collectIpos(nowMs, errors);
    mood = await collectMood(opts.configDir, nowMs, errors);
  }

  const collectionState = mergeCollection(prev.collection ?? null, candidates, nowMs);
  const collection = collectionSummary(collectionState);
  const alerts = mergeAlerts(prev.alerts ?? [], buildAlerts({
    markets: { assets }, crypto: { assets: cryptoAssets },
    events: { next: events.find((e) => e.ms >= nowMs) ?? null },
    fearGreed, crash, ipos, mood,
  }, nowMs));

  const snapshot = {
    contract: 1,
    version: 1,
    generated_ms: nowMs,
    generated_at: new Date(nowMs).toISOString(),
    expected_next_ms: expectedNextMs(nowMs),
    provenance: {
      upstream: UPSTREAM,
      lists: {
        watchlist: listed.length,
        trade_universe: universe.length,
        trade_universe_us: universe.filter((i) => i.group === "EUA").length,
        trade_universe_br: universe.filter((i) => i.group === "Brasil").length,
        events: events.length,
        attempted_assets: items.length,
      },
      sources: [
        "query1.finance.yahoo.com/v8/finance/chart (10y markets, max crash indices; closed candles only)",
        "data-api.binance.vision/api/v3/klines (daily, closed only, from 2017)",
        "api.alternative.me/fng (40 days)",
        "api.nasdaq.com/api/ipo/calendar (prev/current/next month)",
        "RSS feeds from the committed news lists (simplified mood)",
      ],
      note: "Recomputed Zanvexis-side from public lists + keyless sources. Not the login-only dashboard snapshot; books, private alerts and the private collection stay on Vini's computer. This page's collection starts at its first run.",
    },
    counts: {
      attempted,
      market_assets_shown: assets.length,
      market_assets_loaded: marketResults.filter((r) => r.ok).length,
      crypto_assets: cryptoAssets.length,
      live_market_signals: assets.flatMap((a) => a.stormer).filter((x) => x.status === "sinal" || x.status === "aberto").length,
      live_crypto_signals: cryptoAssets.flatMap((a) => a.stormer).filter((x) => x.status === "sinal" || x.status === "aberto").length,
      alerts: alerts.length,
      ipos_upcoming: ipos.upcoming.length,
      ipos_recent: ipos.recent.length,
      collection_signals: collection.signals,
      errors: errors.length,
    },
    markets: { version: 1, generated_ms: nowMs, assets },
    crypto: { version: 1, generated_ms: nowMs, assets: cryptoAssets },
    fear_greed: fearGreed,
    mood,
    crash_risk: crash?.crash_risk ?? null,
    capitulation: crash?.capitulation ?? null,
    crash_history: crash?.history ?? [],
    crash_as_of_ms: crash?.as_of_ms ?? null,
    spx: crash?.spx ?? null,
    quality: {
      observation_only: true, status: "unavailable", shortlist: [],
      reason_pt: "A lista de empresas boas que caíram muito usa fundamentos da SEC (EDGAR) e não foi portada para esta página. Nada aqui é inventado no lugar dela.",
      reason_en: "The quality shortlist uses SEC (EDGAR) fundamentals and was not ported to this page. Nothing is invented in its place.",
    },
    ipos,
    collection,
    alerts,
    events: { all: events, next: events.find((e) => e.ms >= nowMs) ?? null },
    errors,
  };
  snapshot.freshness = assessFreshness(snapshot, nowMs);
  assertPublic(snapshot);
  assertPublic(collectionState);
  return { snapshot, collectionState };
}

async function readJson(file) {
  try { return JSON.parse(await readFile(file, "utf8")); } catch { return null; }
}

async function main() {
  const opts = args(process.argv.slice(2));
  const outDir = path.resolve(opts.out);
  await mkdir(outDir, { recursive: true });
  const prevSnapshot = await readJson(path.join(outDir, "snapshot.json"));
  const prevCollection = await readJson(path.join(outDir, "collection.json"));
  const { snapshot, collectionState } = await collect(opts, Date.now(), {
    collection: prevCollection,
    alerts: prevSnapshot?.alerts ?? [],
  });
  if (snapshot.counts.market_assets_loaded === 0 && snapshot.counts.crypto_assets === 0)
    throw new Error("no market or crypto data loaded; keeping the previous snapshot");
  let history = (await readJson(path.join(outDir, "history.json"))) ?? [];
  history = mergeHistory(history, snapshot);
  const write = (name, value) =>
    writeFile(path.join(outDir, name), JSON.stringify(value, null, 2) + "\n");
  // Snapshot is machine-read by the page: compact (candles dominate).
  await writeFile(path.join(outDir, "snapshot.json"), JSON.stringify(snapshot) + "\n");
  await write("history.json", history);
  await write("collection.json", collectionState);
  await write("status.json", {
    generated_ms: snapshot.generated_ms,
    generated_at: snapshot.generated_at,
    expected_next_ms: snapshot.expected_next_ms,
    freshness: snapshot.freshness,
    counts: snapshot.counts,
    errors: snapshot.errors,
  });
  console.log(
    `snapshot ${snapshot.generated_at} freshness=${snapshot.freshness.state} ` +
      `markets=${snapshot.counts.market_assets_shown}/${snapshot.provenance.lists.attempted_assets} ` +
      `crypto=${snapshot.counts.crypto_assets} live_signals=${snapshot.counts.live_market_signals}+${snapshot.counts.live_crypto_signals} ` +
      `alerts=${snapshot.counts.alerts} ipos=${snapshot.counts.ipos_upcoming}+${snapshot.counts.ipos_recent} ` +
      `crash=${snapshot.crash_risk?.score ?? "n/a"} errors=${snapshot.counts.errors} history_days=${history.length} -> ${outDir}`,
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(String(e?.stack ?? e));
    process.exitCode = 1;
  });
}

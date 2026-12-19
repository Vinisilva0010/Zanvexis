// Parity against the committed upstream rules: Rust unit-test vectors from
// stormer.rs / markets.rs / mood.rs / stock_trades.rs / crash.rs /
// capitulation.rs, transcribed. Upstream code is never executed here.
import assert from "node:assert/strict";
import test from "node:test";
import {
  DAY_MS, assertPublic, assessFreshness, buildAlerts, buildMarketAsset, buyLimit,
  classifyMood, closedOnly, collectionSummary, crashCapitulation, ema,
  expectedNextMs, makeChart, marketRole, mergeAlerts, mergeCollection,
  mergeHistory, monthlyFromWeekly, longView, parseBinanceDaily, parseEvents,
  parseFearGreed, parseIpoCalendar, parseRss, parseWatchlist, parseYahooChart,
  practicalOutcome, publicFromLive, scan, sig6, weeklyFromDaily,
} from "./lib.mjs";

const bar = (i, open, high, low, close) => ({ open_time_ms: i * DAY_MS, open, high, low, close, volume: 1 });
const quiet = { maxHold: 10, cost: 0 };

test("stormer: 1-2-3 buys above the third candle, target 2R (upstream vector)", () => {
  const bars = [
    bar(0, 10, 10.5, 9.5, 10), bar(1, 10, 10.2, 9, 9.4), bar(2, 9.4, 9.6, 8.5, 9.2),
    bar(3, 9.2, 10, 9.1, 9.9), bar(4, 9.9, 10.4, 9.8, 10.3), bar(5, 10.3, 13.2, 10.2, 13),
  ];
  const t = scan(bars, quiet).trades.find((x) => x.pattern === "123" && x.side === "long");
  assert.deepEqual([t.signalIndex, t.entryIndex, t.exitIndex], [3, 4, 5]);
  assert.deepEqual([t.entry, t.stop, t.target], [10, 8.5, 13]);
  assert.equal(t.how, "target");
  assert.ok(Math.abs(t.r - 2) < 1e-9);
});

test("stormer: trap needs a close back above the swing low (upstream vector)", () => {
  const bars = Array.from({ length: 10 }, (_, i) => bar(i, 10, 10.5, i === 4 ? 9 : 9.6, 10));
  bars.push(bar(10, 10, 10.2, 8.8, 9.8), bar(11, 9.8, 10.5, 9.7, 10.4));
  const { trades, signals } = scan(bars, quiet);
  assert.ok(trades.some((t) => t.pattern === "trap" && t.signalIndex === 10 && t.stop === 8.8));
  assert.ok(signals.every((s) => s.pattern !== "trap"));
  bars[10] = { ...bars[10], close: 8.9 };
  assert.ok(!scan(bars, quiet).trades.some((t) => t.pattern === "trap" && t.signalIndex === 10));
});

test("stormer: stop wins when both levels touch; shorts mirror longs", () => {
  const bars = [
    bar(0, 10, 10.5, 9.5, 10), bar(1, 10, 10.2, 9, 9.4), bar(2, 9.4, 9.6, 8.5, 9.2),
    bar(3, 9.2, 10, 9.1, 9.9), bar(4, 9.9, 10.4, 9.8, 10.3), bar(5, 10.3, 13.5, 8, 12),
  ];
  const t = scan(bars, quiet).trades.find((x) => x.pattern === "123");
  assert.equal(t.how, "stop");
  assert.ok(Math.abs(t.r + 1) < 1e-9);
  const flipped = bars.map((b) => ({ ...b, open: 100 - b.open, high: 100 - b.low, low: 100 - b.high, close: 100 - b.close }));
  const s = scan(flipped, quiet).trades.find((x) => x.pattern === "123" && x.side === "short");
  assert.deepEqual([s.entry, s.stop, s.how], [90, 91.5, "stop"]);
});

test("stormer: signal on the last candle waits; ema seeds with SMA; weekly needs 7 days", () => {
  const bars = [bar(0, 10, 10.5, 9.5, 10), bar(1, 10, 10.2, 9, 9.4), bar(2, 9.4, 9.6, 8.5, 9.2), bar(3, 9.2, 10, 9.1, 9.9)];
  const s = scan(bars, quiet).signals.find((x) => x.pattern === "123" && x.side === "long");
  assert.deepEqual([s.trigger, s.stop, s.target], [10, 8.5, 13]);
  const e = ema([0, 1, 2, 3, 4].map((i) => bar(i, 1, 1, 1, i)), 3);
  assert.deepEqual([e[1], e[2], e[3]], [null, 1, 2]);
  const daily = Array.from({ length: 16 }, (_, k) => bar(4 + k, 1, 2 + 4 + k, 0.5, 1.5));
  const w = weeklyFromDaily(daily);
  assert.equal(w.length, 2);
  assert.deepEqual([w[0].open_time_ms, w[0].high, w[1].open_time_ms], [4 * DAY_MS, 12, 11 * DAY_MS]);
});

test("markets: watchlist parsing, sig6, roles, monthly/long view (upstream vectors)", () => {
  const items = parseWatchlist("# comment\nBrasil,ITUB4.SA,Itaú\nEUA,SPY,S&P 500 (SPY)\nBad,IT UB,x\n\nBrasil,^BVSP,Ibovespa, com vírgula\n");
  assert.equal(items.length, 3);
  assert.equal(items[2].name, "Ibovespa, com vírgula");
  assert.ok(Math.abs(sig6(136420.123456) - 136420) < 1e-9);
  assert.ok(Math.abs(sig6(36.1234567) - 36.1235) < 1e-9);
  assert.equal(marketRole("EUA", "1w", "trap", "long", false), "acompanhar");
  assert.equal(marketRole("EUA", "1d", "trap", "long", true), "candidato");
  assert.equal(marketRole("EUA", "1w", "123i", "long", true), null);
  assert.equal(marketRole("Brasil", "1w", "trap", "long", false), null);
  assert.equal(marketRole("Brasil", "1d", "gap", "long", true), null);
  assert.equal(marketRole("EUA", "1w", "123", "short", true), null);
  const weeks = [20094, 20101, 20108, 20115, 20122].map((d, i) => {
    const close = [10, 12, 11, 13, 9][i];
    return { open_time_ms: d * DAY_MS, open: close, high: close + 1, low: close - 1, close, volume: 1 };
  });
  const m = monthlyFromWeekly(weeks);
  assert.equal(m.length, 2);
  assert.deepEqual([m[0].high, m[0].low, m[0].close], [14, 9, 13]);
  const v = longView(weeks);
  assert.equal(v.ath, 14);
  assert.ok(Math.abs(v.from_ath - (9 / 14 - 1) * 100) < 1e-9);
  assert.equal(v.trend_10m, null);
});

test("markets: US daily close/deadline across the weekend (upstream vector)", () => {
  const friday = 1762525800000; // 2025-11-07 14:30 UTC
  const daily = [{ open_time_ms: friday, open: 1, high: 1, low: 1, close: 1, volume: 1 }];
  const weekly = [{ open_time_ms: friday - 4 * DAY_MS - 9 * 3600000 - 1800000, open: 1, high: 1, low: 1, close: 1, volume: 1 }];
  const d = makeChart("1d", daily, { group: "EUA" });
  const w = makeChart("1w", weekly, { group: "EUA" });
  assert.equal(d.closeMs(0), friday + 6 * 3600000 + 1800000);
  assert.equal(d.deadlineMs(0), d.closeMs(0) + 3 * DAY_MS);
  assert.equal(w.closeMs(0), d.closeMs(0));
});

test("stock hand-buy limit: trigger 121 stop 114 -> 124.5 (upstream vector)", () => {
  assert.equal(buyLimit(121, 114), 124.5);
});

test("fear & greed: today/week/month ago (upstream mood vector)", () => {
  const data = Array.from({ length: 41 }, (_, d) => {
    const value = 60 - d;
    return {
      value: String(value),
      value_classification: value <= 24 ? "Extreme Fear" : "Fear",
      timestamp: String(Date.UTC(2026, 9, 1) / 1000 + d * 86400),
    };
  }).reverse();
  const v = parseFearGreed({ data });
  assert.deepEqual([v.value, v.label, v.week_ago, v.month_ago], [20, "Medo extremo", 27, 50]);
});

test("source parsers: yahoo gaps, closed-only, binance closed-only + strictness", () => {
  const yahoo = {
    chart: { result: [{ timestamp: [1000, 2000, 3000], indicators: { quote: [{ open: [1, null, 3], high: [2, 2, 4], low: [0.5, 0.5, 2.5], close: [1.5, 1.5, 3.5], volume: [10, 10, null] }] } }] },
  };
  const bars = parseYahooChart(yahoo);
  assert.equal(bars.length, 2);
  assert.equal(bars[1].volume, 0);
  const now = Date.UTC(2026, 11, 19, 12);
  const today = { open_time_ms: Date.UTC(2026, 11, 19, 14, 30), open: 1, high: 1, low: 1, close: 1, volume: 1 };
  assert.equal(closedOnly([today], "1d", now).length, 0);
  assert.equal(closedOnly([today], "1d", Date.UTC(2026, 11, 19, 23)).length, 1);
  const rows = [
    [0, "10", "12", "9", "11", "5", DAY_MS - 1, "55"],
    [DAY_MS, "11", "12", "10", "11", "5", 2 * DAY_MS - 1, "55"],
  ];
  assert.equal(parseBinanceDaily(rows, DAY_MS + 1000).length, 1); // second still open
  assert.throws(() => parseBinanceDaily([[3600000, "1", "1", "1", "1", "1", DAY_MS, "1"]], 2 * DAY_MS), /00:00 UTC/);
});

test("events calendar parses and sorts", () => {
  const ev = parseEvents("# c\n2027-01-01,13:30,CPI\n2026-11-06,13:30,Payroll\nbad line\n");
  assert.equal(ev.length, 2);
  assert.equal(ev[0].description, "Payroll");
});

test("freshness + history merge + privacy guard", () => {
  const now = Date.UTC(2026, 11, 19, 14);
  const snap = {
    generated_ms: now, errors: [], counts: { attempted: 10 },
    markets: { assets: [{ symbol: "SPY", price: 1, trend: "alta", daily: [[now - DAY_MS, 1, 1, 1, 1]], stormer: [] }] },
    crypto: { assets: [] }, fear_greed: null,
  };
  assert.equal(assessFreshness(snap, now).state, "fresh");
  assert.equal(assessFreshness(snap, now + 30 * 3600000).state, "stale");
  assert.equal(assessFreshness({ ...snap, errors: [{ source: "yahoo" }] }, now).state, "degraded");
  assert.equal(assessFreshness(null, now).state, "empty");
  let h = mergeHistory([], { ...snap, freshness: { state: "fresh" } });
  h = mergeHistory(h, { ...snap, generated_ms: now + 3600000, freshness: { state: "fresh" } });
  assert.equal(h.length, 1); // same UTC date replaced, not duplicated
  assert.throws(() => assertPublic({ books: [] }), /private field/);
  assert.throws(() => assertPublic({ a: [{ ingest_token: "x" }] }), /private field/);
  assertPublic({ markets: { assets: [{ symbol: "SPY", stormer: [] }] } });
});

test("buildMarketAsset emits the upstream markets shape", () => {
  const daily = Array.from({ length: 120 }, (_, i) => bar(i, 100 + i, 101 + i, 99 + i, 100.5 + i));
  const weekly = Array.from({ length: 120 }, (_, i) => ({ ...bar(i * 7, 100 + i, 101 + i, 99 + i, 100.5 + i) }));
  const a = buildMarketAsset({ group: "EUA", symbol: "SPY", name: "S&P 500 (SPY)" }, daily, weekly);
  for (const k of ["symbol", "name", "group", "price", "change_day", "change_week", "trend", "weekly_trend", "daily", "weekly", "monthly", "long", "stormer"])
    assert.ok(k in a, k);
  assert.equal(a.daily.length, 120);
  assert.equal(a.trend, "alta");
});

test("crash + capitulation: calm scores low, panic scores high (upstream vectors)", () => {
  const mk = (closes, vol = 1e6) => closes.map((c, i) => ({ open_time_ms: i * DAY_MS, open: c, high: c, low: c, close: c, volume: vol }));
  const flat = (n, v) => mk(Array.from({ length: n }, () => v));
  const rising = mk(Array.from({ length: 500 }, (_, i) => 100 * 1.001 ** i));
  const calm = crashCapitulation(rising, { vix: flat(500, 12), vix3m: flat(500, 14), tnx: flat(500, 4.5), fvx: flat(500, 3), dollar: flat(500, 100), spy: flat(500, 100) });
  assert.ok(calm.crash_risk.score < 10, JSON.stringify(calm.crash_risk));
  assert.equal(calm.crash_risk.band, "calmo");
  assert.ok(calm.capitulation.score < 15);
  assert.equal(calm.capitulation.ladder_released, 0);
  assert.equal(calm.capitulation.next.drawdown, 15);

  const closes = [...Array.from({ length: 400 }, () => 100),
    ...Array.from({ length: 100 }, (_, i) => 100 * 0.99 ** (i + 1))];
  const vix = mk([...Array.from({ length: 400 }, () => 15), ...Array.from({ length: 100 }, () => 60)]);
  const panic = crashCapitulation(mk(closes), { vix, vix3m: flat(500, 45), tnx: flat(500, 3.5), fvx: flat(500, 4), dollar: flat(500, 110), spy: flat(500, 100) });
  assert.ok(panic.crash_risk.score > 70, JSON.stringify(panic.crash_risk));
  assert.ok(panic.capitulation.drawdown > 35);
  assert.ok(panic.capitulation.score > 60);
  assert.ok(panic.history.length > 0);
  assert.equal(panic.crash_risk.observation_only, true);
});

test("ipo calendar parses upcoming + priced, drops tickerless rows", () => {
  const sample = JSON.stringify({ data: {
    priced: { rows: [{ proposedTickerSymbol: "NARA", companyName: "Narragansett Bancorp, Inc.", proposedExchange: "NASDAQ Capital", proposedSharePrice: "10.00", sharesOffered: "9,098,800", pricedDate: "11/02/2026", dollarValueOfSharesOffered: "$90,988,000" }] },
    upcoming: { upcomingTable: { rows: [
      { proposedTickerSymbol: "ANT", companyName: "ANTHROPIC, PBC", proposedExchange: "NASDAQ Global Select", proposedSharePrice: "70.00-78.00", sharesOffered: "825,000,000", expectedPriceDate: "11/19/2026", dollarValueOfSharesOffered: "$74,002,500,000" },
      { proposedTickerSymbol: "", companyName: "No ticker yet", proposedSharePrice: "5.00", sharesOffered: "1", expectedPriceDate: "11/20/2026", dollarValueOfSharesOffered: "$5" },
    ] } },
  } });
  const cal = parseIpoCalendar(sample);
  assert.equal(cal.upcoming.length, 1);
  assert.deepEqual([cal.upcoming[0].price_low, cal.upcoming[0].price_high, cal.upcoming[0].big], [70, 78, true]);
  assert.equal(cal.priced[0].amount, 90988000);
  assert.throws(() => parseIpoCalendar("{}"), /no data/);
});

test("rss mood: 24h window, lean, dedupe, simplified score", () => {
  const now = Date.UTC(2026, 11, 19, 12);
  const xml = `<rss><channel>
    <item><title><![CDATA[Bitcoin ETF inflows surge to record high]]></title><link>https://example.com/a</link><pubDate>${new Date(now - 3600e3).toUTCString()}</pubDate></item>
    <item><title>Exchange hack drains funds</title><link>https://example.com/b</link><pubDate>${new Date(now - 2 * 3600e3).toUTCString()}</pubDate></item>
    <item><title>Exchange hack drains funds</title><link>https://example.com/b2</link><pubDate>${new Date(now - 2 * 3600e3).toUTCString()}</pubDate></item>
    <item><title>Old rally</title><link>https://example.com/c</link><pubDate>${new Date(now - 48 * 3600e3).toUTCString()}</pubDate></item>
  </channel></rss>`;
  const mood = classifyMood(parseRss(xml, "example.com"), now);
  assert.deepEqual([mood.up, mood.down, mood.items.length], [1, 1, 2]);
  assert.equal(mood.items[0].level, 3);
});

test("practical buy: next open up to trigger+0.5R, skip rules", () => {
  const bars = [
    bar(0, 100, 101, 99, 100),          // signal candle
    bar(1, 100, 103, 99.5, 102),        // trigger day: high > 101, no stop/target
    bar(2, 102, 104, 101, 103),         // practical entry at open 102 (limit 103)
    bar(3, 103, 110, 102, 109),         // target 109 = 101 + 2*(101-97)
  ];
  const args = { signal_ms: 0, trigger: 101, stop: 97, target: 109 };
  const ok = practicalOutcome(bars, args);
  assert.deepEqual([ok.decided, ok.filled, ok.entry, ok.status], [true, true, 102, "alvo"]);
  assert.ok(ok.r > 1.3 && ok.r < 1.45, String(ok.r));
  const chased = practicalOutcome([bars[0], bars[1], bar(2, 104, 105, 103, 104)], args);
  assert.deepEqual([chased.decided, chased.filled], [true, false]);
  assert.match(chased.reason, /acima do limite/);
  const sameDay = practicalOutcome([bars[0], bar(1, 100, 110, 99, 108)], args);
  assert.deepEqual([sameDay.decided, sameDay.filled], [true, false]);
  const waiting = practicalOutcome([bars[0]], args);
  assert.equal(waiting.decided, false);
});

test("own collection: counts only signals first seen waiting, no backfill", () => {
  const now = Date.UTC(2026, 11, 19, 3, 30);
  const cand = (key, status, practical) => ({
    key, symbol: key, name: key, signal_ms: now - DAY_MS, trigger: 101, stop: 97,
    target: 109, limit: 103, status, result_r: null, in_window: false, practical,
  });
  let state = mergeCollection(null, [
    cand("AAA", "sinal", { decided: false, filled: false }),
    cand("BBB", "aberto", { decided: true, filled: true, r: 1.4 }),
  ], now);
  state = mergeCollection(state, [
    cand("AAA", "alvo", { decided: true, filled: true, r: 1.4 }),
    cand("BBB", "alvo", { decided: true, filled: true, r: 1.4 }),
  ], now + DAY_MS);
  const sum = collectionSummary(state);
  assert.equal(sum.started_ms, now);
  assert.deepEqual([sum.signals, sum.counted, sum.closed_practical, sum.wins], [2, 1, 1, 1]);
  assert.equal(sum.target_closed, 100);
  assert.equal(sum.observation_only, true);
});

test("derived alerts + privacy: no private fields, collection allowed", () => {
  const now = Date.UTC(2026, 11, 19, 12);
  const alerts = buildAlerts({
    markets: { assets: [{ symbol: "TMO", stormer: [{ key: "TMO|1d|trap|long|1", tf: "1d", role: "candidato", status: "sinal", trigger: 121, stop: 114, target: 135, signal_ms: now }] }] },
    crypto: { assets: [] }, events: { next: null }, fearGreed: null, crash: null,
    ipos: { upcoming: [] }, mood: null,
  }, now);
  assert.equal(alerts.length, 1);
  assert.match(alerts[0].text, /124\.50/);
  assert.equal(mergeAlerts(alerts, alerts).length, 1);
  assertPublic({ collection: { signals: 1 }, alerts });
  assert.throws(() => assertPublic({ telegram: {} }), /private field/);
  assert.throws(() => assertPublic({ equity: 1 }), /private field/);
  assert.throws(() => assertPublic({ longtail: [] }), /private field/);
  assert.equal(expectedNextMs(Date.UTC(2026, 11, 19, 12)), Date.UTC(2026, 11, 20, 0, 30));
});

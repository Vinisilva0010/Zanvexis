// Pulso de Tendência — pure, dependency-free public calculation rules.
// Adapted from the Zanvexis-side pipeline prototype, itself a port of the
// public rules of Vinisilva0010/trend-pullback (main @ 549f30f, 2026-12-17),
// read-only. The real tool is never executed, edited or contacted here.
// Sources ported, by upstream path:
//   crates/tp-core/src/stormer.rs      scan/ema/weekly/follow/patterns
//   crates/tp-cli/src/markets.rs       parse_watchlist/trend_word/change/
//                                      candles/monthly/long_view/sig6/roles
//   crates/tp-cli/src/stock_trades.rs  role()/buy_limit()
//   crates/tp-cli/src/stormer_live.rs  role()/items_json()/Chart deadlines
//   crates/tp-data/src/yahoo.rs        parse_chart/closed_only/is_valid_symbol
//   crates/tp-data/src/binance/rest.rs parse_klines_json (daily, closed only)
//   crates/tp-data/src/fear_greed.rs   parse/class_pt (+ mood.rs fear_greed_json)
// Nothing here reads secrets, sends alerts, or places orders. Long Tail
// (hackathon) is deliberately absent.

export const DAY_MS = 24 * 3600 * 1000;
export const UPSTREAM = {
  repo: "Vinisilva0010/trend-pullback",
  branch: "main",
  auditedCommit: "549f30fbc21ce7acc80a96ee831ae1f328c1d05d",
  auditedCommitAt: "2026-12-17T00:13:03-03:00",
  configBase:
    "https://raw.githubusercontent.com/Vinisilva0010/trend-pullback/main/config",
};

// ---------------------------------------------------------------- lists
export function isValidYahooSymbol(symbol) {
  return (
    typeof symbol === "string" &&
    symbol.length >= 1 &&
    symbol.length <= 20 &&
    /^[A-Za-z0-9^.=-]+$/.test(symbol)
  );
}

/** `group,symbol,name` lines; `#` comments. Name may contain commas. */
export function parseWatchlist(text) {
  const out = [];
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const i1 = line.indexOf(",");
    const i2 = i1 < 0 ? -1 : line.indexOf(",", i1 + 1);
    if (i2 < 0) continue;
    const group = line.slice(0, i1).trim();
    const symbol = line.slice(i1 + 1, i2).trim();
    const name = line.slice(i2 + 1).trim();
    if (group && isValidYahooSymbol(symbol) && name) out.push({ group, symbol, name });
  }
  return out;
}

/** config/events.csv: `YYYY-MM-DD,HH:MM,description` (UTC). */
export function parseEvents(text) {
  const out = [];
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^(\d{4}-\d{2}-\d{2}),(\d{2}:\d{2}),(.*)$/);
    if (!m) continue;
    const ms = Date.parse(`${m[1]}T${m[2]}:00Z`);
    if (Number.isFinite(ms)) out.push({ date: m[1], timeUtc: m[2], ms, description: m[3].trim() });
  }
  return out.sort((a, b) => a.ms - b.ms);
}

// ---------------------------------------------------------------- indicators
/** EMA of closes, seeded with the SMA of the first n (upstream stormer::ema). */
export function ema(bars, n) {
  const out = new Array(bars.length).fill(null);
  if (n === 0 || bars.length < n) return out;
  const k = 2 / (n + 1);
  let value = bars.slice(0, n).reduce((s, b) => s + b.close, 0) / n;
  out[n - 1] = value;
  for (let i = n; i < bars.length; i++) {
    value += k * (bars[i].close - value);
    out[i] = value;
  }
  return out;
}

export function trendWord(bars) {
  if (!bars.length) return "lateral";
  const i = bars.length - 1;
  const f = ema(bars, 8)[i];
  const s = ema(bars, 80)[i];
  const b = bars[i];
  if (f != null && s != null && b.close > f && f > s) return "alta";
  if (f != null && s != null && b.close < f && f < s) return "baixa";
  return "lateral";
}

export function changePct(bars, back) {
  const last = bars[bars.length - 1];
  const before = bars[bars.length - 1 - back];
  if (!last || !before || !(before.close > 0)) return null;
  return (last.close / before.close - 1) * 100;
}

/** Six significant digits (upstream markets::sig6). */
export function sig6(v) {
  if (v === 0 || !Number.isFinite(v)) return v;
  const digits = 5 - Math.floor(Math.log10(Math.abs(v)));
  const scale = 10 ** digits;
  return Math.round(v * scale) / scale;
}

export function candleTuples(bars, keep) {
  return bars
    .slice(Math.max(0, bars.length - keep))
    .map((b) => [b.open_time_ms, sig6(b.open), sig6(b.high), sig6(b.low), sig6(b.close)]);
}

/** Weekly (Mon 00:00 UTC) from daily; only complete 7-day weeks. */
export function weeklyFromDaily(daily) {
  const weekOf = (ms) => Math.floor((ms - 4 * DAY_MS) / (7 * DAY_MS));
  const out = [];
  for (const b of daily) {
    const w = weekOf(b.open_time_ms);
    const last = out[out.length - 1];
    if (last && last.week === w) {
      last.bar.high = Math.max(last.bar.high, b.high);
      last.bar.low = Math.min(last.bar.low, b.low);
      last.bar.close = b.close;
      last.bar.volume += b.volume || 0;
      last.days++;
    } else {
      out.push({
        week: w,
        days: 1,
        bar: { ...b, open_time_ms: w * 7 * DAY_MS + 4 * DAY_MS },
      });
    }
  }
  return out.filter((x) => x.days === 7).map((x) => x.bar);
}

/** Monthly candles from weekly ones; a week belongs to its Monday's month. */
export function monthlyFromWeekly(weekly) {
  const out = [];
  const monthOf = (ms) => {
    const d = new Date(ms);
    return d.getUTCFullYear() * 12 + d.getUTCMonth();
  };
  for (const w of weekly) {
    const last = out[out.length - 1];
    if (last && monthOf(last.open_time_ms) === monthOf(w.open_time_ms)) {
      last.high = Math.max(last.high, w.high);
      last.low = Math.min(last.low, w.low);
      last.close = w.close;
      last.volume += w.volume || 0;
    } else out.push({ ...w });
  }
  return out;
}

export function longView(weekly) {
  const last = weekly[weekly.length - 1];
  if (!last) return null;
  const ath = Math.max(...weekly.map((b) => b.high));
  const year = weekly.slice(-52);
  const closes = monthlyFromWeekly(weekly).slice(-10).map((m) => m.close);
  const sma10 = closes.length === 10 ? closes.reduce((a, b) => a + b, 0) / 10 : null;
  const pct = (a, b) => (b > 0 ? (a / b - 1) * 100 : null);
  return {
    ath: sig6(ath),
    from_ath: pct(last.close, ath),
    high_52w: sig6(Math.max(...year.map((b) => b.high))),
    low_52w: sig6(Math.min(...year.map((b) => b.low))),
    change_12m: changePct(weekly, 52),
    trend_10m: sma10 == null ? null : last.close > sma10 ? "alta" : "baixa",
    years: Math.floor(weekly.length / 52),
  };
}

// ---------------------------------------------------------------- stormer scan
export const PATTERNS = ["123", "123i", "trap", "ib", "cf", "gap"];
const PATTERN_WORD = {
  "123": "123",
  "123i": "123 (3º dentro do 2º)",
  trap: "trap",
  ib: "inside bar",
  cf: "candle fechado",
  gap: "gap",
};

function mirror(bars) {
  return bars.map((b) => ({
    open_time_ms: b.open_time_ms,
    open: -b.open,
    high: -b.low,
    low: -b.high,
    close: -b.close,
    volume: b.volume,
  }));
}

function meanRange(bars, i, n) {
  if (i < n) return null;
  let s = 0;
  for (let j = i - n; j < i; j++) s += bars[j].high - bars[j].low;
  return s / n;
}

function lastSwingLow(bars, i, wing) {
  const last = i - (wing + 1);
  for (let j = last; j >= wing; j--) {
    const low = bars[j].low;
    let left = true;
    let right = true;
    for (let k = j - wing; k < j; k++) if (!(bars[k].low > low)) left = false;
    for (let k = j + 1; k <= j + wing; k++) if (!(bars[k].low >= low)) right = false;
    if (left && right) return low;
  }
  return null;
}

function signalAt(bars, i, pattern, p) {
  const b = bars[i];
  const trigger = b.high;
  let stop;
  let target = null;
  if (pattern === "123" || pattern === "123i") {
    if (i < 2) return null;
    const a = bars[i - 2];
    const m = bars[i - 1];
    const shape = m.low < a.low && m.low < b.low;
    const inside = b.high <= m.high && b.low >= m.low;
    if (!shape || (pattern === "123i" && !inside)) return null;
    stop = m.low;
  } else if (pattern === "trap") {
    const level = lastSwingLow(bars, i, p.wing);
    if (level == null || !(b.low < level && b.close > level)) return null;
    stop = b.low;
  } else if (pattern === "ib") {
    if (i < 1) return null;
    const prev = bars[i - 1];
    if (!(b.high <= prev.high && b.low >= prev.low)) return null;
    stop = b.low;
  } else if (pattern === "cf") {
    if (i < 1) return null;
    const wide = bars[i - 1];
    const range = wide.high - wide.low;
    const usual = meanRange(bars, i - 1, 20);
    if (usual == null) return null;
    const falls = wide.close < wide.open && range >= 2 * usual;
    const narrow = b.high - b.low <= 0.5 * range;
    if (!(falls && narrow)) return null;
    stop = b.low;
    target = wide.open;
  } else if (pattern === "gap") {
    if (i < 1) return null;
    const prev = bars[i - 1];
    if (!(b.open < prev.low && b.close > prev.low)) return null;
    stop = b.low;
  } else return null;
  const risk = trigger - stop;
  if (!(risk > 0)) return null;
  const tgt = target ?? trigger + p.reward * risk;
  return tgt > trigger ? { stop, target: tgt } : null;
}

/** Stop checked first; target never taken on the entry candle. */
export function follow(bars, k, stop, target, maxHold) {
  const n = bars.length;
  if (bars[k].low <= stop) return { exitIndex: k, exit: stop, how: "stop" };
  const last = k + maxHold;
  for (let j = k + 1; j < Math.min(n, last + 1); j++) {
    const b = bars[j];
    if (b.low <= stop) return { exitIndex: j, exit: Math.min(stop, b.open), how: "stop" };
    if (b.high >= target) return { exitIndex: j, exit: Math.max(target, b.open), how: "target" };
  }
  if (last < n) return { exitIndex: last, exit: bars[last].close, how: "time" };
  return { exitIndex: n - 1, exit: bars[n - 1].close, how: "open" };
}

export function defaultParams(maxHold) {
  return { maxHold, reward: 2.0, cost: 0.002, fast: 8, slow: 80, wing: 3 };
}

/**
 * Every triggered trade of every pattern, both sides (shorts = mirrored
 * longs), plus signals on the last candle. Same pattern+side never overlap.
 * Entry = trigger (or the gap open); R is after the round-trip cost.
 */
export function scan(bars, params) {
  const p = { ...defaultParams(30), ...params };
  const trades = [];
  const signals = [];
  for (const side of ["long", "short"]) {
    const view = side === "long" ? bars : mirror(bars);
    const fast = ema(view, p.fast);
    const slow = ema(view, p.slow);
    const s = side === "long" ? 1 : -1;
    for (const pattern of PATTERNS) {
      let freeFrom = 0;
      for (let i = 0; i < view.length; i++) {
        if (i < freeFrom) continue;
        const sig = signalAt(view, i, pattern, p);
        if (!sig) continue;
        const withTrend =
          fast[i] != null && slow[i] != null && fast[i] > slow[i] && view[i].close > fast[i];
        const trigger = view[i].high;
        const k = i + 1;
        if (k >= view.length) {
          signals.push({
            pattern, side, signalIndex: i,
            trigger: trigger * s, stop: sig.stop * s, target: sig.target * s, withTrend,
          });
          continue;
        }
        if (view[k].high <= trigger) continue;
        const entry = Math.max(trigger, view[k].open);
        const risk = entry - sig.stop;
        if (!(risk > 0) || sig.target <= entry) continue;
        const f = follow(view, k, sig.stop, sig.target, p.maxHold);
        trades.push({
          pattern, side, signalIndex: i, entryIndex: k, exitIndex: f.exitIndex,
          trigger: trigger * s,
          entry: entry * s, stop: sig.stop * s, target: sig.target * s,
          exit: f.exit * s,
          r: (f.exit - entry) / risk - (p.cost * Math.abs(entry)) / risk,
          how: f.how, withTrend,
        });
        freeFrom = f.exitIndex + 1;
      }
    }
  }
  trades.sort((a, b) => a.entryIndex - b.entryIndex || PATTERNS.indexOf(a.pattern) - PATTERNS.indexOf(b.pattern));
  return { trades, signals };
}

// ---------------------------------------------------------------- roles
/** US stocks (stock_trades::role). Weekly trap: dashboard-only since 2026-12-13. */
export function stockRole(tf, pattern, side, withTrend) {
  if (tf === "1d" && pattern === "trap" && side === "long" && withTrend) return "candidato";
  if (tf === "1w" && pattern === "trap" && side === "long") return "acompanhar";
  return null;
}

/** BTC/ETH/SOL (stormer_live::role): observation, not proven. */
export function cryptoRole(tf, pattern, side, withTrend) {
  if ((tf === "1d" || tf === "1w") && pattern === "trap") return "observacao";
  if (tf === "1d" && pattern === "123i" && side === "short" && withTrend) return "observacao";
  if (tf === "1d" && pattern === "123" && side === "long" && withTrend) return "acompanhar";
  return null;
}

/** Mercados tab (markets::market_role). Brazil: nothing beat the base. */
export function marketRole(group, tf, pattern, side, withTrend) {
  if (group === "EUA") return stockRole(tf, pattern, side, withTrend);
  if (group === "Cripto" && tf === "1d" && pattern === "123" && side === "long") return "candidato";
  return null;
}

/** Hand-buy limit for the daily trap: trigger + 0.5R, next open only. */
export function buyLimit(trigger, stop) {
  return trigger + 0.5 * (trigger - stop);
}

// ---------------------------------------------------------------- charts/items
function sessionMs(group) {
  const H = 3600 * 1000;
  if (group === "EUA") return { day: (13 * H) / 2, week: 4 * DAY_MS + 16 * H };
  if (group === "Brasil") return { day: 7 * H, week: 4 * DAY_MS + 17 * H };
  return null;
}

export function makeChart(tf, bars, { group = null } = {}) {
  const stepMs = tf === "1w" ? 7 * DAY_MS : DAY_MS;
  const { trades, signals } = scan(bars, defaultParams(tf === "1w" ? 12 : 30));
  const sess = group ? sessionMs(group) : null;
  const closeAfterMs = sess ? (tf === "1w" ? sess.week : sess.day) : stepMs;
  const weekdaysOnly = Boolean(sess);
  const closeMs = (i) => (bars[i] ? bars[i].open_time_ms + closeAfterMs : 0);
  const deadlineMs = (i) => {
    let ms = closeMs(i) + stepMs;
    if (!weekdaysOnly) return ms;
    const dow = ((Math.floor(ms / DAY_MS) % 7) + 7) % 7; // 2=Sat, 3=Sun (epoch Thu)
    if (dow === 2) ms += 2 * DAY_MS;
    if (dow === 3) ms += DAY_MS;
    return ms;
  };
  return { tf, bars, trades, signals, closeMs, deadlineMs };
}

const STATUS = { open: "aberto", target: "alvo", stop: "stop", time: "prazo" };

/** Upstream items_json: open signals + last 10 followed trades per chart. */
export function itemsFor(asset, charts, roleOf) {
  const items = [];
  for (const c of charts) {
    for (const s of c.signals) {
      const role = roleOf(c.tf, s.pattern, s.side, s.withTrend);
      if (!role) continue;
      items.push({
        key: `${asset}|${c.tf}|${s.pattern}|${s.side}|${c.bars[s.signalIndex]?.open_time_ms ?? 0}`,
        tf: c.tf, pattern: PATTERN_WORD[s.pattern], side: s.side, role, status: "sinal",
        trigger: s.trigger, stop: s.stop, target: s.target,
        signal_ms: c.bars[s.signalIndex]?.open_time_ms ?? 0,
        deadline_ms: c.deadlineMs(s.signalIndex),
        entry_ms: null, exit_ms: null, exit: null, r: null,
        ...(role === "candidato" && c.tf === "1d"
          ? { buy_limit_next_open: buyLimit(s.trigger, s.stop) }
          : {}),
      });
    }
    const followed = c.trades.filter((t) => roleOf(c.tf, t.pattern, t.side, t.withTrend));
    for (const t of followed.slice(-10)) {
      const open = t.how === "open";
      items.push({
        key: `${asset}|${c.tf}|${t.pattern}|${t.side}|${c.bars[t.signalIndex]?.open_time_ms ?? 0}`,
        tf: c.tf, pattern: PATTERN_WORD[t.pattern], side: t.side,
        role: roleOf(c.tf, t.pattern, t.side, t.withTrend) ?? "acompanhar",
        status: STATUS[t.how],
        trigger: t.entry, signal_trigger: t.trigger, stop: t.stop, target: t.target,
        signal_ms: c.bars[t.signalIndex]?.open_time_ms ?? 0,
        deadline_ms: null,
        entry_ms: c.closeMs(t.entryIndex),
        exit_ms: open ? null : c.closeMs(t.exitIndex),
        exit: open ? null : t.exit,
        r: open ? null : t.r,
      });
    }
  }
  return items;
}

/** EMA8/EMA80 aligned to the last `keep` bars, computed on full history. */
export function emaTuples(bars, keep) {
  const fast = ema(bars, 8);
  const slow = ema(bars, 80);
  return bars.slice(Math.max(0, bars.length - keep)).map((_, j) => {
    const i = bars.length - Math.min(keep, bars.length) + j;
    return [fast[i] == null ? null : sig6(fast[i]), slow[i] == null ? null : sig6(slow[i])];
  });
}

/** One Mercados asset, upstream markets_json shape (150d/104w candles + EMA). */
export function buildMarketAsset(item, daily, weekly) {
  const charts = [
    makeChart("1d", daily, { group: item.group }),
    makeChart("1w", weekly, { group: item.group }),
  ];
  const stormer = itemsFor(item.symbol, charts, (tf, p, side, trend) =>
    marketRole(item.group, tf, p, side, trend),
  );
  return {
    symbol: item.symbol, name: item.name, group: item.group,
    price: daily.length ? daily[daily.length - 1].close : null,
    change_day: changePct(daily, 1),
    change_week: changePct(weekly, 1),
    trend: trendWord(daily),
    weekly_trend: trendWord(weekly),
    currency: item.group === "Brasil" ? "BRL" : "USD",
    daily: candleTuples(daily, 150),
    weekly: candleTuples(weekly, 104),
    monthly: candleTuples(monthlyFromWeekly(weekly), 60),
    ema_daily: emaTuples(daily, 150),
    ema_weekly: emaTuples(weekly, 104),
    last_candle_ms: daily.length ? daily[daily.length - 1].open_time_ms : null,
    long: longView(weekly),
    stormer,
    bars: { daily: daily.length, weekly: weekly.length },
  };
}

/** BTC/ETH/SOL from Binance daily bars; weekly = complete Mon-Sun weeks. */
export function buildCryptoAsset(symbol, daily) {
  const weekly = weeklyFromDaily(daily);
  const charts = [makeChart("1d", daily), makeChart("1w", weekly)];
  const last = daily[daily.length - 1];
  return {
    symbol, name: symbol.replace(/USDT$/, ""),
    price: last ? last.close : null,
    change_day: changePct(daily, 1),
    change_week: changePct(weekly, 1),
    trend: trendWord(daily),
    weekly_trend: trendWord(weekly),
    currency: "USD",
    daily: candleTuples(daily, 220),
    weekly: candleTuples(weekly, 104),
    monthly: candleTuples(monthlyFromWeekly(weekly), 60),
    ema_daily: emaTuples(daily, 220),
    ema_weekly: emaTuples(weekly, 104),
    last_candle_ms: last ? last.open_time_ms : null,
    long: longView(weekly),
    stormer: itemsFor(symbol, charts, cryptoRole),
    bars: { daily: daily.length, weekly: weekly.length },
  };
}

// ---------------------------------------------------------------- source parsers
const finite = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);

/** Yahoo chart JSON -> bars, oldest first, missing-price rows skipped. */
export function parseYahooChart(text) {
  const v = typeof text === "string" ? JSON.parse(text) : text;
  const result = v?.chart?.result?.[0];
  if (!result) throw new Error(v?.chart?.error?.description || "missing chart.result");
  const times = result.timestamp;
  const quote = result.indicators?.quote?.[0];
  if (!Array.isArray(times) || !quote) throw new Error("missing timestamp/quote");
  const bars = [];
  for (let i = 0; i < times.length; i++) {
    const bar = {
      open_time_ms: Number.isInteger(times[i]) ? times[i] * 1000 : null,
      open: finite(quote.open?.[i]), high: finite(quote.high?.[i]),
      low: finite(quote.low?.[i]), close: finite(quote.close?.[i]),
      volume: finite(quote.volume?.[i]) ?? 0,
    };
    if (bar.open_time_ms == null || [bar.open, bar.high, bar.low, bar.close].some((x) => x == null)) continue;
    if (bar.low <= bar.high && bar.low > 0) bars.push(bar);
  }
  bars.sort((a, b) => a.open_time_ms - b.open_time_ms);
  return bars.filter((b, i) => i === 0 || b.open_time_ms !== bars[i - 1].open_time_ms);
}

/** Drop the still-forming last candle (upstream yahoo::closed_only). */
export function closedOnly(bars, interval, nowMs) {
  const out = [...bars];
  const last = out[out.length - 1];
  if (!last) return out;
  const open =
    interval === "1d"
      ? nowMs < Math.floor(last.open_time_ms / DAY_MS) * DAY_MS + 22 * 3600 * 1000
      : nowMs < last.open_time_ms + 7 * DAY_MS - 2 * 3600 * 1000;
  if (open) out.pop();
  return out;
}

/** Binance daily klines JSON -> closed bars only, strict like upstream. */
export function parseBinanceDaily(rows, nowMs) {
  if (!Array.isArray(rows)) throw new Error("klines response is not an array");
  const out = [];
  rows.forEach((row, index) => {
    const openTime = row?.[0];
    const closeTime = row?.[6];
    if (!Number.isInteger(openTime) || !Number.isInteger(closeTime))
      throw new Error(`klines row ${index}: missing open or close time`);
    if (closeTime >= nowMs) return;
    const num = (i, name) => {
      const x = Number(row[i]);
      if (!Number.isFinite(x)) throw new Error(`klines row ${index}: invalid ${name}`);
      return x;
    };
    if (openTime % DAY_MS !== 0) throw new Error(`klines row ${index}: not 00:00 UTC`);
    const bar = {
      open_time_ms: openTime, open: num(1, "open"), high: num(2, "high"),
      low: num(3, "low"), close: num(4, "close"), volume: num(5, "volume"),
    };
    if (!(bar.low > 0 && bar.low <= Math.min(bar.open, bar.close) && bar.high >= Math.max(bar.open, bar.close)))
      throw new Error(`klines row ${index}: inconsistent prices`);
    if (out.length && out[out.length - 1].open_time_ms >= openTime)
      throw new Error(`klines row ${index}: times are not increasing`);
    out.push(bar);
  });
  return out;
}

export function classPt(cls) {
  return {
    "extreme fear": "Medo extremo", fear: "Medo", neutral: "Neutro",
    greed: "Ganância", "extreme greed": "Ganância extrema",
  }[String(cls || "").toLowerCase()] ?? "Sem classe";
}

/** alternative.me F&G -> upstream fear_greed_json shape, or null. */
export function parseFearGreed(body) {
  const v = typeof body === "string" ? JSON.parse(body) : body;
  if (!Array.isArray(v?.data)) throw new Error("no data array");
  const readings = v.data
    .map((r) => {
      const value = Number.parseInt(String(r?.value ?? "").trim(), 10);
      const ts = Number.parseInt(String(r?.timestamp ?? "").trim(), 10);
      if (!(value >= 0 && value <= 100) || !Number.isFinite(ts)) return null;
      const d = new Date(ts * 1000);
      const ms = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
      return { ms, value, class: r.value_classification || "" };
    })
    .filter(Boolean)
    .sort((a, b) => a.ms - b.ms)
    .filter((r, i, a) => i === 0 || r.ms !== a[i - 1].ms);
  if (!readings.length) throw new Error("no readings");
  const last = readings[readings.length - 1];
  const ago = (days) => {
    const day = last.ms - days * DAY_MS;
    const hit = [...readings].reverse().find((r) => r.ms <= day);
    return hit ? hit.value : null;
  };
  return { value: last.value, label: classPt(last.class), ms: last.ms, week_ago: ago(7), month_ago: ago(30) };
}

// ---------------------------------------------------------------- freshness/history
/**
 * Honest stale state. `generated_ms` age decides fresh/stale; source errors
 * or old last candles degrade it. Weekends are not "stale data": a Friday
 * stock candle is expected until Monday's close, hence the 5-day candle
 * allowance for stocks and 2 days for 24/7 crypto.
 */
export function assessFreshness(snapshot, nowMs) {
  const reasons = [];
  const generated = snapshot?.generated_ms ?? null;
  if (!generated) return { state: "empty", age_ms: null, reasons: ["no snapshot generated_ms"] };
  const age = nowMs - generated;
  if (age > 26 * 3600 * 1000) reasons.push(`snapshot is ${(age / 3600000).toFixed(1)}h old (>26h)`);
  const errors = snapshot.errors ?? [];
  const attempted = snapshot.counts?.attempted ?? 0;
  if (errors.length) reasons.push(`${errors.length}/${attempted || "?"} source fetches failed`);
  const oldStocks = (snapshot.markets?.assets ?? []).filter((a) => {
    const last = a.daily?.[a.daily.length - 1]?.[0];
    return last != null && nowMs - last > 5 * DAY_MS;
  }).length;
  if (oldStocks) reasons.push(`${oldStocks} market assets have a last daily candle older than 5 days`);
  const oldCrypto = (snapshot.crypto?.assets ?? []).filter((a) => {
    const last = a.daily?.[a.daily.length - 1]?.[0];
    return last != null && nowMs - last > 2 * DAY_MS;
  }).length;
  if (oldCrypto) reasons.push(`${oldCrypto} crypto assets have a last daily candle older than 2 days`);
  const state = age > 26 * 3600 * 1000 ? "stale" : reasons.length ? "degraded" : "fresh";
  return { state, age_ms: age, reasons };
}

function dailySummary(snapshot) {
  const pick = (assets) =>
    Object.fromEntries(
      (assets ?? []).map((a) => [
        a.symbol,
        {
          price: a.price, trend: a.trend,
          last_candle_ms: a.daily?.[a.daily.length - 1]?.[0] ?? null,
          live_signals: (a.stormer ?? []).filter((i) => i.status === "sinal" || i.status === "aberto").length,
        },
      ]),
    );
  return {
    date: new Date(snapshot.generated_ms).toISOString().slice(0, 10),
    generated_ms: snapshot.generated_ms,
    freshness: snapshot.freshness?.state ?? null,
    markets: pick(snapshot.markets?.assets),
    crypto: pick(snapshot.crypto?.assets),
    fear_greed: snapshot.fear_greed ?? null,
  };
}

/** Merge a snapshot into accumulated history; same UTC date is replaced. */
export function mergeHistory(history, snapshot, cap = 400) {
  const summary = dailySummary(snapshot);
  const rows = (Array.isArray(history) ? history : []).filter((r) => r?.date !== summary.date);
  rows.push(summary);
  rows.sort((a, b) => a.generated_ms - b.generated_ms);
  return rows.slice(-cap);
}

// ---------------------------------------------------------------- privacy
const FORBIDDEN_KEYS = new Set([
  "token", "password", "secret", "api_key", "apikey", "chat_id", "account_usd",
  "stock_account_usd", "books", "book", "equity", "equity_after", "journal",
  "fills", "fill_price", "in_book", "sent", "telegram", "push", "longtail",
  "cauda", "account", "journal_entries", "subscriptions",
]);

/** Throws if a to-be-published object carries private dashboard fields. */
export function assertPublic(value, path = "$") {
  if (Array.isArray(value)) return value.forEach((v, i) => assertPublic(v, `${path}[${i}]`));
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (FORBIDDEN_KEYS.has(k.toLowerCase()) || /(token|password|secret|api_?key|chat_id|account_usd|telegram|longtail)/i.test(k))
        throw new Error(`private field ${k} at ${path} must not be published`);
      assertPublic(v, `${path}.${k}`);
    }
  }
}

/**
 * What may be taken from a committed live.json fixture: asset identity,
 * price and Stormer items only. Books, events and SMC frames are dropped.
 */
export function publicFromLive(live) {
  return {
    version: live.version,
    generated_ms: live.generated_ms,
    assets: (live.assets ?? []).map((a) => ({
      symbol: a.symbol, name: a.name, price: a.price ?? null,
      change_24h: a.change_24h ?? null, stormer: a.stormer ?? [],
    })),
  };
}

export const EXCLUDED = [
  "paper books / equity / book trades (login-only dashboard state)",
  "the private alert feed and sent-stage state (phone/Telegram state)",
  "manual fills and real account size",
  "the private live signal-collection CSVs (this page keeps its own, from its first run)",
  "journal entries, push subscriptions, login/session/ingest/cron secrets",
  "SMC 1h/4h frames (not proven, not ported)",
  "quality shortlist (needs EDGAR fundamentals; shown as unavailable, never invented)",
  "Long Tail hackathon module, CoinGecko key, receipts and onchain data",
];

// ---------------------------------------------------------------- crash / capitulation
// Ported from tp-core crash.rs + capitulation.rs: same weights and ramps,
// fixed before the history test. Observation only: the crash score was low
// at the 2000/2007/2020/2022/2026 peaks (it confirms stress, it does not
// predict), and the capitulation ladder had no clean pass in both periods.
export function ramp(x, anchors) {
  if (x <= anchors[0][0]) return anchors[0][1];
  for (let i = 1; i < anchors.length; i++) {
    const [x0, y0] = anchors[i - 1];
    const [x1, y1] = anchors[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return anchors[anchors.length - 1][1];
}

const RAMP = {
  drawdownCrash: [[0, 0], [5, 20], [10, 45], [20, 75], [35, 100]],
  drawdownCap: [[0, 0], [10, 25], [20, 55], [35, 85], [50, 100]],
  belowMa200: [[-5, 0], [0, 30], [10, 70], [20, 100]],
  realizedVol: [[10, 0], [20, 40], [35, 75], [60, 100]],
  vix: [[12, 0], [20, 35], [30, 65], [45, 90], [70, 100]],
  vixRatio: [[0.85, 0], [0.95, 30], [1.0, 55], [1.1, 85], [1.25, 100]],
  curve: [[-1, 100], [-0.5, 80], [0, 50], [1, 15], [1.5, 0]],
  dollar: [[-3, 0], [0, 25], [3, 65], [6, 100]],
  vixPct: [[50, 0], [80, 30], [90, 55], [97, 85], [99.5, 100]],
  rsi: [[20, 100], [30, 70], [40, 35], [50, 0]],
  fall20: [[2, 0], [5, 35], [10, 70], [18, 100]],
  fall60: [[5, 0], [10, 35], [20, 70], [35, 100]],
  downVolume: [[45, 0], [55, 35], [65, 70], [80, 100]],
};

export const LADDER = [
  { drawdown: 15, score: 50, fraction: 0.2 },
  { drawdown: 25, score: 60, fraction: 0.2 },
  { drawdown: 35, score: 70, fraction: 0.2 },
  { drawdown: 45, score: 80, fraction: 0.2 },
  { drawdown: 55, score: 90, fraction: 0.2 },
];

/** Last value of `bars` at or just after each base bar (<=18h, within 7d). */
export function alignSeries(base, bars) {
  const out = new Array(base.length).fill(null);
  let j = 0;
  for (let i = 0; i < base.length; i++) {
    while (j < bars.length && bars[j].open_time_ms <= base[i].open_time_ms + 18 * 3600 * 1000) j++;
    const cand = bars[j - 1];
    if (cand && base[i].open_time_ms - cand.open_time_ms <= 7 * DAY_MS) out[i] = cand;
  }
  return out;
}

function wilderRsi(closes) {
  const out = new Array(closes.length).fill(null);
  let gain = 0;
  let loss = 0;
  for (let i = 1; i < closes.length; i++) {
    const change = closes[i] - closes[i - 1];
    const g = Math.max(change, 0);
    const l = Math.max(-change, 0);
    if (i <= 14) { gain += g / 14; loss += l / 14; }
    else { gain = (gain * 13 + g) / 14; loss = (loss * 13 + l) / 14; }
    if (i >= 14) out[i] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
  }
  return out;
}

function weighted(parts) {
  const weight = parts.reduce((s, p) => s + p.weight, 0);
  if (weight <= 0) return null;
  const value = parts.reduce((s, p) => s + p.points * p.weight, 0) / weight;
  const top = parts.reduce((a, b) => (b.points * b.weight > a.points * a.weight ? b : a)).label;
  return { value, top };
}

export function crashBand(value) {
  return value >= 70 ? "crash" : value >= 50 ? "estresse" : value >= 30 ? "atenção" : "calmo";
}

/**
 * Crash-risk + capitulation from aligned public series.
 * series: { vix, vix3m, tnx, fvx, dollar, spy } bar arrays (any may be []).
 */
export function crashCapitulation(spxBars, series = {}) {
  const closes = spxBars.map((b) => b.close);
  const n = closes.length;
  if (n < 200) return null;
  const aligned = {};
  for (const k of ["vix", "vix3m", "tnx", "fvx", "dollar", "spy"])
    aligned[k] = alignSeries(spxBars, series[k] ?? []);
  const rsi = wilderRsi(closes);
  const crashParts = (i, dd) => {
    const parts = [{ label: "queda desde o topo", points: ramp(dd, RAMP.drawdownCrash), weight: 25 }];
    const ma = closes.slice(i - 199, i + 1).reduce((a, b) => a + b, 0) / 200;
    if (ma > 0) parts.push({ label: "abaixo da média de 200 dias", points: ramp(-(closes[i] / ma - 1) * 100, RAMP.belowMa200), weight: 15 });
    if (i >= 20) {
      const rets = [];
      for (let j = i - 19; j <= i; j++) rets.push(Math.log(closes[j] / closes[j - 1]));
      const mean = rets.reduce((a, b) => a + b, 0) / rets.length;
      const vol = Math.sqrt(rets.reduce((s, r) => s + (r - mean) ** 2, 0) / rets.length) * Math.sqrt(252) * 100;
      parts.push({ label: "volatilidade realizada", points: ramp(vol, RAMP.realizedVol), weight: 15 });
    }
    const vix = aligned.vix[i]?.close;
    if (vix != null) {
      parts.push({ label: "VIX", points: ramp(vix, RAMP.vix), weight: 20 });
      const v3 = aligned.vix3m[i]?.close;
      if (v3 > 0) parts.push({ label: "VIX curto acima do longo", points: ramp(vix / v3, RAMP.vixRatio), weight: 10 });
    }
    const tnx = aligned.tnx[i]?.close;
    const fvx = aligned.fvx[i]?.close;
    if (tnx != null && fvx != null)
      parts.push({ label: "curva de juros invertida", points: ramp(tnx - fvx, RAMP.curve), weight: 10 });
    const dNow = aligned.dollar[i]?.close;
    const dBefore = i >= 60 ? aligned.dollar[i - 60]?.close : null;
    if (dNow != null && dBefore > 0)
      parts.push({ label: "dólar subindo", points: ramp((dNow / dBefore - 1) * 100, RAMP.dollar), weight: 5 });
    return parts;
  };
  const capParts = (i, dd) => {
    const parts = [{ label: "queda desde o topo", points: ramp(dd, RAMP.drawdownCap), weight: 25 }];
    const vix = aligned.vix[i]?.close;
    if (vix != null) {
      const hist = [];
      for (let j = Math.max(0, i - 1260); j < i; j++) if (aligned.vix[j]) hist.push(aligned.vix[j].close);
      if (hist.length > 250) {
        const pct = (hist.filter((v) => v < vix).length / hist.length) * 100;
        parts.push({ label: "VIX no percentil histórico", points: ramp(pct, RAMP.vixPct), weight: 20 });
      }
      const v3 = aligned.vix3m[i]?.close;
      if (v3 > 0) parts.push({ label: "VIX curto acima do longo", points: ramp(vix / v3, RAMP.vixRatio), weight: 10 });
    }
    if (rsi[i] != null) parts.push({ label: "RSI sobrevendido", points: ramp(rsi[i], RAMP.rsi), weight: 15 });
    const ma = closes.slice(i - 199, i + 1).reduce((a, b) => a + b, 0) / 200;
    if (ma > 0) parts.push({ label: "abaixo da média de 200 dias", points: ramp(-(closes[i] / ma - 1) * 100, RAMP.belowMa200), weight: 10 });
    if (i >= 60) {
      const speed = Math.max(
        ramp(-(closes[i] / closes[i - 20] - 1) * 100, RAMP.fall20),
        ramp(-(closes[i] / closes[i - 60] - 1) * 100, RAMP.fall60),
      );
      parts.push({ label: "velocidade da queda", points: speed, weight: 10 });
    }
    if (i >= 10) {
      let total = 0;
      let down = 0;
      let ok = true;
      for (let j = i - 9; j <= i; j++) {
        const v = aligned.spy[j]?.volume;
        if (!(v > 0)) { ok = false; break; }
        total += v;
        if (closes[j] < closes[j - 1]) down += v;
      }
      if (ok && total > 0) parts.push({ label: "volume nos dias de queda", points: ramp((down / total) * 100, RAMP.downVolume), weight: 10 });
    }
    return parts;
  };
  const rows = [];
  for (let i = 199; i < n; i++) {
    let peak = -Infinity;
    for (let j = Math.max(0, i - 755); j <= i; j++) peak = Math.max(peak, closes[j]);
    const dd = peak > 0 ? -(closes[i] / peak - 1) * 100 : 0;
    rows.push({
      ms: spxBars[i].open_time_ms, drawdown: dd,
      crash: weighted(crashParts(i, dd)), cap: weighted(capParts(i, dd)),
      crashParts: i === n - 1 ? crashParts(i, dd) : null,
      capParts: i === n - 1 ? capParts(i, dd) : null,
    });
  }
  const last = rows[rows.length - 1];
  // Ladder episode state over the whole fetched history (resets <5% dd).
  let fired = 0;
  for (const r of rows) {
    if (r.drawdown < 5) fired = 0;
    while (fired < LADDER.length && r.drawdown >= LADDER[fired].drawdown && (r.cap?.value ?? 0) >= LADDER[fired].score) fired++;
  }
  const monthly = [];
  for (const r of rows) {
    const key = new Date(r.ms).toISOString().slice(0, 7);
    const tuple = [r.ms, r.crash ? Math.round(r.crash.value * 10) / 10 : null,
      r.cap ? Math.round(r.cap.value * 10) / 10 : null, Math.round(r.drawdown * 10) / 10];
    if (monthly.length && monthly[monthly.length - 1].key === key) monthly[monthly.length - 1].tuple = tuple;
    else monthly.push({ key, tuple });
  }
  const round = (v) => (v == null ? null : Math.round(v * 10) / 10);
  return {
    as_of_ms: last.ms,
    history_from_ms: rows[0].ms,
    spx: { price: closes[n - 1], change_day: changePct(spxBars, 1), drawdown: round(last.drawdown) },
    crash_risk: {
      score: round(last.crash?.value), band: last.crash ? crashBand(last.crash.value) : null,
      top: last.crash?.top ?? null, components: last.crashParts ?? [], observation_only: true,
    },
    capitulation: {
      score: round(last.cap?.value), drawdown: round(last.drawdown), top: last.cap?.top ?? null,
      vix: aligned.vix[n - 1]?.close ?? null, rsi: round(rsi[n - 1]),
      ladder_released: LADDER.slice(0, fired).reduce((s, r) => s + r.fraction, 0),
      ladder: LADDER.map((r, i) => ({ ...r, fired: i < fired })),
      next: LADDER[fired] ?? null, components: last.capParts ?? [], observation_only: true,
    },
    history: monthly.slice(-500).map((m) => m.tuple),
  };
}

// ---------------------------------------------------------------- IPOs (Nasdaq calendar)
const ipoNumber = (text) => {
  const clean = String(text ?? "").replace(/[^0-9.]/g, "");
  const v = Number.parseFloat(clean);
  return Number.isFinite(v) && v > 0 ? v : null;
};
const ipoDateMs = (text) => {
  const m = String(text ?? "").trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  return m ? Date.UTC(Number(m[3]), Number(m[1]) - 1, Number(m[2])) : null;
};
export const isSpac = (company) => /acquisition|blank check|spac/i.test(String(company ?? ""));

/** Nasdaq IPO calendar response -> { upcoming, priced } (rows that parse). */
export function parseIpoCalendar(body) {
  const v = typeof body === "string" ? JSON.parse(body) : body;
  const data = v?.data;
  if (!data || typeof data !== "object") throw new Error("IPO calendar: no data object");
  const rows = (a, b, c) => (Array.isArray(data?.[a]?.[b]?.[c]) ? data[a][b][c] : Array.isArray(data?.[a]?.[b]) ? data[a][b] : []);
  const symbol = (t) => {
    const s = String(t ?? "").trim();
    return s && s.length <= 12 && /^[A-Za-z0-9.-]+$/.test(s) ? s : null;
  };
  const upcoming = rows("upcoming", "upcomingTable", "rows").flatMap((r) => {
    const sym = symbol(r.proposedTickerSymbol);
    const range = String(r.proposedSharePrice ?? "").split("-").map(ipoNumber);
    const amount = ipoNumber(r.dollarValueOfSharesOffered);
    const date_ms = ipoDateMs(r.expectedPriceDate);
    if (!sym || !range[0] || !amount || !date_ms) return [];
    return [{
      symbol: sym, company: String(r.companyName ?? "").trim(),
      exchange: String(r.proposedExchange ?? "").trim(),
      price_low: range[0], price_high: range[1] ?? range[0],
      shares: ipoNumber(r.sharesOffered), amount, date_ms, big: amount >= 1e9,
    }];
  });
  const priced = rows("priced", "rows").flatMap((r) => {
    const sym = symbol(r.proposedTickerSymbol);
    const price = ipoNumber(r.proposedSharePrice);
    const amount = ipoNumber(r.dollarValueOfSharesOffered);
    const date_ms = ipoDateMs(r.pricedDate);
    if (!sym || !price || !amount || !date_ms) return [];
    return [{
      symbol: sym, company: String(r.companyName ?? "").trim(),
      exchange: String(r.proposedExchange ?? "").trim(),
      price, shares: ipoNumber(r.sharesOffered), amount, date_ms,
    }];
  });
  return { upcoming, priced };
}

// ---------------------------------------------------------------- news mood (RSS)
// Simplified Zanvexis-side thermometer over the same committed feed lists:
// keyword lean over the last 24h. It is NOT the private tool's classifier;
// the page labels it as such. Headlines pass through with source + link.
const UP_WORDS = ["surge", "rally", "record high", "all-time high", "approval", "approved", "inflows", "beat", "beats", "upgrade", "growth", "soars", "jumps", "gains", "bullish", "adoption", "partnership", "rate cut"];
const DOWN_WORDS = ["crash", "plunge", "hack", "hacked", "exploit", "outflows", "lawsuit", "ban", "selloff", "sell-off", "drops", "falls", "bearish", "liquidation", "bankruptcy", "fraud", "downgrade", "rate hike", "recession", "tariff"];
const STRONG_WORDS = ["hack", "exploit", "sec ", "federal reserve", "fed ", "etf", "bankruptcy", "crash", "record high", "all-time high", "rate cut", "rate hike", "tariff", "recession"];

const decodeEntities = (t) => String(t ?? "")
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ")
  .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function parseRss(xml, source) {
  const items = [];
  for (const block of String(xml).match(/<item[\s>][\s\S]*?<\/item>/gi) ?? []) {
    const pick = (tag) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
      return m ? decodeEntities(m[1]) : "";
    };
    const title = pick("title");
    const link = pick("link");
    const ms = Date.parse(pick("pubDate") || pick("dc:date"));
    if (title && /^https?:\/\//.test(link) && Number.isFinite(ms))
      items.push({ title, link, source, ms });
  }
  return items;
}

export function classifyMood(items, nowMs) {
  const seen = new Set();
  const fresh = items
    .filter((i) => nowMs - i.ms <= 24 * 3600 * 1000 && i.ms <= nowMs + 3600 * 1000)
    .filter((i) => {
      const key = i.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((i) => {
      const text = ` ${i.title.toLowerCase()} `;
      const up = UP_WORDS.filter((w) => text.includes(w)).length;
      const down = DOWN_WORDS.filter((w) => text.includes(w)).length;
      const lean = up > down ? "alta" : down > up ? "queda" : "incerto";
      const level = STRONG_WORDS.some((w) => text.includes(w)) ? 3 : lean !== "incerto" ? 2 : 1;
      return { ...i, lean, level };
    });
  const weight = fresh.reduce((s, i) => s + i.level, 0);
  const signed = fresh.reduce((s, i) => s + (i.lean === "alta" ? i.level : i.lean === "queda" ? -i.level : 0), 0);
  return {
    hours: 24,
    up: fresh.filter((i) => i.lean === "alta").length,
    down: fresh.filter((i) => i.lean === "queda").length,
    unclear: fresh.filter((i) => i.lean === "incerto").length,
    score: weight ? Math.round((signed / weight) * 100) : 0,
    items: [...fresh].sort((a, b) => b.level - a.level || b.ms - a.ms).slice(0, 12),
  };
}

// ---------------------------------------------------------------- practical buy + own collection
/**
 * The proven execution, evaluated on candles: trigger day = first candle
 * after the signal that trades above the trigger; the practical buy is the
 * NEXT session's open, only if it is <= trigger+0.5R and > stop, and the
 * trigger day itself touched neither stop nor target.
 */
export function practicalOutcome(bars, { signal_ms, trigger, stop, target }) {
  const limit = buyLimit(trigger, stop);
  const si = bars.findIndex((b) => b.open_time_ms === signal_ms);
  if (si < 0) return { decided: false, filled: false, limit, reason: "sinal fora do histórico" };
  let entryDay = -1;
  for (let j = si + 1; j < bars.length; j++) {
    if (bars[j].high > trigger) { entryDay = j; break; }
    if (j === si + 1) break; // signal only lives for the next candle
  }
  if (entryDay < 0) {
    return bars.length > si + 1
      ? { decided: true, filled: false, limit, reason: "não passou do gatilho no pregão seguinte" }
      : { decided: false, filled: false, limit, reason: "esperando o pregão seguinte" };
  }
  const day = bars[entryDay];
  if (day.low <= stop || day.high >= target)
    return { decided: true, filled: false, limit, reason: "no dia do gatilho já bateu stop ou alvo" };
  const next = bars[entryDay + 1];
  if (!next) return { decided: false, filled: false, limit, reason: "esperando a abertura seguinte" };
  if (next.open <= stop) return { decided: true, filled: false, limit, reason: "abertura seguinte abaixo do stop" };
  if (next.open > limit) return { decided: true, filled: false, limit, reason: "abertura seguinte acima do limite" };
  const entry = next.open;
  const risk = entry - stop;
  const f = follow(bars, entryDay + 1, stop, target, 29);
  const closed = f.how !== "open";
  return {
    decided: true, filled: true, limit, entry, entry_ms: next.open_time_ms,
    status: closed ? STATUS[f.how] : "aberto",
    exit: closed ? f.exit : null,
    exit_ms: closed ? bars[f.exitIndex].open_time_ms : null,
    r: closed ? (f.exit - entry) / risk - (0.002 * entry) / risk : null,
  };
}

/** FOMC/CPI window: ±5 calendar days (payroll is not part of the window). */
export function inEventWindow(signalMs, events) {
  return events.some(
    (e) => /fomc|cpi/i.test(e.description) && Math.abs(e.ms - signalMs) <= 5 * DAY_MS,
  );
}

/**
 * Zanvexis-side collection, from its first run. A signal only counts toward
 * the practical criterion if this collector first saw it while it was still
 * waiting for the trigger ("sinal") — nothing is backfilled.
 */
export function mergeCollection(prev, candidates, nowMs) {
  const started_ms = prev?.started_ms ?? nowMs;
  const records = { ...(prev?.records ?? {}) };
  for (const c of candidates) {
    const old = records[c.key];
    if (!old) {
      records[c.key] = {
        key: c.key, symbol: c.symbol, name: c.name, signal_ms: c.signal_ms,
        trigger: c.trigger, stop: c.stop, target: c.target, limit: c.limit,
        in_window: c.in_window, seen_ms: nowMs, seen_status: c.status,
        counted: c.status === "sinal", status: c.status, result_r: c.result_r ?? null,
        practical: c.practical, last_seen_ms: nowMs,
      };
    } else {
      old.status = c.status;
      old.result_r = c.result_r ?? old.result_r;
      old.practical = c.practical;
      old.last_seen_ms = nowMs;
    }
  }
  return { started_ms, updated_ms: nowMs, records };
}

export function collectionSummary(state) {
  const records = Object.values(state?.records ?? {});
  const counted = records.filter((r) => r.counted);
  const closedPractical = counted.filter((r) => r.practical?.filled && r.practical?.r != null);
  const split = (list) => ({
    signals: list.length,
    closed_practical: list.filter((r) => r.practical?.filled && r.practical?.r != null).length,
    total_r: list.reduce((s, r) => s + (r.practical?.filled ? r.practical?.r ?? 0 : 0), 0),
  });
  return {
    observation_only: true,
    source: "zanvexis",
    started_ms: state?.started_ms ?? null,
    updated_ms: state?.updated_ms ?? null,
    last_seen_ms: records.length ? Math.max(...records.map((r) => r.last_seen_ms)) : null,
    signals: records.length,
    counted: counted.length,
    entered: records.filter((r) => ["aberto", "alvo", "stop", "prazo"].includes(r.status)).length,
    practical_decided: counted.filter((r) => r.practical?.decided).length,
    practical_filled: counted.filter((r) => r.practical?.filled).length,
    closed: records.filter((r) => ["alvo", "stop", "prazo"].includes(r.status)).length,
    closed_practical: closedPractical.length,
    wins: closedPractical.filter((r) => r.practical.r > 0).length,
    losses: closedPractical.filter((r) => r.practical.r <= 0).length,
    total_r: closedPractical.reduce((s, r) => s + r.practical.r, 0),
    context_rows: records.length,
    inside: split(counted.filter((r) => r.in_window)),
    outside: split(counted.filter((r) => !r.in_window)),
    target_closed: 100,
    target_months: 12,
    criterion_deadline_ms: state?.started_ms
      ? new Date(new Date(state.started_ms).setUTCMonth(new Date(state.started_ms).getUTCMonth() + 12)).getTime()
      : null,
    recent: [...records]
      .sort((a, b) => b.seen_ms - a.seen_ms || b.signal_ms - a.signal_ms)
      .slice(0, 30)
      .map((r) => ({
        seen_ms: r.seen_ms, date: new Date(r.signal_ms).toISOString().slice(0, 10),
        symbol: r.symbol, kind: r.practical?.filled ? "pratica" : r.status === "sinal" ? "sinal" : ["aberto"].includes(r.status) ? "entrou" : "saiu",
        status: r.status, counted: r.counted, in_window: r.in_window,
        result_r: r.practical?.filled ? r.practical.r : r.result_r,
      })),
  };
}

// ---------------------------------------------------------------- derived public alerts
/**
 * Avisos are derived here from public signals/events — they are not the
 * private tool's alert feed, and carry no account size or instruction
 * beyond the published rule. Merged across runs by stable id.
 */
export function buildAlerts({ markets, crypto, events, fearGreed, crash, ipos, mood }, nowMs) {
  const out = [];
  const push = (a) => out.push({ lean: null, link: null, ...a });
  for (const a of markets?.assets ?? [])
    for (const i of a.stormer ?? []) {
      if (i.role !== "candidato" || i.tf !== "1d") continue;
      if (i.status === "sinal")
        push({ id: `${i.key}|sinal`, ms: i.signal_ms, asset: a.symbol, market: "acoes", kind: "stormer", level: 3, lean: "alta",
          title: `${a.symbol}: sinal esperando o gatilho`,
          text: `Gatilho ${i.trigger}, stop ${i.stop}, alvo ${i.target}. Regra do teste: não comprar hoje; ordem limitada na abertura do próximo pregão até ${buyLimit(i.trigger, i.stop).toFixed(2)} (gatilho + 0,5R).` });
      else if (i.status === "aberto")
        push({ id: `${i.key}|aberto`, ms: i.entry_ms ?? i.signal_ms, asset: a.symbol, market: "acoes", kind: "stormer", level: 2, lean: "alta",
          title: `${a.symbol}: passou do gatilho`, text: `Entrada do motor em ${i.trigger}, stop ${i.stop}, alvo ${i.target}.` });
    }
  for (const a of crypto?.assets ?? [])
    for (const i of a.stormer ?? [])
      if (i.status === "sinal" || i.status === "aberto")
        push({ id: `${i.key}|${i.status}`, ms: i.signal_ms, asset: a.name, market: "cripto", kind: "stormer", level: 1,
          lean: i.side === "long" ? "alta" : "queda",
          title: `${a.name}: sinal cripto em observação (${i.tf})`,
          text: `Padrão ${i.pattern}, ${i.side}. Cripto não passou no teste: só observação, sem prova.` });
  const next = events?.next;
  if (next && next.ms - nowMs <= 7 * DAY_MS)
    push({ id: `evento|${next.date}|${next.description}`, ms: nowMs, asset: "mercado", market: "acoes", kind: "mercado", level: 2,
      title: `Evento próximo: ${next.description}`, text: `${next.date} ${next.timeUtc} UTC. A coleta marca sinais a ±5 dias de FOMC/CPI; ninguém pula sinal por calendário.` });
  if (fearGreed && (fearGreed.value <= 20 || fearGreed.value >= 80))
    push({ id: `fear-greed|${fearGreed.ms}|${fearGreed.value}`, ms: fearGreed.ms, asset: "cripto", market: "cripto", kind: "mercado", level: 2,
      lean: fearGreed.value <= 20 ? "queda" : "alta",
      title: `Medo e ganância em ${fearGreed.value} (${fearGreed.label})`,
      text: `Semana atrás ${fearGreed.week_ago ?? "—"}, mês atrás ${fearGreed.month_ago ?? "—"}. Termômetro sozinho não decide nada.` });
  if (crash?.crash_risk && crash.crash_risk.score >= 50)
    push({ id: `crash|${crash.as_of_ms}|${crash.crash_risk.band}`, ms: crash.as_of_ms, asset: "mercado", market: "acoes", kind: "capitulacao", level: 2, lean: "queda",
      title: `Termômetro de crash em ${crash.crash_risk.score} (${crash.crash_risk.band})`,
      text: "Observação apenas: ele confirma estresse já visível, não prevê queda e não é alerta de compra." });
  for (const u of ipos?.upcoming ?? [])
    if (u.big && u.date_ms - nowMs <= 14 * DAY_MS && u.date_ms >= nowMs - DAY_MS)
      push({ id: `ipo|${u.symbol}|${u.date_ms}`, ms: nowMs, asset: u.symbol, market: "acoes", kind: "ipo", level: 2,
        title: `IPO grande a caminho: ${u.company} (${u.symbol})`,
        text: `Oferta de US$ ${(u.amount / 1e9).toFixed(1)} bilhões. Pela corretora só dá para comprar depois que abre.` });
  for (const market of ["cripto", "acoes"])
    for (const item of mood?.[market]?.items ?? [])
      if (item.level >= 3)
        push({ id: `noticia|${item.link}`, ms: item.ms, asset: "mercado", market, kind: "noticia", level: 1,
          lean: item.lean, title: item.title, text: `Fonte: ${item.source}.`, link: item.link });
  return out.sort((a, b) => b.ms - a.ms);
}

export function mergeAlerts(prev, fresh, cap = 300) {
  const byId = new Map();
  for (const a of [...(prev ?? []), ...fresh]) if (!byId.has(a.id)) byId.set(a.id, a);
  return [...byId.values()].sort((a, b) => b.ms - a.ms).slice(0, cap);
}

/** Next scheduled collection: 00:30 UTC daily (21:30 Brasília, after closes). */
export function expectedNextMs(nowMs) {
  const d = new Date(nowMs);
  let next = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, 30);
  if (next <= nowMs) next += DAY_MS;
  return next;
}

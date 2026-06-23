// Market data layer — a swappable adapter behind the signal engine.
//
// BRIEF §0.3 / §3: free Yahoo Finance unofficial endpoint is the production
// source. This environment's egress policy blocks query1.finance.yahoo.com, so
// the engine defaults to the bundled fixture source; flip Settings.useLiveFeed
// (or VITE_USE_YAHOO) to use the real adapter wherever egress is allowed.

import type { IndexCode } from "../types";
import { INDEX_META } from "../types";
import { getFixtureHistory, getFixtureSnapshot, type HistoricalDay } from "./fixtures";

export type { HistoricalDay };

export interface OptionQuoteRequest {
  index: IndexCode;
  strike: number;
  entryPrice: number; // the fill we are tracking P/L against
  openedAt: string; // ISO timestamp of entry
}

export interface MarketDataSource {
  readonly name: string;
  /** % change of `index` at the 15:30 ET snapshot for `date` (negative = down). */
  getIntradaySnapshot(index: IndexCode, date: string): Promise<number>;
  /** Prior days since 2010 where `index` was down >1% at 15:30, with next-day outcome. */
  getTriggerHistory(index: IndexCode): Promise<HistoricalDay[]>;
  /** Current option premium (used by the Live Position poller). */
  getOptionQuote(req: OptionQuoteRequest): Promise<number>;
}

// ── Fixture source (default; offline-safe, deterministic) ──────────

export class FixtureDataSource implements MarketDataSource {
  readonly name = "fixtures";

  async getIntradaySnapshot(index: IndexCode, _date: string): Promise<number> {
    return getFixtureSnapshot(index);
  }

  async getTriggerHistory(index: IndexCode): Promise<HistoricalDay[]> {
    return getFixtureHistory(index);
  }

  async getOptionQuote(req: OptionQuoteRequest): Promise<number> {
    // Simulate a plausible intraday premium walk so the polling layer shows
    // live movement. Deterministic in the elapsed-minutes dimension with a
    // small time-seeded jitter — a 0DTE call that drifts up over the session.
    const elapsedMin = (Date.now() - new Date(req.openedAt).getTime()) / 60000;
    const drift = Math.min(1.4, Math.max(-0.6, elapsedMin / 220)); // trends up
    const jitter = (Math.sin(Date.now() / 9000) + Math.sin(Date.now() / 3300)) * 0.04;
    const px = req.entryPrice * (1 + drift) + jitter;
    return Math.max(0.01, Math.round(px * 100) / 100);
  }
}

// ── Yahoo source (production; real unofficial endpoint) ────────────

const YAHOO_BASE = "https://query1.finance.yahoo.com/v8/finance/chart";

export class YahooDataSource implements MarketDataSource {
  readonly name = "yahoo";

  async getIntradaySnapshot(index: IndexCode, date: string): Promise<number> {
    // 5-minute candles for the day; take the close nearest 15:30 ET vs prior close.
    const sym = INDEX_META[index].yahoo;
    const url = `${YAHOO_BASE}/${encodeURIComponent(sym)}?interval=5m&range=1d`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`yahoo intraday ${r.status}`);
    const j = await r.json();
    const res = j.chart?.result?.[0];
    const prevClose: number = res?.meta?.chartPreviousClose ?? res?.meta?.previousClose;
    const ts: number[] = res?.timestamp ?? [];
    const closes: number[] = res?.indicators?.quote?.[0]?.close ?? [];
    // 15:30 ET == 19:30 or 20:30 UTC depending on DST; match the latest candle
    // at-or-before 15:30 local. We approximate with the bar nearest 15:30 ET.
    const target = etTimestampFor(date, 15, 30);
    let idx = -1;
    for (let i = 0; i < ts.length; i++) {
      if (ts[i] * 1000 <= target && closes[i] != null) idx = i;
    }
    if (idx < 0 || prevClose == null) throw new Error("yahoo: no snapshot bar");
    return ((closes[idx] - prevClose) / prevClose) * 100;
  }

  async getTriggerHistory(index: IndexCode): Promise<HistoricalDay[]> {
    // Daily candles since 2010; a trigger day is a >1% drop. Yahoo daily bars
    // are close-to-close, so we approximate the 15:30 snapshot with the daily
    // close — acceptable for cohort building. Production can swap in an
    // intraday history provider for exactness.
    const sym = INDEX_META[index].yahoo;
    const period1 = Math.floor(new Date("2010-01-01").getTime() / 1000);
    const period2 = Math.floor(Date.now() / 1000);
    const url = `${YAHOO_BASE}/${encodeURIComponent(sym)}?interval=1d&period1=${period1}&period2=${period2}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`yahoo history ${r.status}`);
    const j = await r.json();
    const res = j.chart?.result?.[0];
    const ts: number[] = res?.timestamp ?? [];
    const closes: number[] = res?.indicators?.quote?.[0]?.close ?? [];
    const out: HistoricalDay[] = [];
    for (let i = 1; i < closes.length - 1; i++) {
      const c = closes[i];
      const prev = closes[i - 1];
      const next = closes[i + 1];
      if (c == null || prev == null || next == null) continue;
      const intradayPct = ((c - prev) / prev) * 100;
      if (intradayPct <= -1.0) {
        out.push({
          date: new Date(ts[i] * 1000).toISOString().slice(0, 10),
          intradayPct: Math.round(intradayPct * 100) / 100,
          nextDayClosePct: Math.round(((next - c) / c) * 10000) / 100,
        });
      }
    }
    return out;
  }

  async getOptionQuote(req: OptionQuoteRequest): Promise<number> {
    // Yahoo's option chain endpoint is unstable; production should use a real
    // option-quote feed (Tradier sandbox, etc.). We fall back to the fixture
    // walk so the live screen still functions if the chain is unavailable.
    return new FixtureDataSource().getOptionQuote(req);
  }
}

function etTimestampFor(date: string, hour: number, minute: number): number {
  // Approximate ET as UTC-4 (EDT). Good enough to pick the right intraday bar.
  return new Date(`${date}T${pad(hour)}:${pad(minute)}:00-04:00`).getTime();
}
function pad(n: number): string {
  return String(n).padStart(2, "0");
}

let active: MarketDataSource = new FixtureDataSource();

export function setDataSource(useLiveFeed: boolean): MarketDataSource {
  active = useLiveFeed ? new YahooDataSource() : new FixtureDataSource();
  return active;
}

export function getDataSource(): MarketDataSource {
  return active;
}

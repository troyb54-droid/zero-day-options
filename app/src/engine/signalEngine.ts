// Track 1 — the brain. BRIEF §4, final rule (not a placeholder).
//
//   Trigger : 15:30 ET snapshot, index down > 1.0% on the day.
//   Cohort  : every prior day since 2010 with the same condition, same index.
//   Metric  : hit rate = (cohort days whose NEXT-day close was higher) / n.
//   Verdict : >80% green · 60–80% yellow · <60% red.
//   No trigger (drop ≤ 1.0%) → null → cockpit shows the "watching" state.

import type { DailySetup, IndexCode, Settings, Signal } from "../types";
import { getDataSource, type MarketDataSource } from "./dataSource";
import { getTrack2 } from "../track2/track2";
import { deriveRecommendation } from "./recommendation";

export const TRIGGER_THRESHOLD = -1.0; // % at the 15:30 ET snapshot
export const GREEN_CUTOFF = 0.8; // > 80%
export const YELLOW_CUTOFF = 0.6; // 60–80%

const VERDICT_COPY: Record<Signal, string> = {
  green: "TAKE THE TRADE",
  yellow: "DECENT — SIZE DOWN",
  red: "SKIP IT",
};

export function signalFromHitRate(hitRate: number): Signal {
  if (hitRate > GREEN_CUTOFF) return "green";
  if (hitRate >= YELLOW_CUTOFF) return "yellow";
  return "red";
}

export interface SignalEngine {
  // Called at 15:30 ET (and on demand for backfill / live-preview).
  // Returns null if the trigger threshold isn't met for that index.
  computeSetup(date: string, index: IndexCode, settings: Settings): Promise<DailySetup | null>;
}

export class RuleEngine implements SignalEngine {
  constructor(private readonly data: MarketDataSource = getDataSource()) {}

  async computeSetup(
    date: string,
    index: IndexCode,
    settings: Settings,
  ): Promise<DailySetup | null> {
    // 1. today's snapshot at 15:30 ET
    const intradayPct = await this.data.getIntradaySnapshot(index, date);

    // 2. bail out unless down more than 1.0%
    if (intradayPct > TRIGGER_THRESHOLD) return null;

    // 3. build the cohort
    const history = await this.data.getTriggerHistory(index);
    const n = history.length;
    if (n === 0) return null;

    // 4. hit rate against next-day closes
    const winners = history.filter((d) => d.nextDayClosePct > 0);
    const hitRate = winners.length / n;
    const avgMagnitude =
      winners.length > 0
        ? winners.reduce((s, d) => s + d.nextDayClosePct, 0) / winners.length
        : 0;

    // last-5 W/L from the most recent cohort days
    const recent = [...history].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    const w = recent.filter((d) => d.nextDayClosePct > 0).length;
    const last5 = `${w}W / ${recent.length - w}L`;

    // 5. map to signal + recommendation
    const signal = signalFromHitRate(hitRate);
    const recommendation = deriveRecommendation(
      index,
      signal,
      round1(avgMagnitude),
      settings,
    );

    return {
      date,
      index,
      intradayPct: round2(intradayPct),
      signal,
      verdict: VERDICT_COPY[signal],
      cohort: {
        n,
        winRate: Math.round(hitRate * 100) / 100,
        avgMagnitude: round1(avgMagnitude),
        last5,
      },
      track2: getTrack2(index, date),
      recommendation,
    };
  }

  /**
   * Compute every watched index for a date. Non-triggering indices return a
   * null setup but still expose their 15:30 snapshot so the cockpit can render
   * the "watching" rail (distance to threshold).
   */
  async computeAll(
    date: string,
    settings: Settings,
  ): Promise<Array<{ index: IndexCode; setup: DailySetup | null; intradayPct: number }>> {
    return Promise.all(
      settings.indices.map(async (index) => {
        const intradayPct = await this.data.getIntradaySnapshot(index, date);
        const setup = await this.computeSetup(date, index, settings);
        return { index, setup, intradayPct: round2(intradayPct) };
      }),
    );
  }
}

function round1(x: number): number {
  return Math.round(x * 10) / 10;
}
function round2(x: number): number {
  return Math.round(x * 100) / 100;
}

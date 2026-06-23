// Bundled historical fixtures.
//
// The brain (BRIEF §4) needs, per index, every prior day since 2010 where the
// index was down >1.0% at the 15:30 ET snapshot, paired with that day's
// next-day-close outcome. In production this comes from the Yahoo history
// endpoint (see YahooDataSource). This module synthesizes a deterministic,
// realistically-distributed stand-in so the engine produces real cohorts,
// hit-rates and verdicts offline / when the feed is blocked.
//
// Everything here is reproducible from a fixed seed — no Math.random — so the
// cockpit and the unit tests agree on the numbers.

import type { IndexCode } from "../types";

export interface HistoricalDay {
  date: string; // ISO date of the trigger day
  intradayPct: number; // % change at 15:30 ET snapshot (always < -1.0)
  nextDayClosePct: number; // % move of the NEXT day's close vs trigger day's close
}

// Deterministic PRNG (mulberry32).
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Per-index calibration. These shape the cohort so each index lands on a
// representative verdict (matching the wireframe examples: NDX green, SPX
// yellow, RUT red), while staying within the brief's threshold logic.
const PROFILE: Record<
  IndexCode,
  { seed: number; n: number; targetWin: number; winMagMean: number; lossMagMean: number }
> = {
  NDX: { seed: 0x4e4458, n: 57, targetWin: 0.83, winMagMean: 2.3, lossMagMean: -1.4 },
  SPX: { seed: 0x535058, n: 44, targetWin: 0.66, winMagMean: 1.5, lossMagMean: -1.1 },
  RUT: { seed: 0x525554, n: 29, targetWin: 0.42, winMagMean: 0.9, lossMagMean: -1.7 },
  DJI: { seed: 0x444a49, n: 35, targetWin: 0.74, winMagMean: 1.2, lossMagMean: -1.0 },
};

function buildHistory(index: IndexCode): HistoricalDay[] {
  const p = PROFILE[index];
  const rand = mulberry32(p.seed);
  const days: HistoricalDay[] = [];

  // Spread trigger days from 2010 to the recent past.
  const start = new Date("2010-02-01").getTime();
  const end = new Date("2025-03-01").getTime();
  const step = (end - start) / p.n;

  // Force the cohort's realized win count to match the target exactly so the
  // hit-rate is stable and the verdict is deterministic.
  const targetWins = Math.round(p.n * p.targetWin);
  const outcomes: boolean[] = [];
  for (let i = 0; i < p.n; i++) outcomes.push(i < targetWins);
  // Shuffle outcomes deterministically (Fisher–Yates with our PRNG).
  for (let i = outcomes.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [outcomes[i], outcomes[j]] = [outcomes[j], outcomes[i]];
  }

  for (let i = 0; i < p.n; i++) {
    const t = start + step * i + rand() * step * 0.6;
    const date = new Date(t).toISOString().slice(0, 10);
    const intradayPct = -(1.0 + rand() * 2.4); // -1.0 .. -3.4
    const win = outcomes[i];
    const mag = win
      ? Math.max(0.1, p.winMagMean + (rand() - 0.5) * 1.6)
      : Math.min(-0.1, p.lossMagMean + (rand() - 0.5) * 1.4);
    days.push({ date, intradayPct: round2(intradayPct), nextDayClosePct: round2(mag) });
  }
  // Sort chronologically (oldest first).
  days.sort((a, b) => a.date.localeCompare(b.date));
  return days;
}

function round2(x: number): number {
  return Math.round(x * 100) / 100;
}

// Today's snapshot per index in fixture mode. Chosen so the cockpit shows one
// of each state out of the box: NDX/SPX/RUT trigger (down >1%), DJI watches.
const TODAY_SNAPSHOT: Record<IndexCode, number> = {
  NDX: -1.24,
  SPX: -1.08,
  RUT: -1.42,
  DJI: -0.66, // does not trigger → watching
};

const historyCache = new Map<IndexCode, HistoricalDay[]>();

export function getFixtureHistory(index: IndexCode): HistoricalDay[] {
  if (!historyCache.has(index)) historyCache.set(index, buildHistory(index));
  return historyCache.get(index)!;
}

export function getFixtureSnapshot(index: IndexCode): number {
  return TODAY_SNAPSHOT[index];
}

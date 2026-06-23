// Deterministic recommendation derivation — BRIEF §4 "Recommendation derivation
// (deterministic, no ML)". Given a signal, cohort and the user's sizing
// settings, produce strike / contracts / sizing / TP ladder.

import type { IndexCode, Recommendation, Settings, Signal } from "../types";

// Representative spot levels + listed-strike increments per index. In live mode
// the spot comes from the Yahoo snapshot; these keep fixture mode coherent and
// match the wireframe ballpark (NDX ~21,350 strike, ~$2.24 premium → 4 ctrs).
const SPOT: Record<IndexCode, { level: number; increment: number }> = {
  NDX: { level: 21300, increment: 50 },
  SPX: { level: 5180, increment: 5 },
  RUT: { level: 2010, increment: 10 },
  DJI: { level: 39000, increment: 100 },
};

export function deriveRecommendation(
  index: IndexCode,
  signal: Signal,
  avgMagnitude: number,
  settings: Settings,
): Recommendation | null {
  if (signal === "red") return null; // no trade on red (BRIEF §3)

  const { level, increment } = SPOT[index];
  const sizeMultiplier: 0.5 | 1.0 = signal === "yellow" ? 0.5 : 1.0;

  // Strike: OTM by avgMagnitude / 2 %. On yellow push 0.2% closer to ATM.
  let otmPct = avgMagnitude / 2;
  if (signal === "yellow") otmPct = Math.max(0.1, otmPct - 0.2);
  otmPct = Math.round(otmPct * 100) / 100;

  const rawStrike = level * (1 + otmPct / 100);
  const strike = Math.round(rawStrike / increment) * increment;

  // Premium estimate (mid). Closer-to-ATM strikes cost more; clamp to a sane band.
  const limitPrice = clampRound(3.0 - otmPct * 0.95, 0.8, 6, 2);

  // Sizing: risk budget / cost-per-contract, scaled by the size multiplier.
  const riskDollars = settings.accountEquity * (settings.riskPerTradePct / 100);
  const costPerContract = limitPrice * 100;
  const base = riskDollars / costPerContract;
  const contracts = Math.min(
    settings.maxContracts,
    Math.max(1, Math.round(base * sizeMultiplier)),
  );

  const estDebit = Math.round(contracts * costPerContract);

  return {
    strike,
    otmPct,
    contracts,
    sizeMultiplier,
    estDebit,
    limitPrice,
    tp1Pct: settings.tp1Pct,
    tp2Pct: settings.tp2Pct,
  };
}

function clampRound(x: number, lo: number, hi: number, dp: number): number {
  const c = Math.min(hi, Math.max(lo, x));
  const f = Math.pow(10, dp);
  return Math.round(c * f) / f;
}

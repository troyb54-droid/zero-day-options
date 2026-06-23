// P/L math for a single long-option position. One of the two parts the brief
// flags as having to be correct (BRIEF §8) — fully unit-tested.

import type { Fill, Trade } from "../types";

const MULTIPLIER = 100; // options contract multiplier

export function unrealizedPnl(
  entryPrice: number,
  currentPrice: number,
  contracts: number,
): number {
  return (currentPrice - entryPrice) * contracts * MULTIPLIER;
}

export function pnlPct(entryPrice: number, currentPrice: number): number {
  if (entryPrice === 0) return 0;
  return ((currentPrice - entryPrice) / entryPrice) * 100;
}

/** 0..100 progress from entry toward a take-profit target at `targetPrice`. */
export function progressToTarget(
  entryPrice: number,
  currentPrice: number,
  targetPrice: number,
): number {
  const span = targetPrice - entryPrice;
  if (span <= 0) return 100;
  const pct = ((currentPrice - entryPrice) / span) * 100;
  return Math.min(100, Math.max(0, pct));
}

export function avgEntryPrice(legs: Fill[]): number {
  const entries = legs.filter((l) => l.kind === "entry");
  const ctr = entries.reduce((s, l) => s + l.contracts, 0);
  if (ctr === 0) return 0;
  return entries.reduce((s, l) => s + l.price * l.contracts, 0) / ctr;
}

export function openContracts(legs: Fill[]): number {
  const opened = legs
    .filter((l) => l.kind === "entry")
    .reduce((s, l) => s + l.contracts, 0);
  const closed = legs
    .filter((l) => l.kind === "exit")
    .reduce((s, l) => s + l.contracts, 0);
  return opened - closed;
}

/** Realized dollars from all exit fills, against the average entry. */
export function realizedPnl(legs: Fill[]): number {
  const entry = avgEntryPrice(legs);
  return legs
    .filter((l) => l.kind === "exit")
    .reduce((s, l) => s + (l.price - entry) * l.contracts * MULTIPLIER, 0);
}

/** Take-profit absolute price from a +pct target. */
export function tpPrice(entryPrice: number, pct: number): number {
  return Math.round(entryPrice * (1 + pct / 100) * 100) / 100;
}

export interface PositionSnapshot {
  entry: number;
  current: number;
  openContracts: number;
  unrealized: number;
  realized: number;
  totalPnl: number;
  pnlPct: number;
}

export function positionSnapshot(trade: Trade, currentPrice: number): PositionSnapshot {
  const entry = avgEntryPrice(trade.legs);
  const open = openContracts(trade.legs);
  const unreal = unrealizedPnl(entry, currentPrice, open);
  const real = realizedPnl(trade.legs);
  return {
    entry,
    current: currentPrice,
    openContracts: open,
    unrealized: unreal,
    realized: real,
    totalPnl: unreal + real,
    pnlPct: pnlPct(entry, currentPrice),
  };
}

import { describe, it, expect } from "vitest";
import {
  unrealizedPnl,
  pnlPct,
  progressToTarget,
  avgEntryPrice,
  openContracts,
  realizedPnl,
  tpPrice,
  positionSnapshot,
} from "./pnl";
import type { Fill, Trade } from "../types";

describe("basic P/L", () => {
  it("computes unrealized dollars with the 100x multiplier", () => {
    expect(unrealizedPnl(2.28, 2.91, 4)).toBeCloseTo(252, 5);
  });
  it("computes pnl percent", () => {
    expect(pnlPct(2.28, 2.91)).toBeCloseTo(27.63, 1);
  });
  it("guards divide-by-zero", () => {
    expect(pnlPct(0, 5)).toBe(0);
  });
});

describe("progressToTarget", () => {
  it("is 0 at entry and 100 at/over target", () => {
    expect(progressToTarget(2.28, 2.28, 3.42)).toBe(0);
    expect(progressToTarget(2.28, 3.42, 3.42)).toBe(100);
    expect(progressToTarget(2.28, 4.0, 3.42)).toBe(100);
  });
  it("is ~55% partway to TP1 (matches the wireframe live screen)", () => {
    expect(progressToTarget(2.28, 2.91, 3.42)).toBeCloseTo(55.26, 1);
  });
});

describe("multi-leg fills", () => {
  const legs: Fill[] = [
    { kind: "entry", price: 2.28, contracts: 4, timestamp: "2026-06-22T20:04:00Z" },
    { kind: "exit", reason: "TP1", price: 3.44, contracts: 2, timestamp: "2026-06-23T13:51:00Z" },
  ];

  it("averages entry price", () => {
    expect(avgEntryPrice(legs)).toBeCloseTo(2.28, 5);
  });
  it("tracks open contracts after a partial exit", () => {
    expect(openContracts(legs)).toBe(2);
  });
  it("realizes P/L on closed contracts only", () => {
    // (3.44 - 2.28) * 2 * 100 = 232
    expect(realizedPnl(legs)).toBeCloseTo(232, 5);
  });
  it("derives TP prices from percentages", () => {
    expect(tpPrice(2.28, 50)).toBe(3.42);
    expect(tpPrice(2.28, 100)).toBe(4.56);
  });
});

describe("positionSnapshot", () => {
  it("combines realized + unrealized against current price", () => {
    const trade: Trade = {
      id: "t1",
      setupDate: "2026-06-22",
      index: "NDX",
      signal: "green",
      strike: 21350,
      status: "open",
      thesis: "TAKE THE TRADE",
      legs: [
        { kind: "entry", price: 2.28, contracts: 4, timestamp: "2026-06-22T20:04:00Z" },
        { kind: "exit", reason: "TP1", price: 3.44, contracts: 2, timestamp: "2026-06-23T13:51:00Z" },
      ],
    };
    const snap = positionSnapshot(trade, 3.0);
    expect(snap.openContracts).toBe(2);
    expect(snap.realized).toBeCloseTo(232, 5);
    // unrealized on remaining 2: (3.00 - 2.28)*2*100 = 144
    expect(snap.unrealized).toBeCloseTo(144, 5);
    expect(snap.totalPnl).toBeCloseTo(376, 5);
  });
});

// One-time seed so the History ledger, Live Position and Closed screens have
// real records on first run. Mirrors the wireframe's sample trades (history.jsx)
// as genuine Trade + JournalEntry rows in the §3 model.

import { db, getSettings } from "./db";
import type { Fill, IndexCode, JournalEntry, Signal, Trade } from "../types";

interface SeedRow {
  date: string;
  index: IndexCode;
  signal: Signal;
  verdict: string;
  outcome: "win" | "loss" | "skip";
  ret: number; // option return % on the position (0 for skips)
  strike: number;
  note: string;
}

const SEED_ROWS: SeedRow[] = [
  { date: "2026-04-28", index: "NDX", signal: "green", verdict: "TAKE THE TRADE", outcome: "win", ret: 73, strike: 21350, note: "AH opened red but reversed by 09:48 — held discipline." },
  { date: "2026-04-25", index: "RUT", signal: "red", verdict: "SKIP IT", outcome: "skip", ret: 0, strike: 2010, note: "Logged · friday + crushed IV. Index ended +0.8% — skip was correct." },
  { date: "2026-04-24", index: "SPX", signal: "yellow", verdict: "DECENT — SIZE DOWN", outcome: "win", ret: 38, strike: 5180, note: "Half size. Fed minutes calmer than expected." },
  { date: "2026-04-23", index: "NDX", signal: "green", verdict: "TAKE THE TRADE", outcome: "loss", ret: -100, strike: 21350, note: "First red day in 3w · NVDA earnings surprise dragged tech." },
  { date: "2026-04-22", index: "NDX", signal: "green", verdict: "TAKE THE TRADE", outcome: "win", ret: 92, strike: 21300, note: "Textbook · TP1 hit at 11:14." },
  { date: "2026-04-21", index: "SPX", signal: "yellow", verdict: "DECENT — SIZE DOWN", outcome: "skip", ret: 0, strike: 5180, note: "Skipped despite yellow — track 2 had FED conflict (C1 stripe)." },
  { date: "2026-04-18", index: "RUT", signal: "red", verdict: "SKIP IT", outcome: "skip", ret: 0, strike: 2010, note: "Logged. Index +1.1% — would have been a loss." },
  { date: "2026-04-17", index: "NDX", signal: "green", verdict: "TAKE THE TRADE", outcome: "win", ret: 64, strike: 21350, note: "Standard · TP1." },
  { date: "2026-04-16", index: "SPX", signal: "yellow", verdict: "DECENT — SIZE DOWN", outcome: "loss", ret: -100, strike: 5180, note: "Half size cushioned the loss · pattern still learning." },
  { date: "2026-04-15", index: "NDX", signal: "green", verdict: "TAKE THE TRADE", outcome: "win", ret: 51, strike: 21300, note: "TP1 hit · exited cleanly." },
];

function buildLegs(row: SeedRow): { legs: Fill[]; pnl: number } {
  if (row.outcome === "skip") return { legs: [], pnl: 0 };
  const entryPx = 2.28;
  const contracts = row.signal === "yellow" ? 2 : 4;
  const exitPx = Math.max(0.01, Math.round(entryPx * (1 + row.ret / 100) * 100) / 100);
  const legs: Fill[] = [
    { kind: "entry", price: entryPx, contracts, timestamp: `${row.date}T13:32:00Z` },
    {
      kind: "exit",
      reason: row.outcome === "win" ? "TP1" : "STOP",
      price: exitPx,
      contracts,
      timestamp: `${row.date}T15:14:00Z`,
    },
  ];
  const pnl = Math.round((exitPx - entryPx) * contracts * 100);
  return { legs, pnl };
}

export async function seedIfEmpty(): Promise<void> {
  await getSettings(); // ensures settings singleton exists
  const count = await db.trades.count();
  if (count > 0) return;

  const trades: Trade[] = [];
  const journal: JournalEntry[] = [];

  for (const row of SEED_ROWS) {
    const id = `seed-${row.date}-${row.index}`;
    const { legs, pnl } = buildLegs(row);
    trades.push({
      id,
      setupDate: row.date,
      index: row.index,
      signal: row.signal,
      strike: row.strike,
      status: "closed",
      legs,
      thesis: row.verdict,
      openedAt: row.outcome === "skip" ? undefined : `${row.date}T13:32:00Z`,
      closedAt: `${row.date}T15:14:00Z`,
      closedPnl: pnl,
    });
    journal.push({
      tradeId: id,
      followedPlan: "yes",
      feeling: ["calm"],
      note: row.note,
      createdAt: `${row.date}T15:20:00Z`,
    });
  }

  // One OPEN position for the Live Position screen (NDX 21,350c, 4 contracts).
  const today = new Date().toISOString().slice(0, 10);
  const openedAt = new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(); // 2h ago
  trades.unshift({
    id: "open-live",
    setupDate: today,
    index: "NDX",
    signal: "green",
    strike: 21350,
    status: "open",
    legs: [{ kind: "entry", price: 2.28, contracts: 4, timestamp: openedAt }],
    thesis: "TAKE THE TRADE",
    openedAt,
  });

  await db.trades.bulkPut(trades);
  await db.journal.bulkPut(journal);
}

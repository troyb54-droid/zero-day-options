// Mutations against the trade store. Keeps screens declarative.

import { db } from "../db/db";
import type { DailySetup, Fill, JournalEntry, Trade } from "../types";

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Stage → tracking: create an OPEN trade from the setup + the user's fill. */
export async function stageTrade(
  setup: DailySetup,
  filledPrice: number,
  contracts: number,
): Promise<string> {
  // One open position at a time (BRIEF §6) — clear any prior open trade.
  const open = await db.trades.where("status").equals("open").toArray();
  await db.trades.bulkDelete(open.map((t) => t.id));

  const id = uid("trade");
  const now = new Date().toISOString();
  const trade: Trade = {
    id,
    setupDate: setup.date,
    index: setup.index,
    signal: setup.signal,
    strike: setup.recommendation?.strike ?? 0,
    status: "open",
    legs: [{ kind: "entry", price: filledPrice, contracts, timestamp: now }],
    thesis: setup.verdict,
    openedAt: now,
  };
  await db.trades.put(trade);
  return id;
}

/** Log a skipped setup as a closed, never-opened trade (for the ledger). */
export async function logSkip(setup: DailySetup, note: string): Promise<string> {
  const id = uid("skip");
  const now = new Date().toISOString();
  await db.trades.put({
    id,
    setupDate: setup.date,
    index: setup.index,
    signal: setup.signal,
    strike: setup.recommendation?.strike ?? 0,
    status: "closed",
    legs: [],
    thesis: setup.verdict,
    closedAt: now,
    closedPnl: 0,
  });
  await db.journal.put({
    tradeId: id,
    followedPlan: "yes",
    feeling: ["calm"],
    note,
    createdAt: now,
  });
  return id;
}

/** Append an exit fill. Closes the trade when all contracts are out. */
export async function recordExit(trade: Trade, fill: Fill): Promise<void> {
  const legs = [...trade.legs, fill];
  const opened = legs.filter((l) => l.kind === "entry").reduce((s, l) => s + l.contracts, 0);
  const closed = legs.filter((l) => l.kind === "exit").reduce((s, l) => s + l.contracts, 0);
  const fullyClosed = closed >= opened;

  const entry = legs.find((l) => l.kind === "entry")!;
  const realized = legs
    .filter((l) => l.kind === "exit")
    .reduce((s, l) => s + (l.price - entry.price) * l.contracts * 100, 0);

  await db.trades.update(trade.id, {
    legs,
    status: fullyClosed ? "closed" : "open",
    closedAt: fullyClosed ? fill.timestamp : undefined,
    closedPnl: Math.round(realized),
  });
}

export async function saveJournal(entry: JournalEntry): Promise<void> {
  await db.journal.put(entry);
}

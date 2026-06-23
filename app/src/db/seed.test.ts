import "fake-indexeddb/auto";
import { describe, it, expect, beforeEach } from "vitest";
import { db, getSettings } from "./db";
import { seedIfEmpty } from "./seed";
import { recordExit } from "../lib/actions";
import { openContracts } from "../lib/pnl";

describe("persistence + seed (Dexie via fake-indexeddb)", () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
  });

  it("seeds settings, closed trades, and one open position", async () => {
    await seedIfEmpty();
    const settings = await getSettings();
    expect(settings.indices).toContain("NDX");

    const trades = await db.trades.toArray();
    expect(trades.length).toBeGreaterThan(5);

    const open = trades.filter((t) => t.status === "open");
    expect(open).toHaveLength(1);
    expect(openContracts(open[0].legs)).toBe(4);

    const journal = await db.journal.toArray();
    expect(journal.length).toBeGreaterThan(0);
  });

  it("is idempotent — seeding twice does not duplicate", async () => {
    await seedIfEmpty();
    const first = await db.trades.count();
    await seedIfEmpty();
    expect(await db.trades.count()).toBe(first);
  });

  it("recordExit closes a position and books realized P/L", async () => {
    await seedIfEmpty();
    const open = await db.trades.where("status").equals("open").first();
    await recordExit(open!, {
      kind: "exit",
      reason: "TP2",
      price: 4.56,
      contracts: 4,
      timestamp: new Date().toISOString(),
    });
    const updated = await db.trades.get(open!.id);
    expect(updated!.status).toBe("closed");
    // (4.56 - 2.28) * 4 * 100 = 912
    expect(updated!.closedPnl).toBeCloseTo(912, 0);
  });
});

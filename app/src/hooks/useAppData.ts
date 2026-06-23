import { useQuery } from "@tanstack/react-query";
import { useLiveQuery } from "dexie-react-hooks";
import { useEffect } from "react";
import { db, saveSettings } from "../db/db";
import { DEFAULT_SETTINGS } from "../db/defaults";
import { RuleEngine } from "../engine/signalEngine";
import { getDataSource, setDataSource } from "../engine/dataSource";
import { positionSnapshot, tpPrice } from "../lib/pnl";
import { todayISO } from "../lib/format";
import type { DailySetup, IndexCode, Settings, Trade } from "../types";

// ── Settings ───────────────────────────────────────────────────────
export function useSettings(): {
  settings: Settings;
  update: (patch: Partial<Settings>) => Promise<void>;
} {
  // Read-only observer (seedIfEmpty guarantees the singleton exists at boot).
  const settings =
    useLiveQuery(() => db.settings.get("singleton"), [], DEFAULT_SETTINGS) ?? DEFAULT_SETTINGS;

  // Keep the active data source in sync with the live-feed preference.
  useEffect(() => {
    setDataSource(settings.useLiveFeed);
  }, [settings.useLiveFeed]);

  const update = async (patch: Partial<Settings>) => {
    await saveSettings({ ...settings, ...patch });
  };
  return { settings, update };
}

// ── Today's setups (Track 1) ───────────────────────────────────────
export interface IndexSetup {
  index: IndexCode;
  setup: DailySetup | null;
  intradayPct: number;
}

export function useSetups(settings: Settings) {
  const date = todayISO();
  return useQuery({
    queryKey: ["setups", date, settings.indices.join(","), settings.useLiveFeed, settings.riskPerTradePct, settings.accountEquity],
    queryFn: async (): Promise<IndexSetup[]> => {
      const engine = new RuleEngine(getDataSource());
      const results = await engine.computeAll(date, settings);
      // Persist computed setups for offline shell.
      for (const r of results) {
        if (r.setup) await db.setups.put(r.setup);
      }
      return results;
    },
    staleTime: 60_000,
  });
}

/** The headline setup for the cockpit: the first triggering index, else null. */
export function pickHeadline(setups: IndexSetup[] | undefined): IndexSetup | null {
  if (!setups || setups.length === 0) return null;
  const triggered = setups.find((s) => s.setup);
  return triggered ?? setups[0] ?? null;
}

// ── Trades ─────────────────────────────────────────────────────────
export function useTrades() {
  return useLiveQuery(() => db.trades.orderBy("setupDate").reverse().toArray(), [], []) ?? [];
}

export function useOpenTrade(): Trade | undefined {
  return useLiveQuery(() => db.trades.where("status").equals("open").first(), []);
}

export function useTrade(id: string | undefined): Trade | undefined {
  return useLiveQuery(() => (id ? db.trades.get(id) : undefined), [id]);
}

export function useJournal() {
  return useLiveQuery(() => db.journal.toArray(), [], []) ?? [];
}

// ── Live option quote (polling, BRIEF §6) ──────────────────────────
export function useLiveQuote(trade: Trade | undefined) {
  return useQuery({
    queryKey: ["quote", trade?.id],
    enabled: !!trade && trade.status === "open",
    queryFn: async () => {
      const ds = getDataSource();
      const entry = trade!.legs.find((l) => l.kind === "entry")!;
      const price = await ds.getOptionQuote({
        index: trade!.index,
        strike: trade!.strike,
        entryPrice: entry.price,
        openedAt: entry.timestamp,
      });
      return price;
    },
    refetchInterval: 10_000, // poll every 10s
    refetchIntervalInBackground: true,
  });
}

export function liveSnapshot(trade: Trade, currentPrice: number) {
  const entry = trade.legs.find((l) => l.kind === "entry")!;
  const snap = positionSnapshot(trade, currentPrice);
  return {
    ...snap,
    tp1: tpPrice(entry.price, 50),
    tp2: tpPrice(entry.price, 100),
  };
}

// IndexedDB via Dexie (BRIEF §7). Object stores mirror the §3 data model, plus
// a single-row settings store. Migrations from day one — schema will evolve.

import Dexie, { type Table } from "dexie";
import type { DailySetup, JournalEntry, Settings, Trade } from "../types";
import { DEFAULT_SETTINGS } from "./defaults";

export class ZeroDayDB extends Dexie {
  setups!: Table<DailySetup, [string, string]>; // [date, index]
  trades!: Table<Trade, string>; // id
  journal!: Table<JournalEntry, string>; // tradeId
  settings!: Table<Settings, string>; // "singleton"

  constructor() {
    super("zero-day-index");
    this.version(1).stores({
      setups: "[date+index], date, index, signal",
      trades: "id, setupDate, status, index",
      journal: "tradeId",
      settings: "id",
    });
  }
}

export const db = new ZeroDayDB();

export async function getSettings(): Promise<Settings> {
  const s = await db.settings.get("singleton");
  if (s) return s;
  await db.settings.put(DEFAULT_SETTINGS);
  return DEFAULT_SETTINGS;
}

export async function saveSettings(s: Settings): Promise<void> {
  await db.settings.put({ ...s, id: "singleton" });
}

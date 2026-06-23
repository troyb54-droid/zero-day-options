// Track 2 — the info layer (BRIEF §5). Supporting context only; never overrides
// Track 1. For v1 the Fed/CPI calendars and VIX/earnings are hand-maintained
// here (no FRED/news APIs). Shape matches DailySetup.track2 so the cockpit can
// render the sidebar and the C1 caution stripe.

import type { IndexCode, Track2 } from "../types";

// FOMC decision dates (hardcode the ~8/year). 2026 schedule.
const FOMC_DATES = [
  "2026-01-28",
  "2026-03-18",
  "2026-04-29",
  "2026-06-17",
  "2026-07-29",
  "2026-09-16",
  "2026-10-28",
  "2026-12-09",
];

// BLS CPI release schedule (monthly, ~mid-month). 2026.
const CPI_DATES = [
  "2026-01-14",
  "2026-02-11",
  "2026-03-11",
  "2026-04-10",
  "2026-05-13",
  "2026-06-10",
  "2026-07-15",
  "2026-08-12",
  "2026-09-11",
  "2026-10-14",
  "2026-11-13",
  "2026-12-10",
];

// Hand-maintained current readings.
const CURRENT_VIX = 18.4;
const EARNINGS_RISK: Record<IndexCode, "low" | "med" | "high"> = {
  NDX: "high", // mega-cap tech reports drive NDX
  SPX: "med",
  RUT: "low",
  DJI: "med",
};

function daysUntilNext(dates: string[], from: string): number | null {
  const f = new Date(from + "T00:00:00Z").getTime();
  let best: number | null = null;
  for (const d of dates) {
    const diff = Math.round((new Date(d + "T00:00:00Z").getTime() - f) / 86400000);
    if (diff >= 0 && (best === null || diff < best)) best = diff;
  }
  return best;
}

export function getTrack2(index: IndexCode, date: string): Track2 {
  const fedProximityDays = daysUntilNext(FOMC_DATES, date);
  const cpiProximityDays = daysUntilNext(CPI_DATES, date);
  const earningsRisk = EARNINGS_RISK[index];

  const flags: string[] = [];
  if (fedProximityDays != null && fedProximityDays <= 1)
    flags.push(fedProximityDays === 0 ? "FOMC decision today" : "FOMC tomorrow");
  if (cpiProximityDays != null && cpiProximityDays <= 1)
    flags.push(cpiProximityDays === 0 ? "CPI today" : "CPI tomorrow");
  if (CURRENT_VIX > 30) flags.push(`VIX ${CURRENT_VIX} — elevated`);
  if (earningsRisk === "high") flags.push("Mega-cap earnings this week");

  return {
    vix: CURRENT_VIX,
    fedProximityDays,
    cpiProximityDays,
    earningsRisk,
    flags,
  };
}

/** True when Track 2 carries a hot, near-term macro flag → show the C1 stripe. */
export function track2IsHot(t: Track2): boolean {
  return (
    (t.fedProximityDays != null && t.fedProximityDays <= 1) ||
    (t.cpiProximityDays != null && t.cpiProximityDays <= 1) ||
    t.vix > 30
  );
}

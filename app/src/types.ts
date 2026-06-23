// Core data model — BRIEF §3. Everything in the app reduces to these entities.
// Indices extended to all four per locked decision §0.2 (NDX / SPX / RUT / DJI).

export type Signal = "green" | "yellow" | "red";

export type IndexCode = "NDX" | "SPX" | "RUT" | "DJI";

export const INDEX_META: Record<
  IndexCode,
  { label: string; display: string; etf: string; yahoo: string }
> = {
  NDX: { label: "Nasdaq-100", display: "NASDAQ", etf: "QQQ", yahoo: "^NDX" },
  SPX: { label: "S&P 500", display: "S&P 500", etf: "SPY", yahoo: "^GSPC" },
  RUT: { label: "Russell 2000", display: "RUSSELL", etf: "IWM", yahoo: "^RUT" },
  DJI: { label: "Dow 30", display: "DOW 30", etf: "DIA", yahoo: "^DJI" },
};

export interface Cohort {
  n: number; // # of historical priors matched
  winRate: number; // 0..1 — next-day close higher
  avgMagnitude: number; // avg % move on winning days
  last5: string; // e.g. "4W / 1L"
}

export interface Track2 {
  vix: number;
  fedProximityDays: number | null; // null if no upcoming Fed
  cpiProximityDays: number | null;
  earningsRisk: "low" | "med" | "high";
  flags: string[]; // e.g. ["FED chair speaks 22m", "CPI tomorrow"]
}

export interface Recommendation {
  strike: number; // OTM offset baked in
  otmPct: number;
  contracts: number;
  sizeMultiplier: 0.5 | 1.0; // half-size on yellow
  estDebit: number;
  limitPrice: number; // mid premium estimate
  tp1Pct: number; // +50% default
  tp2Pct: number; // +100% default
}

export interface DailySetup {
  date: string; // ISO date, ET timezone
  index: IndexCode;
  intradayPct: number; // % change at the 15:30 ET snapshot (negative = down)
  signal: Signal;
  verdict: string; // user-facing copy, derived from signal
  cohort: Cohort;
  track2: Track2;
  recommendation: Recommendation | null; // null on red
}

export interface Fill {
  kind: "entry" | "exit";
  reason?: "TP1" | "TP2" | "STOP" | "THESIS_BREAK" | "DISCRETIONARY";
  price: number; // user-typed, post-broker fill
  contracts: number;
  timestamp: string; // ISO
}

export type TradeStatus = "staged" | "open" | "closed";

export interface Trade {
  id: string;
  setupDate: string; // FK to DailySetup
  index: IndexCode;
  signal: Signal;
  strike: number;
  status: TradeStatus;
  legs: Fill[]; // entry fill + exit fills (TP1, TP2, ...)
  thesis: string; // verdict at entry
  openedAt?: string;
  closedAt?: string;
  closedPnl?: number; // dollars, realized
}

export type FollowedPlan = "yes" | "early" | "held_past";
export type Feeling = "calm" | "tense" | "greedy" | "surprised";

export interface JournalEntry {
  tradeId: string;
  followedPlan: FollowedPlan;
  feeling: Feeling[];
  note: string; // 1 line, optional
  createdAt: string;
}

// ── Settings (BRIEF §10) ──────────────────────────────────────────

export interface OverrideRule {
  id: string;
  enabled: boolean;
  // Plain-language CRUD shape: "if {index} drops >{pct}% by {time}, then {action}"
  condition: string;
  action: string;
}

export interface AlertChannels {
  inApp: boolean; // always on, locked
  push: boolean; // browser/native via PWA + Web Push
  sms: boolean; // Twilio, paid
  smsPhone?: string;
}

export type AlertEvent =
  | "green_verdict"
  | "watch_cross"
  | "tp_hit"
  | "thesis_break"
  | "close_warning"
  | "every_verdict";

export interface Settings {
  id: "singleton";
  indices: IndexCode[]; // which indices to call setups on
  riskPerTradePct: number; // % of equity to risk (default 1.0)
  accountEquity: number; // for sizing math
  maxContracts: number; // hard ceiling
  tp1Pct: number;
  tp2Pct: number;
  overrides: OverrideRule[];
  alerts: AlertChannels;
  alertEvents: AlertEvent[];
  quietHours: { enabled: boolean; from: string; to: string };
  useLiveFeed: boolean; // Yahoo vs bundled fixtures
}

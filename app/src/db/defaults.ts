import type { Settings } from "../types";

// Default config (BRIEF §10). useLiveFeed is false by default because this
// environment blocks the Yahoo host; flip it in Settings where egress allows.
export const DEFAULT_SETTINGS: Settings = {
  id: "singleton",
  indices: ["NDX", "SPX", "RUT", "DJI"],
  riskPerTradePct: 1.0,
  accountEquity: 92000,
  maxContracts: 10,
  tp1Pct: 50,
  tp2Pct: 100,
  overrides: [
    {
      id: "ov-spx-drift",
      enabled: true,
      condition: "if NDX drops > 1.5% by 15:30",
      action: "prefer SPX (less overnight drift)",
    },
    {
      id: "ov-vix-halfsize",
      enabled: true,
      condition: "if VIX > 30",
      action: "half-size all greens",
    },
    {
      id: "ov-macro-c1",
      enabled: true,
      condition: "if macro event < 30 min away",
      action: "show C1 caution stripe · no auto-stage",
    },
    {
      id: "ov-two-losses",
      enabled: false,
      condition: "if 2 losses same day",
      action: "go quiet · no more verdicts today",
    },
  ],
  alerts: {
    inApp: true,
    push: true,
    sms: false,
    smsPhone: "",
  },
  alertEvents: ["green_verdict", "watch_cross", "tp_hit", "thesis_break", "close_warning"],
  quietHours: { enabled: true, from: "22:00", to: "07:00" },
  useLiveFeed: false,
};

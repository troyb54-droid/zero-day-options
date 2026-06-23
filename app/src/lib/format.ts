import type { IndexCode, Signal } from "../types";
import { INDEX_META } from "../types";

export function signalVar(signal: Signal): string {
  return `var(--${signal})`;
}
export function signalBgVar(signal: Signal): string {
  return `var(--${signal}-bg)`;
}

export function indexDisplay(index: IndexCode): string {
  return INDEX_META[index].display;
}

export function pct(n: number, dp = 2): string {
  const s = n.toFixed(dp);
  return `${n > 0 ? "+" : ""}${s}%`;
}

export function money(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.abs(Math.round(n)).toLocaleString()}`;
}

export function money2(n: number): string {
  return `$${n.toFixed(2)}`;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function etNow(): string {
  // Display-only ET clock.
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hour12: false,
  })
    .format(new Date())
    .toLowerCase();
}

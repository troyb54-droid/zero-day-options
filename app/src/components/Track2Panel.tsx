// Track 2 context sidebar (info layer, BRIEF §5). Supporting role, never
// overrides Track 1. Mirrors the wireframe's V2Track2.

import type { Track2 } from "../types";
import { MonoLabel } from "./ui";

type Tone = "dot-green" | "dot-yellow" | "dot-red";

export function Track2Panel({ track2 }: { track2: Track2 }) {
  const fed = track2.fedProximityDays;
  const cpi = track2.cpiProximityDays;
  const rows: { l: string; v: string; t: Tone }[] = [
    {
      l: "FED",
      v: fed == null ? "none" : fed === 0 ? "today" : fed === 1 ? "tomorrow" : `${fed}d`,
      t: fed != null && fed <= 1 ? "dot-red" : "dot-green",
    },
    {
      l: "CPI / NFP",
      v: cpi == null ? "none" : cpi === 0 ? "today" : cpi === 1 ? "tomorrow" : `${cpi}d`,
      t: cpi != null && cpi <= 1 ? "dot-yellow" : "dot-green",
    },
    {
      l: "VIX",
      v: track2.vix.toFixed(1),
      t: track2.vix > 30 ? "dot-red" : track2.vix > 20 ? "dot-yellow" : "dot-green",
    },
    {
      l: "earnings",
      v: track2.earningsRisk,
      t:
        track2.earningsRisk === "high"
          ? "dot-yellow"
          : track2.earningsRisk === "med"
            ? "dot-yellow"
            : "dot-green",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <MonoLabel style={{ letterSpacing: "0.1em" }}>track 2 · context</MonoLabel>
      {rows.map((r, i) => (
        <div
          key={i}
          className="stroke"
          style={{
            padding: "8px 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "var(--paper)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className={`dot ${r.t}`} />
            <span className="mono" style={{ fontSize: 11, textTransform: "uppercase" }}>
              {r.l}
            </span>
          </div>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>
            {r.v}
          </span>
        </div>
      ))}
    </div>
  );
}

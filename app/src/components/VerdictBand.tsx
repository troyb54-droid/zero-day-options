// The verdict band — the design DNA (W1 tinted panel + optional C1 caution
// stripe). Carried across cockpit → stage → live → closed. Chosen direction
// from the chat: W1 (V2 tinted) + C1 (warn stripe attached below).

import type { ReactNode } from "react";
import type { Signal } from "../types";
import { MonoLabel } from "./ui";

export interface Caution {
  message: string;
  action?: string;
}

export function VerdictBand({
  signal,
  verdict,
  subhead,
  size = "lg",
  caution,
  label = "verdict",
}: {
  signal: Signal;
  verdict: string;
  subhead?: ReactNode;
  size?: "lg" | "md" | "sm";
  caution?: Caution | null;
  label?: string;
}) {
  const titleSize = size === "lg" ? 72 : size === "md" ? 38 : 30;
  const pad = size === "lg" ? 28 : 20;
  return (
    <div>
      <div
        style={{
          background: `var(--${signal}-bg)`,
          border: `2.5px solid var(--${signal})`,
          padding: pad,
          marginBottom: caution ? 0 : undefined,
        }}
      >
        <MonoLabel color={`var(--${signal})`} style={{ letterSpacing: "0.15em" }}>
          {label}
        </MonoLabel>
        <div
          style={{
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 0.95,
            marginTop: 6,
            letterSpacing: size === "lg" ? -1.5 : -0.6,
            color: `var(--${signal})`,
          }}
        >
          {verdict}
        </div>
        {subhead && (
          <div
            style={{
              fontSize: size === "lg" ? 15 : 13,
              color: "var(--ink)",
              marginTop: 12,
              maxWidth: 520,
              lineHeight: 1.4,
              opacity: 0.85,
            }}
          >
            {subhead}
          </div>
        )}
      </div>

      {caution && <CautionStripe caution={caution} />}
    </div>
  );
}

export function CautionStripe({ caution }: { caution: Caution }) {
  return (
    <div
      style={{
        background: "var(--yellow-bg)",
        border: "2.5px solid var(--yellow)",
        borderTop: "none",
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        className="mono"
        style={{
          width: 26,
          height: 26,
          border: "2px solid var(--yellow)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 15,
          color: "var(--yellow)",
          flexShrink: 0,
        }}
      >
        !
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <MonoLabel color="var(--yellow)" style={{ letterSpacing: "0.15em" }}>
          track 2 · caution
        </MonoLabel>
        <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2, lineHeight: 1.3 }}>
          {caution.message}
        </div>
      </div>
      {caution.action && (
        <div
          className="stroke"
          style={{ padding: "5px 10px", fontSize: 11, background: "var(--paper)", whiteSpace: "nowrap" }}
        >
          {caution.action}
        </div>
      )}
    </div>
  );
}

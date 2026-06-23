// Shared wireframe primitives. These reproduce the design vocabulary
// (mono labels, stats, pills, sketch-box, ink buttons) so every screen carries
// the same DNA. Styling leans on the ported utility classes in index.css.

import type { CSSProperties, ReactNode } from "react";

export function MonoLabel({
  children,
  style,
  color = "var(--ink-soft)",
}: {
  children: ReactNode;
  style?: CSSProperties;
  color?: string;
}) {
  return (
    <div
      className="mono"
      style={{
        fontSize: 10,
        color,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        fontWeight: 700,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Stat({ k, v, color }: { k: string; v: ReactNode; color?: string }) {
  return (
    <div>
      <MonoLabel style={{ letterSpacing: "0.1em" }}>{k}</MonoLabel>
      <div style={{ fontSize: 26, fontWeight: 700, marginTop: 2, lineHeight: 1, color }}>{v}</div>
    </div>
  );
}

export function MiniStat({
  k,
  v,
  color,
  align = "center",
}: {
  k: string;
  v: ReactNode;
  color?: string;
  align?: "center" | "left";
}) {
  return (
    <div style={{ textAlign: align }}>
      <MonoLabel style={{ fontSize: 10, letterSpacing: "0.1em" }}>{k}</MonoLabel>
      <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2, lineHeight: 1, color }}>{v}</div>
    </div>
  );
}

export function SketchBox({
  children,
  style,
  className,
}: {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <div className={`sketch-box ${className ?? ""}`} style={style}>
      {children}
    </div>
  );
}

export function InkButton({
  children,
  onClick,
  disabled,
  style,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  style?: CSSProperties;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="stroke-thick"
      style={{
        padding: "11px 22px",
        fontWeight: 700,
        fontSize: 15,
        background: "var(--ink)",
        color: "var(--paper)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  onClick,
  style,
}: {
  children: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="stroke"
      style={{
        padding: "11px 18px",
        fontSize: 14,
        background: "var(--paper)",
        cursor: "pointer",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function Toggle({ on, onClick }: { on: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      style={{
        width: 42,
        height: 22,
        borderRadius: 999,
        border: "1.5px solid var(--rule)",
        background: on ? "var(--ink)" : "var(--paper-2)",
        position: "relative",
        flexShrink: 0,
        cursor: "pointer",
        padding: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 2,
          left: on ? 22 : 2,
          width: 16,
          height: 16,
          borderRadius: "50%",
          background: "var(--paper)",
          border: "1.5px solid var(--rule)",
          transition: "left .15s",
        }}
      />
    </button>
  );
}

export function Pill({
  children,
  on,
  onClick,
  style,
}: {
  children: ReactNode;
  on?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={on ? "pill mono" : "stroke-dash mono"}
      style={{
        fontSize: 11,
        padding: "5px 10px",
        background: on ? "var(--ink)" : "transparent",
        color: on ? "var(--paper)" : "var(--ink-soft)",
        fontWeight: on ? 700 : 400,
        borderRadius: 0,
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

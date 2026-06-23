import { NavLink, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useTheme } from "../lib/theme";
import { etNow } from "../lib/format";

const NAV: { to: string; label: string }[] = [
  { to: "/", label: "cockpit" },
  { to: "/history", label: "history" },
  { to: "/settings", label: "settings" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { dark, toggle } = useTheme();
  const loc = useLocation();
  return (
    <div style={{ minHeight: "100vh", background: "var(--paper)", color: "var(--ink)" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "12px 20px",
          borderBottom: "1.5px solid var(--rule)",
          position: "sticky",
          top: 0,
          background: "var(--paper)",
          zIndex: 20,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
        <nav style={{ display: "flex", gap: 4 }}>
          {NAV.map((n) => {
            const active = n.to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(n.to);
            return (
              <NavLink
                key={n.to}
                to={n.to}
                className="mono"
                style={{
                  fontSize: 12,
                  padding: "6px 12px",
                  textDecoration: "none",
                  border: "1.5px solid var(--rule)",
                  background: active ? "var(--ink)" : "var(--paper)",
                  color: active ? "var(--paper)" : "var(--ink)",
                  textTransform: "lowercase",
                  letterSpacing: "0.05em",
                }}
              >
                {n.label}
              </NavLink>
            );
          })}
        </nav>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <span className="pill mono" style={{ fontSize: 11 }}>
            {etNow()} ET
          </span>
          <button
            type="button"
            onClick={toggle}
            className="stroke mono"
            style={{
              fontSize: 11,
              padding: "5px 11px",
              background: "var(--paper)",
              cursor: "pointer",
            }}
            aria-label="toggle dark mode"
          >
            {dark ? "☾ dark" : "☀ light"}
          </button>
        </div>
      </header>
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "20px 16px 64px" }}>{children}</main>
    </div>
  );
}

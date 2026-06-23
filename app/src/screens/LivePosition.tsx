import { useNavigate } from "react-router-dom";
import { useOpenTrade, useLiveQuote, liveSnapshot } from "../hooks/useAppData";
import { MonoLabel, MiniStat } from "../components/ui";
import { progressToTarget } from "../lib/pnl";
import { indexDisplay, money, money2 } from "../lib/format";
import type { Trade } from "../types";

export default function LivePosition() {
  const trade = useOpenTrade();
  const navigate = useNavigate();
  const { data: price, dataUpdatedAt, isError } = useLiveQuote(trade);

  if (!trade) {
    return (
      <div className="mono" style={{ padding: 40, color: "var(--ink-soft)" }}>
        no open position. <button onClick={() => navigate("/")} style={linkBtn}>← cockpit</button>
      </div>
    );
  }
  if (price == null) {
    return <div className="mono" style={{ padding: 40, color: "var(--ink-soft)" }}>fetching live quote…</div>;
  }

  const snap = liveSnapshot(trade, price);
  const up = snap.totalPnl >= 0;
  const tone = up ? "green" : "red";
  const progressTp1 = progressToTarget(snap.entry, price, snap.tp1);
  const ageSec = Math.round((Date.now() - dataUpdatedAt) / 1000);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        <button onClick={() => navigate("/")} className="mono" style={{ ...linkBtn, fontSize: 11 }}>← cockpit</button>
        <div style={{ fontSize: 20, fontWeight: 700 }}>
          live · {indexDisplay(trade.index)} {trade.strike.toLocaleString()}c · 0DTE
        </div>
        <span
          className="pill mono"
          style={{ fontSize: 10, padding: "2px 8px", background: "var(--green-bg)", color: "var(--green)", border: "1.5px solid var(--green)", fontWeight: 700, letterSpacing: "0.1em" }}
        >
          OPEN
        </span>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>
          {isError ? "feed stale · last-known price" : `last tick ${ageSec}s ago · polling 10s`}
        </span>
      </div>

      {/* hero P/L band */}
      <div
        style={{
          background: `var(--${tone}-bg)`,
          border: `2.5px solid var(--${tone})`,
          padding: "20px 24px",
          marginBottom: 14,
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          alignItems: "center",
          gap: 18,
        }}
        className="hero-grid"
      >
        <div>
          <MonoLabel color={`var(--${tone})`} style={{ letterSpacing: "0.15em" }}>
            unrealized · {snap.openContracts} × {indexDisplay(trade.index)} {trade.strike.toLocaleString()}c
          </MonoLabel>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 4 }}>
            <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1, color: `var(--${tone})`, letterSpacing: -2 }}>
              {up ? "+" : ""}{money(snap.unrealized)}
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: `var(--${tone})` }}>
              {up ? "+" : ""}{snap.pnlPct.toFixed(1)}%
            </div>
          </div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>
            entry {money2(snap.entry)} · now <b style={{ color: "var(--ink)" }}>{money2(price)}</b>
            {snap.realized !== 0 && <> · realized {money(snap.realized)}</>}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          <MiniStat k="entry" v={money2(snap.entry)} />
          <MiniStat k="now" v={money2(price)} />
          <MiniStat k="open" v={snap.openContracts} />
          <MiniStat k="TP1" v={money2(snap.tp1)} />
          <MiniStat k="TP2" v={money2(snap.tp2)} />
          <MiniStat k="P/L" v={`${up ? "+" : ""}${money(snap.totalPnl)}`} color={`var(--${tone})`} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 14 }} className="live-grid">
        {/* exit ladder */}
        <div className="sketch-box" style={{ padding: 18 }}>
          <MonoLabel style={{ letterSpacing: "0.1em" }}>exit ladder · self-managed</MonoLabel>
          <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>
            you're <b style={{ color: "var(--ink)" }}>{progressTp1.toFixed(0)}%</b> of the way to TP1 — {money2(Math.max(0, snap.tp1 - price))} away
          </div>

          <ExitLadder entry={snap.entry} current={price} tp1={snap.tp1} tp2={snap.tp2} />

          <div className="rule-dash" style={{ margin: "10px 0" }} />
          <MonoLabel style={{ letterSpacing: "0.1em" }}>or exit now</MonoLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
            <button
              className="stroke-thick"
              style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, fontWeight: 700, background: "var(--paper)", cursor: "pointer" }}
              onClick={() => navigate("/closed?mode=half")}
            >
              sell half · log fill
            </button>
            <button
              className="stroke-thick"
              style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, fontWeight: 700, background: "var(--ink)", color: "var(--paper)", cursor: "pointer" }}
              onClick={() => navigate("/closed?mode=all")}
            >
              close all · log fill
            </button>
          </div>
        </div>

        {/* chart + alert log */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="sketch-box" style={{ padding: 14 }}>
            <MonoLabel style={{ letterSpacing: "0.1em" }}>premium · since fill</MonoLabel>
            <PremiumChart entry={snap.entry} current={price} tp1={snap.tp1} tp2={snap.tp2} />
          </div>
          <div className="sketch-box" style={{ padding: 14 }}>
            <MonoLabel style={{ letterSpacing: "0.1em" }}>alert log</MonoLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8, fontSize: 12 }}>
              <AlertRow t="fill" k="filled" v={`bought ${trade.legs[0].contracts} × ${indexDisplay(trade.index)} ${trade.strike.toLocaleString()}c @ ${money2(snap.entry)}`} />
              <AlertRow t="live" k={up ? "info" : "warn"} v={`${up ? "+" : ""}${money(snap.unrealized)} unrealized · ${progressTp1.toFixed(0)}% to TP1`} tone={tone} current />
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 10 }}>
              next alert: TP1 hit OR thesis break OR 15:55 ET (close warning)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExitLadder({ entry, current, tp1, tp2 }: { entry: number; current: number; tp1: number; tp2: number }) {
  const max = tp2 * 1.04;
  const min = entry * 0.7;
  const pos = (p: number) => Math.min(96, Math.max(4, ((max - p) / (max - min)) * 100));
  return (
    <div style={{ position: "relative", marginTop: 18, height: 280, paddingLeft: 12 }}>
      <div style={{ position: "absolute", left: 80, top: 0, bottom: 0, width: 3, background: "var(--ink)" }} />
      <Mark pos={pos(tp2)} k="TP2" px={money2(tp2)} sub="sell rest" tone="green" dim={current < tp1} />
      <Mark pos={pos(tp1)} k="TP1" px={money2(tp1)} sub="sell 2" tone="green" dim={current < entry} />
      <Mark pos={pos(current)} k="NOW" px={money2(current)} sub="" tone="ink" current />
      <Mark pos={pos(entry)} k="entry" px={money2(entry)} sub="filled" tone="ink-soft" />
      <Mark pos={96} k="STOP" px="15:55 ET" sub="don't hold" tone="red" dim />
    </div>
  );
}

function Mark({
  pos,
  k,
  px,
  sub,
  tone,
  current,
  dim,
}: {
  pos: number;
  k: string;
  px: string;
  sub: string;
  tone: "green" | "red" | "ink" | "ink-soft";
  current?: boolean;
  dim?: boolean;
}) {
  const color = tone === "ink-soft" ? "var(--ink-soft)" : `var(--${tone})`;
  const bg = tone === "green" ? "var(--green-bg)" : tone === "red" ? "var(--red-bg)" : "var(--paper)";
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: `${pos}%`,
        transform: "translateY(-50%)",
        display: "grid",
        gridTemplateColumns: "70px 24px 1fr",
        gap: 8,
        alignItems: "center",
        opacity: dim ? 0.45 : 1,
      }}
    >
      <div style={{ textAlign: "right" }}>
        <div className="mono" style={{ fontSize: 11, fontWeight: 700, color, textTransform: "uppercase" }}>{k}</div>
      </div>
      <div style={{ position: "relative", height: 24 }}>
        {current ? (
          <div style={{ position: "absolute", left: -2, top: 6, width: 0, height: 0, borderTop: "8px solid transparent", borderBottom: "8px solid transparent", borderLeft: `12px solid ${color}` }} />
        ) : (
          <div style={{ position: "absolute", left: -8, top: 11, width: 24, height: 3, background: color }} />
        )}
      </div>
      <div
        className={current ? "stroke-thick" : "stroke"}
        style={{ padding: "6px 12px", background: current ? color : bg, color: current ? "var(--paper)" : "var(--ink)", display: "flex", alignItems: "baseline", gap: 10 }}
      >
        <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>{px}</span>
        {sub && <span className="mono" style={{ fontSize: 10, color: current ? "var(--paper)" : "var(--ink-soft)", opacity: current ? 0.85 : 1 }}>{sub}</span>}
      </div>
    </div>
  );
}

function PremiumChart({ entry, current, tp1, tp2 }: { entry: number; current: number; tp1: number; tp2: number }) {
  const max = tp2 * 1.04;
  const min = entry * 0.85;
  const y = (p: number) => ((max - p) / (max - min)) * 140;
  // a simple rising path from entry to current
  const path = `M0 ${y(entry).toFixed(0)} C 120 ${y((entry + current) / 2).toFixed(0)}, 280 ${y(current * 0.98).toFixed(0)}, 380 ${y(current).toFixed(0)}`;
  return (
    <svg viewBox="0 0 400 140" style={{ width: "100%", height: 140, marginTop: 8 }}>
      <line x1="0" y1={y(tp2)} x2="400" y2={y(tp2)} stroke="var(--green)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
      <text x="6" y={y(tp2) - 4} fontSize="9" fontFamily="var(--wf-font-mono)" fill="var(--green)">TP2 {money2(tp2)}</text>
      <line x1="0" y1={y(tp1)} x2="400" y2={y(tp1)} stroke="var(--green)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
      <text x="6" y={y(tp1) - 4} fontSize="9" fontFamily="var(--wf-font-mono)" fill="var(--green)">TP1 {money2(tp1)}</text>
      <line x1="0" y1={y(entry)} x2="400" y2={y(entry)} stroke="var(--ink-soft)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
      <text x="6" y={y(entry) - 4} fontSize="9" fontFamily="var(--wf-font-mono)" fill="var(--ink-soft)">entry {money2(entry)}</text>
      <path d={path} stroke="var(--ink)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="380" cy={y(current)} r="5" fill="var(--green)" stroke="var(--ink)" strokeWidth="1.5" />
    </svg>
  );
}

function AlertRow({ t, k, v, tone, current }: { t: string; k: string; v: string; tone?: string; current?: boolean }) {
  const color = tone === "green" ? "var(--green)" : tone === "red" ? "var(--red)" : "var(--ink)";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "50px 70px 1fr", gap: 8, alignItems: "baseline", padding: "4px 0", borderBottom: "1px dashed var(--ink-ghost)" }}>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{t}</span>
      <span className="mono" style={{ fontSize: 10, color, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>{k}{current && " ●"}</span>
      <span style={{ fontSize: 12, color: current ? "var(--ink)" : "var(--ink-soft)", fontWeight: current ? 600 : 400 }}>{v}</span>
    </div>
  );
}

const linkBtn: React.CSSProperties = {
  background: "transparent",
  border: "none",
  color: "var(--ink-soft)",
  cursor: "pointer",
  fontFamily: "var(--wf-font-mono)",
  padding: 0,
};

export type { Trade };

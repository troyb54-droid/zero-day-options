import { useMemo, useState } from "react";
import { useTrades, useJournal } from "../hooks/useAppData";
import { avgEntryPrice } from "../lib/pnl";
import { MonoLabel } from "../components/ui";
import { indexDisplay } from "../lib/format";
import type { IndexCode, Signal, Trade, JournalEntry } from "../types";

type Outcome = "win" | "loss" | "skip";

interface Row {
  id: string;
  date: string;
  index: IndexCode;
  signal: Signal;
  verdict: string;
  outcome: Outcome;
  ret: number | null; // option return % (null for skips)
  pnl: number;
  note: string;
}

function toRow(t: Trade, journal: JournalEntry[]): Row {
  const note = journal.find((j) => j.tradeId === t.id)?.note ?? "";
  if (t.legs.length === 0 || !t.legs.some((l) => l.kind === "entry")) {
    return { id: t.id, date: t.setupDate, index: t.index, signal: t.signal, verdict: t.thesis, outcome: "skip", ret: null, pnl: 0, note };
  }
  const entry = avgEntryPrice(t.legs);
  const exits = t.legs.filter((l) => l.kind === "exit");
  const avgExit = exits.length ? exits.reduce((s, l) => s + l.price * l.contracts, 0) / exits.reduce((s, l) => s + l.contracts, 0) : entry;
  const ret = entry ? Math.round(((avgExit - entry) / entry) * 100) : 0;
  const pnl = t.closedPnl ?? 0;
  return { id: t.id, date: t.setupDate, index: t.index, signal: t.signal, verdict: t.thesis, outcome: pnl >= 0 ? "win" : "loss", ret, pnl, note };
}

const FILTERS: { id: string; label: string; match: (r: Row) => boolean }[] = [
  { id: "all", label: "all", match: () => true },
  { id: "green", label: "green", match: (r) => r.signal === "green" },
  { id: "yellow", label: "yellow", match: (r) => r.signal === "yellow" },
  { id: "red", label: "red / skips", match: (r) => r.signal === "red" },
  { id: "losses", label: "my losses", match: (r) => r.outcome === "loss" },
  { id: "ndx", label: "NASDAQ", match: (r) => r.index === "NDX" },
];

export default function History() {
  const trades = useTrades();
  const journal = useJournal();
  const [active, setActive] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const rows = useMemo(
    () => trades.filter((t) => t.status === "closed").map((t) => toRow(t, journal)),
    [trades, journal],
  );

  const filter = FILTERS.find((f) => f.id === active)!;
  const filtered = rows.filter(filter.match);
  const stats = useMemo(() => computeStats(filtered), [filtered]);
  const summary = useMemo(() => computeStats(rows), [rows]);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700 }}>history · ledger</div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>click a row to expand · filter updates the sidebar</span>
      </div>

      {/* filter row */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setActive(f.id)}
            className="mono"
            style={{
              fontSize: 11,
              padding: "5px 12px",
              border: "1.5px solid var(--rule)",
              background: active === f.id ? "var(--ink)" : "var(--paper)",
              color: active === f.id ? "var(--paper)" : "var(--ink)",
              cursor: "pointer",
            }}
          >
            {f.label} <span style={{ opacity: 0.6, marginLeft: 4 }}>{rows.filter(f.match).length}</span>
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 18 }} className="history-grid">
        <div>
          <SummaryStrip stats={summary} />
          <MonoLabel style={{ letterSpacing: "0.12em", marginTop: 18, marginBottom: 8 }}>
            {filtered.length} of {rows.length} closed · {filter.label}
          </MonoLabel>

          <div style={{ border: "1.5px solid var(--rule)" }}>
            <div
              style={{ display: "grid", gridTemplateColumns: "auto 96px 80px 1fr 60px 80px 24px", padding: "8px 14px 8px 18px", gap: 12, alignItems: "center", background: "var(--paper-2)", borderBottom: "1.5px solid var(--rule)" }}
              className="mono"
            >
              {["", "date", "idx", "verdict", "out", "return", ""].map((h, i) => (
                <span key={i} style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-soft)" }}>{h}</span>
              ))}
            </div>
            {filtered.map((r, i) => (
              <RowItem key={r.id} r={r} last={i === filtered.length - 1} open={openId === r.id} onClick={() => setOpenId(openId === r.id ? null : r.id)} />
            ))}
            {filtered.length === 0 && (
              <div className="mono" style={{ padding: 24, fontSize: 12, color: "var(--ink-soft)", textAlign: "center" }}>no trades match this filter.</div>
            )}
          </div>
        </div>

        <CohortSidebar stats={stats} label={filter.label} />
      </div>
    </div>
  );
}

function RowItem({ r, last, open, onClick }: { r: Row; last: boolean; open: boolean; onClick: () => void }) {
  const outColor = r.outcome === "win" ? "var(--green)" : r.outcome === "loss" ? "var(--red)" : "var(--ink-soft)";
  return (
    <div style={{ borderBottom: last ? "none" : "1px dashed var(--ink-ghost)" }}>
      <div
        onClick={onClick}
        style={{ display: "grid", gridTemplateColumns: "auto 96px 80px 1fr 60px 80px 24px", padding: "10px 14px 10px 0", gap: 12, alignItems: "center", cursor: "pointer", background: open ? "var(--paper-2)" : "transparent" }}
      >
        <div style={{ width: 6, height: 32, background: `var(--${r.signal})`, marginRight: 12 }} />
        <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>{r.date.slice(5)}</span>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{indexDisplay(r.index)}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: `var(--${r.signal})` }}>{r.verdict}</span>
        <span className="mono" style={{ fontSize: 11, textTransform: "uppercase", color: outColor, fontWeight: 700 }}>{r.outcome}</span>
        <span className="mono" style={{ fontSize: 13, color: outColor, fontWeight: 700 }}>{r.ret == null ? "—" : `${r.ret > 0 ? "+" : ""}${r.ret}%`}</span>
        <span className="mono" style={{ fontSize: 14, color: "var(--ink-soft)", textAlign: "center" }}>{open ? "▾" : "▸"}</span>
      </div>
      {open && <Expanded r={r} />}
    </div>
  );
}

function Expanded({ r }: { r: Row }) {
  return (
    <div style={{ background: "var(--paper-2)", borderTop: "1.5px solid var(--rule)", padding: "20px 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 22 }} className="expand-grid">
      <div>
        <MonoLabel style={{ letterSpacing: "0.12em", marginBottom: 6 }}>verdict at entry · {r.date}</MonoLabel>
        <div style={{ background: r.outcome === "skip" ? "var(--paper-2)" : `var(--${r.signal}-bg)`, border: `2.5px ${r.outcome === "skip" ? "dashed" : "solid"} var(--${r.signal})`, padding: 18 }}>
          <MonoLabel color={`var(--${r.signal})`} style={{ fontSize: 9, letterSpacing: "0.15em" }}>verdict</MonoLabel>
          <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 0.95, marginTop: 4, letterSpacing: -0.8, color: `var(--${r.signal})` }}>{r.verdict}</div>
          <div style={{ fontSize: 12, marginTop: 8, lineHeight: 1.4, opacity: 0.85 }}>{r.note}</div>
        </div>
      </div>
      <div>
        <MonoLabel style={{ letterSpacing: "0.12em", marginBottom: 6 }}>outcome</MonoLabel>
        {r.outcome === "skip" ? (
          <div style={{ fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.5, fontStyle: "italic" }}>
            no position taken. logged for cohort learning.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <KV k="result" v={`${r.outcome.toUpperCase()} · ${r.ret! > 0 ? "+" : ""}${r.ret}%`} color={r.outcome === "win" ? "var(--green)" : "var(--red)"} />
            <KV k="realized P/L" v={`${r.pnl >= 0 ? "+" : ""}$${Math.abs(r.pnl).toLocaleString()}`} color={r.pnl >= 0 ? "var(--green)" : "var(--red)"} />
          </div>
        )}
        <MonoLabel style={{ letterSpacing: "0.12em", marginTop: 16, marginBottom: 6 }}>what would have changed</MonoLabel>
        <div className="stroke" style={{ padding: "12px 14px", background: "var(--paper)", fontSize: 12, lineHeight: 1.5 }}>
          {r.outcome === "win"
            ? "Held to target. Holding to close would have added drift. Pattern remains in the active cohort."
            : r.outcome === "loss"
              ? "Stop/expiry hit. Half-size on yellow cushions these. Cohort hit-rate adjusts down slightly."
              : "Index closed against the skip — model was correct. +1 confidence for the red verdict."}
        </div>
      </div>
    </div>
  );
}

function KV({ k, v, color }: { k: string; v: string; color?: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{k}</span>
      <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: color ?? "var(--ink)" }}>{v}</span>
    </div>
  );
}

function SummaryStrip({ stats }: { stats: Stats }) {
  const items: [string, string][] = [
    ["trades", String(stats.taken)],
    ["hit rate", `${stats.hitRate}%`],
    ["avg return", `${stats.avgReturn > 0 ? "+" : ""}${stats.avgReturn}%`],
    ["green precision", `${stats.greenPrecision}%`],
    ["streak", stats.streak],
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${items.length}, 1fr)`, border: "1.5px solid var(--rule)" }}>
      {items.map(([k, v], i) => (
        <div key={k} style={{ padding: "12px 14px", borderRight: i < items.length - 1 ? "1.5px solid var(--rule)" : "none" }}>
          <MonoLabel style={{ fontSize: 9, letterSpacing: "0.1em" }}>{k}</MonoLabel>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2, lineHeight: 1 }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

function CohortSidebar({ stats, label }: { stats: Stats; label: string }) {
  const baseline = 64;
  return (
    <aside style={{ border: "1.5px solid var(--rule)", padding: 18, background: "var(--paper)", alignSelf: "start", position: "sticky", top: 70 }}>
      <MonoLabel style={{ letterSpacing: "0.12em", marginBottom: 4 }}>selection</MonoLabel>
      <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>{label}</div>
      <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 2 }}>{stats.n} rows · {stats.taken} taken</div>

      <div style={{ marginTop: 18, padding: "16px 0", borderTop: "1.5px solid var(--rule)", borderBottom: "1.5px solid var(--rule)" }}>
        <MonoLabel style={{ letterSpacing: "0.12em" }}>hit rate</MonoLabel>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 4 }}>
          <span style={{ fontSize: 38, fontWeight: 700, lineHeight: 1, color: stats.hitRate > baseline ? "var(--green)" : stats.hitRate < baseline ? "var(--red)" : "var(--ink)" }}>{stats.hitRate}%</span>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>vs {baseline}% baseline</span>
        </div>
        <div style={{ position: "relative", height: 8, background: "var(--paper-2)", border: "1px solid var(--rule)", marginTop: 10 }}>
          <div style={{ position: "absolute", inset: 0, width: `${stats.hitRate}%`, background: stats.hitRate > baseline ? "var(--green)" : "var(--ink)" }} />
          <div style={{ position: "absolute", top: -3, bottom: -3, left: `${baseline}%`, width: 2, background: "var(--ink-soft)" }} />
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <SideStat k="avg return" v={`${stats.avgReturn > 0 ? "+" : ""}${stats.avgReturn}%`} good={stats.avgReturn > 0} />
        <SideStat k="best" v={stats.best === null ? "—" : `+${stats.best}%`} good />
        <SideStat k="worst" v={stats.worst === null ? "—" : `${stats.worst}%`} bad />
        <SideStat k="streak" v={stats.streak} />
        <SideStat k="took / skipped" v={`${stats.taken} / ${stats.skipped}`} />
      </div>
    </aside>
  );
}

function SideStat({ k, v, good, bad }: { k: string; v: string; good?: boolean; bad?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "6px 0", borderBottom: "1px dashed var(--ink-ghost)" }}>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{k}</span>
      <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: good ? "var(--green)" : bad ? "var(--red)" : "var(--ink)" }}>{v}</span>
    </div>
  );
}

interface Stats {
  n: number;
  taken: number;
  skipped: number;
  hitRate: number;
  avgReturn: number;
  best: number | null;
  worst: number | null;
  greenPrecision: number;
  streak: string;
}

function computeStats(rows: Row[]): Stats {
  const taken = rows.filter((r) => r.outcome !== "skip");
  const wins = taken.filter((r) => r.outcome === "win");
  const hitRate = taken.length ? Math.round((wins.length / taken.length) * 100) : 0;
  const returns = taken.map((r) => r.ret ?? 0);
  const avgReturn = returns.length ? +(returns.reduce((a, b) => a + b, 0) / returns.length).toFixed(1) : 0;
  const greenTaken = taken.filter((r) => r.signal === "green");
  const greenWins = greenTaken.filter((r) => r.outcome === "win").length;
  const greenPrecision = greenTaken.length ? Math.round((greenWins / greenTaken.length) * 100) : 0;

  let streak = 0;
  let kind: Outcome | null = null;
  for (const r of taken) {
    if (kind === null) { kind = r.outcome; streak = 1; }
    else if (r.outcome === kind) streak++;
    else break;
  }
  const streakStr = taken.length ? `${streak}${kind === "win" ? "W" : "L"}` : "—";

  return {
    n: rows.length,
    taken: taken.length,
    skipped: rows.length - taken.length,
    hitRate,
    avgReturn,
    best: returns.length ? Math.max(...returns) : null,
    worst: returns.length ? Math.min(...returns) : null,
    greenPrecision,
    streak: streakStr,
  };
}

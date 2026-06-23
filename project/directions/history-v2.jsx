// H1 v2 — ledger as a workspace.
// + click-to-expand row reveals full verdict band + entry/exit + "what changed"
// + right rail cohort sidebar that updates with filter selection

const FILTERS = {
  all:    { label: "all",        match: () => true },
  green:  { label: "green only", match: (t) => t.sig === "green" },
  yellow: { label: "yellow",     match: (t) => t.sig === "yellow" },
  red:    { label: "red / skips",match: (t) => t.sig === "red" },
  losses: { label: "my losses",  match: (t) => t.out === "loss" },
  ndx:    { label: "NASDAQ",     match: (t) => t.idx === "NASDAQ" },
};

function History_Ledger_V2() {
  const [active, setActive] = React.useState("all");
  const [openIdx, setOpenIdx] = React.useState(0); // expanded row · top trade open by default
  const filtered = TRADES.filter(FILTERS[active].match);

  // recompute cohort stats for current filter
  const stats = React.useMemo(() => computeStats(filtered), [active]);

  return (
    <div className="wf" style={{ padding: 24 }}>
      <HTopBar tag="H1 v2 · expand + cohort sidebar" />

      {/* filter row */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
        {Object.entries(FILTERS).map(([k, f]) => (
          <button
            key={k}
            onClick={() => setActive(k)}
            className="mono"
            style={{
              fontSize: 11, padding: "5px 12px",
              border: "1.5px solid var(--rule)",
              background: active === k ? "var(--ink)" : "var(--paper)",
              color: active === k ? "var(--paper)" : "var(--ink)",
              cursor: "pointer",
              textTransform: "lowercase", letterSpacing: "0.05em",
              fontFamily: '"JetBrains Mono", monospace',
            }}>
            {f.label} <span style={{ opacity: 0.6, marginLeft: 4 }}>{TRADES.filter(f.match).length}</span>
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 18 }}>
        {/* main ledger */}
        <div>
          <HSummaryStrip />
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 18, marginBottom: 8 }}>
            {filtered.length} of {TRADES.length} closed · {FILTERS[active].label}
          </div>

          <div style={{ border: "1.5px solid var(--rule)" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "auto 90px 90px 1fr 70px 90px 1fr 24px",
              padding: "8px 14px 8px 18px", gap: 12, alignItems: "center",
              background: "var(--paper-2)", borderBottom: "1.5px solid var(--rule)",
            }} className="mono">
              {["", "date", "idx", "verdict", "outcome", "return", "note", ""].map((h, i) => (
                <span key={i} style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-soft)" }}>{h}</span>
              ))}
            </div>
            {filtered.map((tr, i) => (
              <HRowExpand
                key={tr.d}
                tr={tr}
                last={i === filtered.length - 1}
                open={openIdx === i}
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
              />
            ))}
            {filtered.length === 0 && (
              <div className="mono" style={{ padding: 24, fontSize: 12, color: "var(--ink-soft)", textAlign: "center" }}>
                no trades match this filter.
              </div>
            )}
          </div>
        </div>

        {/* cohort sidebar */}
        <CohortSidebar stats={stats} active={active} />
      </div>
    </div>
  );
}

function HRowExpand({ tr, last, open, onClick }) {
  const outClass = tr.out === "win" ? "var(--green)" : tr.out === "loss" ? "var(--red)" : "var(--ink-soft)";
  return (
    <div style={{ borderBottom: last ? "none" : "1px dashed var(--ink-ghost)" }}>
      {/* row */}
      <div
        onClick={onClick}
        style={{
          display: "grid",
          gridTemplateColumns: "auto 90px 90px 1fr 70px 90px 1fr 24px",
          padding: "10px 14px 10px 0", gap: 12, alignItems: "center",
          cursor: "pointer",
          background: open ? "var(--paper-2)" : "transparent",
        }}>
        <div style={{ width: 6, height: 32, background: `var(--${tr.sig})`, marginRight: 12 }} />
        <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>{tr.d}</span>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{tr.idx}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: `var(--${tr.sig})` }}>{tr.verdict}</span>
        <span className="mono" style={{ fontSize: 11, textTransform: "uppercase", color: outClass, fontWeight: 700 }}>{tr.out}</span>
        <span className="mono" style={{ fontSize: 13, color: outClass, fontWeight: 700 }}>
          {tr.out === "skip" ? "—" : `${tr.ret > 0 ? "+" : ""}${tr.ret}%`}
        </span>
        <span style={{ fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{tr.note}</span>
        <span className="mono" style={{ fontSize: 14, color: "var(--ink-soft)", textAlign: "center" }}>{open ? "▾" : "▸"}</span>
      </div>

      {/* expanded panel */}
      {open && <ExpandedTrade tr={tr} />}
    </div>
  );
}

function ExpandedTrade({ tr }) {
  // detail data — synthesized from the trade
  const cohort = cohortFor(tr);
  const entry = entryDataFor(tr);
  const counterfactual = counterfactualFor(tr);

  return (
    <div style={{
      background: "var(--paper-2)",
      borderTop: "1.5px solid var(--rule)",
      padding: "20px 24px 24px 24px",
      display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 22,
    }}>
      {/* left: full verdict band as it appeared */}
      <div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>
          verdict at entry · {tr.d} 09:32 ET
        </div>
        <div style={{
          background: tr.out === "skip" ? "var(--paper-2)" : `var(--${tr.sig}-bg)`,
          border: `2.5px ${tr.out === "skip" ? "dashed" : "solid"} var(--${tr.sig})`,
          padding: 18,
        }}>
          <div className="mono" style={{ fontSize: 9, color: `var(--${tr.sig})`, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>
            verdict
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 0.95, marginTop: 4, letterSpacing: -0.8, color: `var(--${tr.sig})` }}>
            {tr.verdict}
          </div>
          <div style={{ fontSize: 12, color: "var(--ink)", marginTop: 8, lineHeight: 1.4, opacity: 0.85 }}>
            {tr.note}
          </div>
        </div>

        {/* indicators that fired */}
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 14, marginBottom: 6 }}>
          indicators that fired
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {entry.indicators.map((ind) => (
            <span key={ind.k} className="mono" style={{
              fontSize: 11, padding: "4px 10px",
              border: `1.5px solid var(--${ind.dir})`,
              color: `var(--${ind.dir})`,
              background: "var(--paper)",
            }}>
              {ind.k} · {ind.v}
            </span>
          ))}
        </div>
      </div>

      {/* middle: entry/exit */}
      <div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>
          execution
        </div>
        {tr.out === "skip" ? (
          <div style={{ padding: "14px 0", fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.5, fontStyle: "italic" }}>
            no position taken. logged for cohort learning.
            {tr.note.includes("would have") && (
              <div className="mono" style={{ fontSize: 11, marginTop: 10, color: "var(--ink)", fontStyle: "normal" }}>
                actual close: {entry.actualClose}
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <ExeRow k="entry" t="09:32" px={entry.entryPx} />
            <ExeRow k={tr.out === "win" ? "tp1 hit" : "stop hit"} t={entry.exitT} px={entry.exitPx} good={tr.out === "win"} bad={tr.out === "loss"} />
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 6, borderTop: "1px dashed var(--rule)" }}>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>net</span>
              <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: tr.out === "win" ? "var(--green)" : "var(--red)" }}>
                {tr.ret > 0 ? "+" : ""}{tr.ret}%
              </span>
            </div>
          </div>
        )}

        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 16, marginBottom: 6 }}>
          cohort context
        </div>
        <div style={{ fontSize: 12, color: "var(--ink)", lineHeight: 1.5 }}>
          {cohort.label} <br />
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{cohort.win}% win on {cohort.n} priors · model said {cohort.model}</span>
        </div>
      </div>

      {/* right: counterfactual */}
      <div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>
          what would have changed
        </div>
        <div style={{
          padding: "12px 14px",
          background: "var(--paper)",
          border: "1.5px solid var(--rule)",
          fontSize: 12, lineHeight: 1.5, color: "var(--ink)",
        }}>
          {counterfactual}
        </div>

        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 16, marginBottom: 8 }}>
          actions
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <button className="mono" style={actionBtn}>open full chart →</button>
          <button className="mono" style={actionBtn}>edit note</button>
          <button className="mono" style={actionBtn}>flag for review</button>
        </div>
      </div>
    </div>
  );
}

const actionBtn = {
  fontSize: 11, padding: "7px 12px", textAlign: "left",
  border: "1.5px solid var(--rule)", background: "var(--paper)",
  color: "var(--ink)", cursor: "pointer",
  fontFamily: '"JetBrains Mono", monospace',
  textTransform: "lowercase", letterSpacing: "0.05em",
};

function ExeRow({ k, t, px, good, bad }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{k}</span>
      <span className="mono" style={{ fontSize: 12, color: good ? "var(--green)" : bad ? "var(--red)" : "var(--ink)" }}>
        {t} · {px}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────
// Cohort sidebar — updates with filter
// ─────────────────────────────────────────────
function CohortSidebar({ stats, active }) {
  return (
    <aside style={{
      border: "1.5px solid var(--rule)",
      padding: 18,
      background: "var(--paper)",
      alignSelf: "start",
      position: "sticky", top: 14,
    }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4 }}>
        selection
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.1, color: "var(--ink)" }}>
        {FILTERS[active].label}
      </div>
      <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 2 }}>
        {stats.n} trades · {stats.taken} taken
      </div>

      {/* big stat */}
      <div style={{
        marginTop: 18, padding: "16px 0",
        borderTop: "1.5px solid var(--rule)", borderBottom: "1.5px solid var(--rule)",
      }}>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>hit rate</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 4 }}>
          <span style={{ fontSize: 38, fontWeight: 700, color: stats.hitRate > stats.baseline ? "var(--green)" : stats.hitRate < stats.baseline ? "var(--red)" : "var(--ink)", lineHeight: 1 }}>
            {stats.hitRate}%
          </span>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>
            vs {stats.baseline}% baseline
          </span>
        </div>
        {/* bar */}
        <div style={{ position: "relative", height: 8, background: "var(--paper-2)", border: "1px solid var(--rule)", marginTop: 10 }}>
          <div style={{ position: "absolute", inset: 0, width: `${stats.hitRate}%`, background: stats.hitRate > stats.baseline ? "var(--green)" : "var(--ink)" }} />
          <div style={{ position: "absolute", top: -3, bottom: -3, left: `${stats.baseline}%`, width: 2, background: "var(--ink-soft)" }} />
        </div>
        <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", marginTop: 4, display: "flex", justifyContent: "space-between" }}>
          <span>0%</span>
          <span style={{ position: "absolute", left: `calc(18px + ${stats.baseline}% - 18px)` }}>↑ baseline</span>
          <span>100%</span>
        </div>
      </div>

      {/* breakdown */}
      <div style={{ marginTop: 16 }}>
        <SidebarStat k="avg return" v={`${stats.avgReturn > 0 ? "+" : ""}${stats.avgReturn}%`} good={stats.avgReturn > 0} />
        <SidebarStat k="best" v={`+${stats.best}%`} good />
        <SidebarStat k="worst" v={`${stats.worst}%`} bad />
        <SidebarStat k="streak" v={stats.streak} />
        <SidebarStat k="took it / skipped" v={`${stats.taken} / ${stats.skipped}`} />
      </div>

      {/* dominant cohort */}
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 18, marginBottom: 6 }}>
        dominant pattern
      </div>
      <div style={{
        padding: "10px 12px",
        background: "var(--paper-2)",
        border: "1px solid var(--rule)",
        fontSize: 12, lineHeight: 1.4,
      }}>
        <div style={{ fontWeight: 700 }}>{stats.cohort}</div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 2 }}>
          {stats.cohortShare}% of selection
        </div>
      </div>
    </aside>
  );
}

function SidebarStat({ k, v, good, bad }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "6px 0", borderBottom: "1px dashed var(--ink-ghost)" }}>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{k}</span>
      <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: good ? "var(--green)" : bad ? "var(--red)" : "var(--ink)" }}>{v}</span>
    </div>
  );
}

// ─────────────────────────────────────────────
// helpers — synthesize per-trade detail and per-filter stats
// ─────────────────────────────────────────────
function computeStats(rows) {
  const n = rows.length || 1;
  const taken = rows.filter((r) => r.out !== "skip");
  const wins = taken.filter((r) => r.out === "win").length;
  const hitRate = taken.length ? Math.round((wins / taken.length) * 100) : 0;
  const returns = taken.map((r) => r.ret);
  const avgReturn = returns.length ? +(returns.reduce((a, b) => a + b, 0) / returns.length).toFixed(1) : 0;
  const best = returns.length ? Math.max(...returns) : 0;
  const worst = returns.length ? Math.min(...returns) : 0;
  // streak: walk from latest taken
  let streak = 0, streakKind = null;
  for (const r of taken) {
    if (streakKind === null) { streakKind = r.out; streak = 1; }
    else if (r.out === streakKind) streak++;
    else break;
  }
  const streakStr = taken.length ? `${streak}${streakKind === "win" ? "W" : "L"}` : "—";
  // dominant cohort: most-frequent (idx + sig)
  const counts = {};
  rows.forEach((r) => {
    const k = `${r.idx} · ${r.sig}`;
    counts[k] = (counts[k] || 0) + 1;
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const cohort = sorted[0]?.[0] || "—";
  const cohortShare = sorted[0] ? Math.round((sorted[0][1] / n) * 100) : 0;
  return {
    n: rows.length, taken: taken.length, skipped: rows.length - taken.length,
    hitRate, baseline: 64, avgReturn, best, worst, streak: streakStr, cohort, cohortShare,
  };
}

function cohortFor(tr) {
  // synth label per trade
  const flavor = tr.idx === "NASDAQ" ? "tue + bull + IV↑" :
                 tr.idx === "RUSSELL" ? "fri + bear + IV↓" :
                 "thu + sideways + IV norm";
  return {
    label: flavor,
    n: tr.idx === "NASDAQ" ? 57 : tr.idx === "RUSSELL" ? 19 : 41,
    win: tr.sig === "green" ? 82 : tr.sig === "yellow" ? 64 : 21,
    model: tr.sig === "green" ? "82%" : tr.sig === "yellow" ? "50/50" : "skip",
  };
}

function entryDataFor(tr) {
  const indicators = [
    { k: "VIX", v: tr.sig === "green" ? "16.2 ↓" : tr.sig === "yellow" ? "21.3" : "28.4 ↑", dir: tr.sig === "green" ? "green" : tr.sig === "yellow" ? "ink-soft" : "red" },
    { k: "advance / decline", v: tr.sig === "green" ? "+2.1k" : "+0.4k", dir: tr.sig === "green" ? "green" : "ink-soft" },
    { k: "5d momentum", v: tr.sig === "green" ? "↑↑" : tr.sig === "yellow" ? "↗" : "↓", dir: tr.sig === "green" ? "green" : "ink-soft" },
    { k: "fed proximity", v: tr.idx === "S&P 500" ? "1d" : "5d", dir: tr.idx === "S&P 500" ? "yellow" : "ink-soft" },
  ];
  const entryPx = tr.idx === "NASDAQ" ? "$485.20" : tr.idx === "RUSSELL" ? "$201.10" : "$542.40";
  const exitPx = tr.out === "win" ? "$497.80" : tr.out === "loss" ? "$478.30" : "—";
  const exitT = tr.out === "win" ? "11:14" : "13:42";
  const actualClose = tr.idx === "RUSSELL" ? "+0.8%" : "+1.1%";
  return { indicators, entryPx, exitPx, exitT, actualClose };
}

function counterfactualFor(tr) {
  if (tr.out === "win") return "Held to TP1. If you'd held to close, +0.4% additional. Pattern remains in active cohort.";
  if (tr.out === "loss") return "Stop hit at 13:42. Earnings surprise wasn't on the indicator panel — flagged for next iteration. Cohort win rate adjusted to 80% (from 82%).";
  return "Index closed against the skip — model was correct. Logged as +1 confidence point for the red verdict.";
}

Object.assign(window, { History_Ledger_V2 });

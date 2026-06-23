// History journal — closed trades as a learning artifact.
// 3 directions exploring how the W1 verdict-band DNA scales to a list.

const TRADES = [
  // Most recent first. Each: date, idx, signal at entry, verdict, outcome, return%, predicted%, n, note.
  { d: "tue 04/28", idx: "NASDAQ",   sig: "green",  verdict: "TAKE THE TRADE",      out: "win",  ret: 73,  pred: 50,   note: "AH opened red but reversed by 09:48 — held discipline." },
  { d: "fri 04/25", idx: "RUSSELL",  sig: "red",    verdict: "SKIP IT",             out: "skip", ret: 0,   pred: null, note: "Logged · friday + crushed IV. Index ended +0.8% — skip was correct." },
  { d: "thu 04/24", idx: "S&P 500",  sig: "yellow", verdict: "DECENT — SIZE DOWN",  out: "win",  ret: 38,  pred: 50,   note: "Half size. Fed minutes calmer than expected." },
  { d: "wed 04/23", idx: "NASDAQ",   sig: "green",  verdict: "TAKE THE TRADE",      out: "loss", ret: -100,pred: 50,   note: "First red day in 3w · NVDA earnings surprise dragged tech." },
  { d: "tue 04/22", idx: "NASDAQ",   sig: "green",  verdict: "TAKE THE TRADE",      out: "win",  ret: 92,  pred: 50,   note: "Textbook · TP1 hit at 11:14." },
  { d: "mon 04/21", idx: "S&P 500",  sig: "yellow", verdict: "DECENT — SIZE DOWN",  out: "skip", ret: 0,   pred: null, note: "Skipped despite yellow — track 2 had FED conflict (C1 stripe)." },
  { d: "fri 04/18", idx: "RUSSELL",  sig: "red",    verdict: "SKIP IT",             out: "skip", ret: 0,   pred: null, note: "Logged. Index +1.1% — would have been a loss." },
  { d: "thu 04/17", idx: "NASDAQ",   sig: "green",  verdict: "TAKE THE TRADE",      out: "win",  ret: 64,  pred: 50,   note: "Standard · TP1." },
  { d: "wed 04/16", idx: "S&P 500",  sig: "yellow", verdict: "DECENT — SIZE DOWN",  out: "loss", ret: -100,pred: 50,   note: "Half size cushioned the loss · pattern still learning." },
  { d: "tue 04/15", idx: "NASDAQ",   sig: "green",  verdict: "TAKE THE TRADE",      out: "win",  ret: 51,  pred: 50,   note: "TP1 hit · exited cleanly." },
];

// ─────────────────────────────────────────────
// H1 · LEDGER — dense rows, signal as left-edge stripe
// ─────────────────────────────────────────────
function History_Ledger() {
  return (
    <div className="wf" style={{ padding: 24 }}>
      <HTopBar tag="H1 · ledger" />
      <HSummaryStrip />

      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 18, marginBottom: 8 }}>last 10 closed</div>

      <div style={{ border: "1.5px solid var(--rule)" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "auto 90px 90px 1fr 70px 90px 1fr",
          padding: "8px 14px 8px 18px", gap: 12, alignItems: "center",
          background: "var(--paper-2)", borderBottom: "1.5px solid var(--rule)",
        }} className="mono">
          {["", "date", "idx", "verdict", "outcome", "return", "note"].map((h) => (
            <span key={h} style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-soft)" }}>{h}</span>
          ))}
        </div>
        {TRADES.map((tr, i) => <HRowLedger key={i} tr={tr} last={i === TRADES.length - 1} />)}
      </div>
    </div>
  );
}

function HRowLedger({ tr, last }) {
  const outClass = tr.out === "win" ? "var(--green)" : tr.out === "loss" ? "var(--red)" : "var(--ink-soft)";
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "auto 90px 90px 1fr 70px 90px 1fr",
      padding: "10px 14px 10px 0", gap: 12, alignItems: "center",
      borderBottom: last ? "none" : "1px dashed var(--ink-ghost)",
      position: "relative",
    }}>
      <div style={{ width: 6, height: 32, background: `var(--${tr.sig})`, marginRight: 12 }} />
      <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>{tr.d}</span>
      <span style={{ fontSize: 13, fontWeight: 600 }}>{tr.idx}</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: `var(--${tr.sig})` }}>{tr.verdict}</span>
      <span className="mono" style={{ fontSize: 11, textTransform: "uppercase", color: outClass, fontWeight: 700 }}>{tr.out}</span>
      <span className="mono" style={{ fontSize: 13, color: outClass, fontWeight: 700 }}>
        {tr.out === "skip" ? "—" : `${tr.ret > 0 ? "+" : ""}${tr.ret}%`}
      </span>
      <span style={{ fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.3 }}>{tr.note}</span>
    </div>
  );
}

// ─────────────────────────────────────────────
// H2 · CARDS — each trade as a mini W1 verdict band, stacked
// Verdict-band DNA preserved most literally
// ─────────────────────────────────────────────
function History_Cards() {
  return (
    <div className="wf" style={{ padding: 24 }}>
      <HTopBar tag="H2 · cards · verdict-band rows" />
      <HSummaryStrip />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 18 }}>
        {TRADES.map((tr, i) => <HCard key={i} tr={tr} />)}
      </div>
    </div>
  );
}

function HCard({ tr }) {
  const outClass = tr.out === "win" ? "var(--green)" : tr.out === "loss" ? "var(--red)" : "var(--ink-soft)";
  const borderColor = tr.out === "skip" ? "var(--rule)" : `var(--${tr.sig})`;
  const bgColor = tr.out === "skip" ? "var(--paper-2)" : `var(--${tr.sig}-bg)`;
  return (
    <div style={{
      background: bgColor,
      border: `2px ${tr.out === "skip" ? "dashed" : "solid"} ${borderColor}`,
      padding: "14px 16px",
    }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10 }}>
        <div className="mono" style={{ fontSize: 10, color: `var(--${tr.sig})`, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>
          {tr.d} · {tr.idx}
        </div>
        <div className="mono" style={{ fontSize: 10, color: outClass, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>
          {tr.out} {tr.out !== "skip" && `· ${tr.ret > 0 ? "+" : ""}${tr.ret}%`}
        </div>
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1, marginTop: 6, letterSpacing: -0.5, color: `var(--${tr.sig})` }}>
        {tr.verdict}
      </div>
      <div style={{ fontSize: 12, color: "var(--ink)", marginTop: 8, lineHeight: 1.4, opacity: 0.85 }}>
        {tr.note}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// H3 · TIMELINE — calendar/streak view, signal as glyph per day
// More learning-oriented · pattern recognition at a glance
// ─────────────────────────────────────────────
function History_Timeline() {
  // Build a day grid: last 14 days
  const days = [
    { d: "M", date: "07", t: null },
    { d: "T", date: "08", t: null },
    { d: "W", date: "09", t: null },
    { d: "Th", date: "10", t: null },
    { d: "F", date: "11", t: null },
    { d: "M", date: "14", t: null },
    { d: "T", date: "15", t: TRADES[9] },
    { d: "W", date: "16", t: TRADES[8] },
    { d: "Th", date: "17", t: TRADES[7] },
    { d: "F", date: "18", t: TRADES[6] },
    { d: "M", date: "21", t: TRADES[5] },
    { d: "T", date: "22", t: TRADES[4] },
    { d: "W", date: "23", t: TRADES[3] },
    { d: "Th", date: "24", t: TRADES[2] },
    { d: "F", date: "25", t: TRADES[1] },
    { d: "M", date: "27", t: null },
    { d: "T", date: "28", t: TRADES[0] },
  ];

  // Cohort breakdown — pattern learning
  const cohorts = [
    { l: "tue + bull + IV↑",   n: 58, win: 82, baseline: 64, trend: "+0.4%" },
    { l: "wed + sideways",     n: 32, win: 64, baseline: 50, trend: "-0.2%" },
    { l: "fri + bear + IV↓",   n: 19, win: 21, baseline: 35, trend: "auto-skip" },
    { l: "thu + bull + IV norm", n: 41, win: 71, baseline: 58, trend: "+0.1%" },
  ];

  return (
    <div className="wf" style={{ padding: 24 }}>
      <HTopBar tag="H3 · timeline · pattern view" />
      <HSummaryStrip />

      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 18, marginBottom: 8 }}>last 17 trading days</div>

      {/* day grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(17, 1fr)", gap: 4, border: "1.5px solid var(--rule)", padding: 6, background: "var(--paper-2)" }}>
        {days.map((day, i) => (
          <HDayGlyph key={i} day={day} />
        ))}
      </div>

      <div style={{ display: "flex", gap: 18, marginTop: 8, fontSize: 10 }} className="mono">
        <span style={{ color: "var(--ink-soft)" }}>● fill = took it</span>
        <span style={{ color: "var(--ink-soft)" }}>○ ring = skipped (verdict was red)</span>
        <span style={{ color: "var(--ink-soft)" }}>· dot = no signal</span>
      </div>

      {/* cohort table */}
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 22, marginBottom: 8 }}>
        cohorts · what the model is learning
      </div>
      <div style={{ border: "1.5px solid var(--rule)" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 60px 90px 110px 1fr",
          padding: "8px 14px", gap: 12, alignItems: "center",
          background: "var(--paper-2)", borderBottom: "1.5px solid var(--rule)",
        }} className="mono">
          {["pattern", "n", "win rate", "vs baseline", "trend"].map((h) => (
            <span key={h} style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-soft)" }}>{h}</span>
          ))}
        </div>
        {cohorts.map((c, i) => (
          <div key={i} style={{
            display: "grid",
            gridTemplateColumns: "1.6fr 60px 90px 110px 1fr",
            padding: "10px 14px", gap: 12, alignItems: "center",
            borderBottom: i === cohorts.length - 1 ? "none" : "1px dashed var(--ink-ghost)",
          }}>
            <span className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{c.l}</span>
            <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>{c.n}</span>
            <HBar value={c.win} max={100} />
            <span className="mono" style={{ fontSize: 12, color: c.win > c.baseline ? "var(--green)" : "var(--red)" }}>
              {c.win > c.baseline ? "+" : ""}{c.win - c.baseline}pt
            </span>
            <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{c.trend}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HDayGlyph({ day }) {
  const t = day.t;
  if (!t) {
    return (
      <div style={{ aspectRatio: "1", border: "1px solid var(--rule)", background: "var(--paper)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 4 }}>
        <span className="mono" style={{ fontSize: 9, color: "var(--ink-soft)" }}>{day.d}</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>{day.date}</span>
        <span className="mono" style={{ fontSize: 14, color: "var(--ink-ghost)", lineHeight: 1 }}>·</span>
      </div>
    );
  }
  const outFill = t.out === "win" ? `var(--${t.sig})` : t.out === "loss" ? "var(--paper-2)" : "transparent";
  const isSkip = t.out === "skip";
  return (
    <div style={{
      aspectRatio: "1",
      border: t.out === "loss" ? "2px solid var(--red)" : `1.5px solid var(--${t.sig})`,
      background: t.out === "win" ? `var(--${t.sig}-bg)` : "var(--paper)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 4,
      position: "relative",
    }}>
      <span className="mono" style={{ fontSize: 9, color: "var(--ink-soft)" }}>{day.d}</span>
      <span className="mono" style={{ fontSize: 10, fontWeight: 700 }}>{day.date}</span>
      <span style={{
        width: 12, height: 12, borderRadius: "50%",
        border: `2px solid var(--${t.sig})`,
        background: isSkip ? "transparent" : outFill,
        marginTop: 2,
      }} />
      {t.out === "win" && <span className="mono" style={{ fontSize: 9, color: "var(--green)", fontWeight: 700, marginTop: 1 }}>+{t.ret}</span>}
      {t.out === "loss" && <span className="mono" style={{ fontSize: 9, color: "var(--red)", fontWeight: 700, marginTop: 1 }}>−</span>}
    </div>
  );
}

function HBar({ value, max }) {
  const pct = (value / max) * 100;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 50, height: 6, background: "var(--paper-2)", border: "1px solid var(--rule)", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, width: `${pct}%`, background: "var(--ink)" }} />
      </div>
      <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>{value}%</span>
    </div>
  );
}

// shared
function HTopBar({ tag }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>history · journal</div>
        <div className="annotation mono" style={{ fontSize: 11 }}>{tag}</div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <span className="pill mono" style={{ fontSize: 11 }}>last 30 days</span>
        <span className="pill mono" style={{ fontSize: 11 }}>all indices</span>
        <span className="pill mono" style={{ fontSize: 11 }}>all signals</span>
      </div>
    </div>
  );
}

function HSummaryStrip() {
  return (
    <div style={{
      background: "var(--paper-2)",
      border: "1.5px solid var(--rule)",
      padding: "14px 18px",
      display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 18,
    }}>
      <HSum k="trades" v="15" sub="11W / 4L · 7 skipped" />
      <HSum k="hit rate" v="73%" sub="vs 64% baseline" highlight="green" />
      <HSum k="avg ret" v="+1.8%" sub="incl. losses" />
      <HSum k="green precision" v="86%" sub="of green setups won" highlight="green" />
      <HSum k="streak" v="3W" sub="last loss: 04/23" />
    </div>
  );
}

function HSum({ k, v, sub, highlight }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 28, fontWeight: 700, marginTop: 2, lineHeight: 1, color: highlight ? `var(--${highlight})` : "var(--ink)" }}>{v}</div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 2 }}>{sub}</div>
    </div>
  );
}

Object.assign(window, { History_Ledger, History_Cards, History_Timeline });

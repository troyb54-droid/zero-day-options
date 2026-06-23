// Direction B — Ledger
// Data-first, dense list/table. Every flagged setup as a row.
// Track 2 is a top strip of "today's weather" toggles.
// Metaphor: trader's logbook + bloomberg row.

function LedgerDesktop({ showTrack2 = true }) {
  const rows = [
    { date: "today 14:08", idx: "NASDAQ",   drop: "-1.24", regime: "bull", iv: "↑", day: "tue", win: 82, mag: "+2.3", sig: "green",  n: 57 },
    { date: "today 13:42", idx: "S&P 500",  drop: "-1.08", regime: "bull", iv: "—", day: "tue", win: 64, mag: "+1.5", sig: "yellow", n: 44 },
    { date: "today 11:30", idx: "S&P 400",  drop: "-1.02", regime: "bull", iv: "—", day: "tue", win: 58, mag: "+1.3", sig: "yellow", n: 38 },
    { date: "yest. close", idx: "RUSSELL",  drop: "-1.42", regime: "bear", iv: "↓", day: "mon", win: 41, mag: "+0.8", sig: "red",    n: 29 },
    { date: "fri 15:55",   idx: "NASDAQ",   drop: "-1.31", regime: "bull", iv: "↑", day: "fri", win: 71, mag: "+1.9", sig: "yellow", n: 52 },
    { date: "thu 10:14",   idx: "S&P 500",  drop: "-1.19", regime: "bull", iv: "↑", day: "thu", win: 78, mag: "+2.1", sig: "green",  n: 61 },
  ];

  return (
    <div className="wf" style={{ padding: 18 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>0DTE · ledger</div>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>track 1 · 1,847 setups indexed · 6 fresh today</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <span className="pill mono" style={{ fontSize: 11 }}>filter</span>
          <span className="pill mono" style={{ fontSize: 11 }}>sort: date ↓</span>
          <span className="pill mono" style={{ fontSize: 11 }}>export</span>
        </div>
      </div>

      {/* TRACK 2 strip */}
      {showTrack2 && (
        <div className="stroke" style={{ padding: "8px 12px", display: "flex", gap: 18, alignItems: "center", marginBottom: 12, background: "var(--paper-2)" }}>
          <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>track 2 today</span>
          <Chip dot="dot-green" label="FED quiet" />
          <Chip dot="dot-green" label="no CPI/NFP" />
          <Chip dot="dot-yellow" label="VIX +18%" />
          <Chip dot="dot-yellow" label="NVDA earn AH" />
          <Chip dot="dot-green" label="news calm" />
          <span className="mono annotation" style={{ fontSize: 11, marginLeft: "auto" }}>does today's flavor match the cohort? you decide.</span>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 0, paddingLeft: 4 }}>
        <div className="tab" data-active="1">live + fresh</div>
        <div className="tab">all history</div>
        <div className="tab">staged</div>
        <div className="tab">closed</div>
      </div>

      {/* Table */}
      <div className="stroke" style={{ padding: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "110px 90px 70px 60px 50px 60px 70px 80px 70px 110px 1fr", padding: "8px 12px", borderBottom: "1.5px solid var(--rule)", background: "var(--paper-2)" }}>
          {["when", "index", "drop", "regime", "iv", "day", "win %", "avg mag", "n", "signal", "next"].map((h) => (
            <div key={h} className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</div>
          ))}
        </div>
        {rows.map((r, i) => {
          const sigClass = r.sig === "green" ? "pill-green" : r.sig === "yellow" ? "pill-yellow" : "pill-red";
          return (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "110px 90px 70px 60px 50px 60px 70px 80px 70px 110px 1fr",
              padding: "10px 12px", borderBottom: i === rows.length - 1 ? "none" : "1.5px dashed var(--rule)",
              fontSize: 13, alignItems: "center",
            }}>
              <div className="mono" style={{ fontSize: 11 }}>{r.date}</div>
              <div style={{ fontWeight: 600 }}>{r.idx}</div>
              <div className="mono" style={{ color: "var(--red)", fontWeight: 600 }}>{r.drop}%</div>
              <div className="mono" style={{ fontSize: 11 }}>{r.regime}</div>
              <div className="mono" style={{ fontSize: 13 }}>{r.iv}</div>
              <div className="mono" style={{ fontSize: 11 }}>{r.day}</div>
              <div className="mono" style={{ fontWeight: 600 }}>{r.win}%</div>
              <div className="mono" style={{ fontWeight: 600 }}>{r.mag}%</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{r.n}</div>
              <div><span className={`pill ${sigClass} mono`} style={{ fontSize: 11, padding: "1px 8px" }}>{r.sig}</span></div>
              <div style={{ display: "flex", gap: 6 }}>
                <span className="mono" style={{ fontSize: 11, textDecoration: "underline" }}>open</span>
                {r.sig !== "red" && <span className="mono" style={{ fontSize: 11, textDecoration: "underline" }}>stage →</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 14 }}>
        <Stat label="this week" rows={[["setups", "9"], ["green", "3"], ["yellow", "4"], ["red", "2"]]} />
        <Stat label="paper P/L 30d" rows={[["wins", "11"], ["losses", "4"], ["hit rate", "73%"], ["avg ret", "+1.8%"]]} />
        <Stat label="dynamic interp." rows={[["matches", "62%"], ["overshoots", "21%"], ["miss", "17%"], ["learn loop", "on"]]} />
      </div>

      <div className="annotation" style={{ marginTop: 10, fontSize: 12, transform: "rotate(-1deg)" }}>
        ← scannable. one row per setup. click to drill.
      </div>
    </div>
  );
}

function Chip({ dot, label }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <span className={`dot ${dot}`} />
      <span className="mono" style={{ fontSize: 11 }}>{label}</span>
    </span>
  );
}

function Stat({ label, rows }) {
  return (
    <div className="stroke" style={{ padding: 10 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{label}</div>
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "2px 0", borderBottom: "1px dashed var(--ink-ghost)" }}>
          <span className="mono" style={{ color: "var(--ink-soft)" }}>{k}</span>
          <span className="mono" style={{ fontWeight: 600 }}>{v}</span>
        </div>
      ))}
    </div>
  );
}

function LedgerMobile({ signal = "green" }) {
  const rows = [
    { idx: "NASDAQ",  drop: "-1.24", win: 82, mag: "+2.3", sig: "green" },
    { idx: "S&P 500", drop: "-1.08", win: 64, mag: "+1.5", sig: "yellow" },
    { idx: "S&P 400", drop: "-1.02", win: 58, mag: "+1.3", sig: "yellow" },
    { idx: "RUSSELL", drop: "-1.42", win: 41, mag: "+0.8", sig: "red" },
  ];
  return (
    <div className="wf" style={{ padding: 12 }}>
      <div className="phone" style={{ width: "100%", margin: 0, padding: "20px 10px 12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>ledger</div>
          <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>4 fresh</span>
        </div>
        <div className="rule-dash" style={{ margin: "8px 0" }} />
        {rows.map((r, i) => {
          const sigClass = r.sig === "green" ? "pill-green" : r.sig === "yellow" ? "pill-yellow" : "pill-red";
          return (
            <div key={i} className="stroke" style={{ padding: "8px 10px", marginBottom: 6, display: "grid", gridTemplateColumns: "1fr auto", gap: 4 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{r.idx} <span className="mono" style={{ color: "var(--red)", fontSize: 12 }}>{r.drop}%</span></div>
                <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>win {r.win}% · avg {r.mag}%</div>
              </div>
              <span className={`pill ${sigClass} mono`} style={{ fontSize: 10, padding: "1px 6px", height: 18 }}>{r.sig}</span>
            </div>
          );
        })}
        <div className="stroke-dash" style={{ padding: 6, marginTop: 8, fontSize: 11 }}>
          <span className="mono" style={{ fontSize: 9, textTransform: "uppercase", color: "var(--ink-soft)" }}>track 2</span><br/>
          VIX ↑ · NVDA AH · FED quiet
        </div>
      </div>
    </div>
  );
}

function LedgerBacktest() {
  return (
    <div className="wf" style={{ padding: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
        <div style={{ fontSize: 22, fontWeight: 700 }}>backtest · ledger</div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>10y · 1,847 setups</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 14 }}>
        <div className="stroke" style={{ padding: 12 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>filters</div>
          {["index", "regime", "iv env", "day of week", "drop magnitude", "AH/PM"].map((f) => (
            <div key={f} style={{ marginTop: 8, fontSize: 13 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>{f}</div>
              <div className="stroke" style={{ padding: 4, height: 22, marginTop: 2, background: "var(--paper-2)" }} />
            </div>
          ))}
        </div>

        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 10 }}>
            <Cohort label="all" win="64%" n="1,847" tone="" />
            <Cohort label="bull · IV ↑" win="79%" n="412" tone="green" />
            <Cohort label="bull · IV ─" win="61%" n="603" tone="yellow" />
            <Cohort label="bear · IV ↓" win="42%" n="187" tone="red" />
          </div>

          <div className="stroke" style={{ padding: 10 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", marginBottom: 6 }}>bounce-back distribution · selected cohort</div>
            <div className="placeholder" style={{ height: 130 }}>histogram · win % per scenario bucket</div>
            <div className="rule-dash" style={{ margin: "10px 0" }} />
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", marginBottom: 6 }}>matching trades</div>
            <div style={{ display: "grid", gridTemplateColumns: "100px 80px 70px 70px 1fr", fontSize: 12 }}>
              {["2024-03-14 NDX","-1.18%","green","+2.7%","✓"].map((c, i) => (<div key={"h1"+i} className="mono" style={{ padding: 3, color: "var(--ink-soft)" }}>{c}</div>))}
              {["2024-02-21 NDX","-1.05%","green","+1.9%","✓"].map((c, i) => (<div key={"h2"+i} className="mono" style={{ padding: 3 }}>{c}</div>))}
              {["2024-01-09 NDX","-1.34%","green","-0.4%","✗"].map((c, i) => (<div key={"h3"+i} className="mono" style={{ padding: 3 }}>{c}</div>))}
              {["2023-12-12 NDX","-1.22%","green","+3.1%","✓"].map((c, i) => (<div key={"h4"+i} className="mono" style={{ padding: 3 }}>{c}</div>))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cohort({ label, win, n, tone }) {
  const c = tone === "green" ? "pill-green" : tone === "yellow" ? "pill-yellow" : tone === "red" ? "pill-red" : "";
  return (
    <div className={`stroke ${c}`} style={{ padding: 10, borderRadius: 0 }}>
      <div className="mono" style={{ fontSize: 10, textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>{win}</div>
      <div className="mono" style={{ fontSize: 10 }}>n = {n}</div>
    </div>
  );
}

Object.assign(window, { LedgerDesktop, LedgerMobile, LedgerBacktest });

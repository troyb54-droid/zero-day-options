// Empty / no-signal state — most-frequent cockpit view.
// Three treatments exploring how the verdict band handles "nothing to do".

function E_Quiet({ showTrack2 = true }) {
  return (
    <div className="wf" style={{ padding: 24 }}>
      <ETopBar tag="E1 · quiet · explicit no-trade" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            no qualifying signal · last scan 14:08 ET
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1, color: "var(--ink-soft)" }}>NO SETUP</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>tue · sideways · IV normal</div>

          {/* verdict block — paper, not tinted, but same proportions */}
          <div style={{
            background: "var(--paper-2)",
            border: "2.5px dashed var(--rule)",
            padding: 28,
            margin: "20px 0",
          }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: "var(--ink)" }}>SIT IT OUT</div>
            <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, maxWidth: 520, lineHeight: 1.4, opacity: 0.85 }}>
              No index dropped enough to qualify. Best discipline today is doing nothing. Next scan at market close.
            </div>
          </div>

          {/* what nearly qualified */}
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8 }}>nearest misses today</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            <ENear idx="NASDAQ" drop="-0.34%" need="-1.0%" />
            <ENear idx="S&P 500" drop="-0.18%" need="-1.0%" />
            <ENear idx="RUSSELL" drop="-0.52%" need="-1.0%" />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>review last 5 trades</div>
            <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>backtest a setup</div>
          </div>

          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 18 }}>
            next auto-scan · 16:00 ET (1h 52m)
          </div>
        </div>
        {showTrack2 && <ETrack2 />}
      </div>
    </div>
  );
}

function E_Watch({ showTrack2 = true }) {
  // Nothing today, but one index is approaching threshold. Verdict band = a watch alert.
  return (
    <div className="wf" style={{ padding: 24 }}>
      <ETopBar tag="E2 · watching · approaching threshold" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            no qualifying signal · 1 watch active
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1, color: "var(--ink-soft)" }}>NO SETUP</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>tue · sideways · IV normal</div>

          <div style={{
            background: "var(--paper-2)",
            border: "2.5px dashed var(--rule)",
            padding: 28,
            margin: "20px 0 0",
          }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: "var(--ink)" }}>SIT IT OUT</div>
            <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, maxWidth: 520, lineHeight: 1.4, opacity: 0.85 }}>
              Nothing qualifies — but NASDAQ is 0.34% from threshold and accelerating.
            </div>
          </div>

          {/* watch stripe — neutral ink, not tinted */}
          <div style={{
            background: "var(--ink)",
            color: "var(--paper)",
            padding: "12px 20px",
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}>
            <div style={{
              width: 26, height: 26, border: "2px solid var(--paper)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: 14,
              flexShrink: 0,
            }}>◔</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700, opacity: 0.7 }}>watching</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2, lineHeight: 1.3 }}>NASDAQ −0.66% · 0.34% from threshold · alert if it crosses.</div>
            </div>
            <div style={{ padding: "5px 10px", fontSize: 11, border: "1.5px solid var(--paper)", background: "transparent", whiteSpace: "nowrap", fontFamily: '"JetBrains Mono", monospace' }}>alert me</div>
          </div>

          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8 }}>all indexes today</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            <ENear idx="NASDAQ" drop="-0.66%" need="-1.0%" close />
            <ENear idx="S&P 500" drop="-0.18%" need="-1.0%" />
            <ENear idx="RUSSELL" drop="-0.52%" need="-1.0%" />
          </div>

          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 22 }}>
            auto-stages call if NASDAQ hits −1.0% before 15:30
          </div>
        </div>
        {showTrack2 && <ETrack2 />}
      </div>
    </div>
  );
}

function E_Reflect({ showTrack2 = true }) {
  // Quiet day → opportunity to learn from yesterday's trade.
  return (
    <div className="wf" style={{ padding: 24 }}>
      <ETopBar tag="E3 · reflection · use the quiet to learn" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            no qualifying signal · review mode
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1, color: "var(--ink-soft)" }}>NO SETUP</div>

          <div style={{
            background: "var(--paper-2)",
            border: "2.5px dashed var(--rule)",
            padding: "20px 28px",
            margin: "20px 0",
          }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1, color: "var(--ink)" }}>SIT IT OUT</div>
            <div style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 8, maxWidth: 520, lineHeight: 1.4 }}>
              Quiet day. Good time to look at yesterday's trade.
            </div>
          </div>

          {/* yesterday card — green-tinted to mirror W1 outcome band */}
          <div style={{
            background: "var(--green-bg)",
            border: "2.5px solid var(--green)",
            padding: "16px 20px",
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            alignItems: "center",
            gap: 18,
          }}>
            <div>
              <div className="mono" style={{ fontSize: 10, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>yesterday · NDX 0DTE</div>
              <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1, color: "var(--green)", letterSpacing: -0.5, marginTop: 4 }}>WIN · +73%</div>
            </div>
            <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
              <EMini k="held" v="19h" />
              <EMini k="vs pred" v="+0.4%" />
            </div>
            <div className="stroke" style={{ padding: "8px 14px", fontSize: 13, fontWeight: 600, background: "var(--paper)" }}>review →</div>
          </div>

          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 22, marginBottom: 8 }}>this week so far</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
            <EMiniStat k="trades" v="2" sub="mon, tue" />
            <EMiniStat k="hits" v="2 / 2" sub="100%" />
            <EMiniStat k="net" v="+$1,640" sub="incl. fees" />
            <EMiniStat k="best" v="+73%" sub="NDX tue" />
          </div>
        </div>
        {showTrack2 && <ETrack2 />}
      </div>
    </div>
  );
}

// shared
function ETopBar({ tag }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
        <div className="annotation mono" style={{ fontSize: 11 }}>{tag}</div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <span className="pill mono" style={{ fontSize: 11 }}>tue · 14:08 ET</span>
        <span className="pill mono" style={{ fontSize: 11 }}>next scan 16:00</span>
      </div>
    </div>
  );
}

function ENear({ idx, drop, need, close }) {
  return (
    <div className={close ? "stroke-thick" : "stroke-dash"} style={{ padding: "10px 12px" }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{idx}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 2 }}>
        <span style={{ fontSize: 18, fontWeight: 700 }}>{drop}</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>need {need}</span>
      </div>
    </div>
  );
}

function ETrack2() {
  const rows = [
    { l: "FED", v: "quiet", t: "dot-green" },
    { l: "CPI / NFP", v: "none", t: "dot-green" },
    { l: "VIX vs 30d", v: "−4%", t: "dot-green" },
    { l: "earnings", v: "—", t: "dot-green" },
    { l: "news", v: "—", t: "dot-green" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>track 2 · context</div>
      {rows.map((r, i) => (
        <div key={i} className="stroke" style={{ padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--paper)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className={`dot ${r.t}`} />
            <span className="mono" style={{ fontSize: 11, textTransform: "uppercase" }}>{r.l}</span>
          </div>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{r.v}</span>
        </div>
      ))}
      <div className="stroke-dash" style={{ padding: 8, fontSize: 10, lineHeight: 1.4, color: "var(--ink-soft)" }}>
        clear context · model is the only reason you're sitting out.
      </div>
    </div>
  );
}

function EMini({ k, v }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2, lineHeight: 1 }}>{v}</div>
    </div>
  );
}

function EMiniStat({ k, v, sub }) {
  return (
    <div className="stroke" style={{ padding: 10 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>{k}</div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2, lineHeight: 1 }}>{v}</div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 2 }}>{sub}</div>
    </div>
  );
}

Object.assign(window, { E_Quiet, E_Watch, E_Reflect });

// Direction A — Cockpit
// Decision-first, sparse. Big single signal card occupies the page.
// Track 2 is a thin sidebar of "context dials".
// Metaphor: instrument panel. Pilot makes a go/no-go call.

function CockpitDesktop({ signal = "green", showTrack2 = true }) {
  const setups = {
    green: {
      idx: "NASDAQ", drop: "-1.24%", winRate: 82, avgMag: 2.3,
      ctx: "Tuesday · Bull regime · IV elevated",
      hist: "Pattern: 47 of 57 prior matches closed higher",
    },
    yellow: {
      idx: "S&P 500", drop: "-1.08%", winRate: 64, avgMag: 1.5,
      ctx: "Wednesday · Bull regime · IV normal",
      hist: "Pattern: 28 of 44 prior matches closed higher",
    },
    red: {
      idx: "RUSSELL 2K", drop: "-1.42%", winRate: 41, avgMag: 0.8,
      ctx: "Friday · Bear regime · IV crushed",
      hist: "Pattern: 12 of 29 prior matches closed higher",
    },
  };
  const s = setups[signal];
  const sigClass = signal === "green" ? "pill-green" : signal === "yellow" ? "pill-yellow" : "pill-red";
  const dotClass = signal === "green" ? "dot-green" : signal === "yellow" ? "dot-yellow" : "dot-red";
  const verdict = signal === "green" ? "TAKE THE TRADE" : signal === "yellow" ? "DECENT — SIZE DOWN" : "SKIP IT";

  return (
    <div className="wf" style={{ padding: 24 }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
          <div className="annotation mono" style={{ fontSize: 11 }}>track 1 · live</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="pill mono" style={{ fontSize: 11 }}>tue · 14:08 ET</span>
          <span className="pill mono" style={{ fontSize: 11 }}>after-hrs window opens 16:00</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 220px" : "1fr", gap: 22 }}>
        {/* HERO SIGNAL CARD */}
        <div className="sketch-box" style={{ padding: 28, position: "relative", minHeight: 460 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 18 }}>
            <div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                signal · 1% drop detected
              </div>
              <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1, marginTop: 8, letterSpacing: -1 }}>
                {s.idx} <span style={{ fontSize: 36, color: "var(--ink-soft)" }}>{s.drop}</span>
              </div>
              <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 8 }}>{s.ctx}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <span className={`pill ${sigClass}`} style={{ fontSize: 16, fontWeight: 700, padding: "6px 16px" }}>
                <span className={`dot ${dotClass}`} /> {signal.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Big verdict */}
          <div style={{
            border: "2.5px solid var(--rule)", padding: "22px 28px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            margin: "20px 0 24px",
          }}>
            <div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                verdict
              </div>
              <div style={{ fontSize: 32, fontWeight: 700, marginTop: 4 }}>{verdict}</div>
            </div>
            <svg width="80" height="60" viewBox="0 0 80 60">
              <path d="M5 30 Q 20 10, 40 30 T 75 30" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M68 22 L 75 30 L 68 38" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Two big stat dials */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
            <Dial label="WIN RATE" value={`${s.winRate}%`} note="historical" />
            <Dial label="AVG MAGNITUDE" value={`+${s.avgMag}%`} note="incl. AH + PM" />
            <Dial label="STRIKE OFFSET" value={`${signal === "green" ? "0.8" : signal === "yellow" ? "0.6" : "—"}%`} note="OTM" />
          </div>

          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 18, paddingTop: 14, borderTop: "1.5px dashed var(--rule)" }}>
            {s.hist}
          </div>

          {/* Action row */}
          <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
            <div className="stroke-thick" style={{ padding: "10px 22px", fontSize: 16, fontWeight: 700, background: "var(--ink)", color: "var(--paper)" }}>
              stage 0DTE call →
            </div>
            <div className="stroke" style={{ padding: "10px 22px", fontSize: 14 }}>see history</div>
            <div className="stroke" style={{ padding: "10px 22px", fontSize: 14 }}>skip</div>
          </div>

          {/* Sketch annotation */}
          <div className="annotation" style={{ position: "absolute", right: 30, top: 130, fontSize: 12, transform: "rotate(-4deg)" }}>
            ← one giant card. <br/>no clutter.
          </div>
        </div>

        {/* TRACK 2 SIDEBAR — context dials */}
        {showTrack2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              track 2 · context
            </div>
            <ContextRow label="FED" value="quiet" tone="ok" />
            <ContextRow label="CPI / NFP" value="none today" tone="ok" />
            <ContextRow label="VIX vs 30d" value="+18%" tone="warn" />
            <ContextRow label="earnings" value="NVDA AH" tone="warn" />
            <ContextRow label="news flag" value="—" tone="ok" />

            <div className="stroke-dash" style={{ padding: 10, marginTop: 8, fontSize: 12, lineHeight: 1.4 }}>
              <span className="mono" style={{ fontSize: 10, textTransform: "uppercase", color: "var(--ink-soft)" }}>read me</span><br/>
              context informs but does not override. you decide if today's flavor matches the historical pattern.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Dial({ label, value, note }) {
  return (
    <div className="stroke" style={{ padding: 14, textAlign: "center" }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 700, marginTop: 4 }}>{value}</div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>{note}</div>
    </div>
  );
}

function ContextRow({ label, value, tone }) {
  const t = tone === "ok" ? "dot-green" : tone === "warn" ? "dot-yellow" : "dot-red";
  return (
    <div className="stroke" style={{ padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span className={`dot ${t}`} />
        <span className="mono" style={{ fontSize: 11, textTransform: "uppercase" }}>{label}</span>
      </div>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{value}</span>
    </div>
  );
}

function CockpitMobile({ signal = "green" }) {
  const sigClass = signal === "green" ? "pill-green" : signal === "yellow" ? "pill-yellow" : "pill-red";
  const verdict = signal === "green" ? "TAKE IT" : signal === "yellow" ? "MAYBE" : "SKIP";
  return (
    <div className="wf" style={{ padding: 14 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", marginBottom: 8 }}>
        push alert · 14:08
      </div>
      <div className="phone" style={{ width: "100%", margin: 0 }}>
        <div style={{ marginTop: 8 }}>
          <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase" }}>signal</div>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>NASDAQ −1.24%</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 2 }}>tue · bull · IV ↑</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", margin: "14px 0" }}>
          <span className={`pill ${sigClass}`} style={{ fontSize: 22, fontWeight: 700, padding: "8px 26px" }}>{verdict}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <Mini label="win" value="82%" />
          <Mini label="avg" value="+2.3%" />
        </div>
        <div className="stroke-dash" style={{ padding: 8, marginTop: 10, fontSize: 11 }}>
          47 of 57 matches<br/>closed higher
        </div>
        <div className="stroke-thick" style={{ marginTop: 12, padding: "10px", textAlign: "center", background: "var(--ink)", color: "var(--paper)", fontWeight: 700 }}>
          stage trade →
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 8, fontSize: 11 }}>
          <span className="mono">history</span>
          <span className="mono">skip</span>
          <span className="mono">context</span>
        </div>
      </div>
    </div>
  );
}

function Mini({ label, value }) {
  return (
    <div className="stroke" style={{ padding: 6, textAlign: "center" }}>
      <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 700 }}>{value}</div>
    </div>
  );
}

function CockpitBacktest() {
  return (
    <div className="wf" style={{ padding: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>backtest · cockpit view</div>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>review one setup at a time</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <span className="pill mono" style={{ fontSize: 11 }}>‹ prev</span>
          <span className="pill mono" style={{ fontSize: 11 }}>342 / 1,847</span>
          <span className="pill mono" style={{ fontSize: 11 }}>next ›</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 18 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>
            mar 14 · NASDAQ · −1.18%
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>predicted GREEN · actual ✓</div>
          <div className="placeholder" style={{ height: 180, marginTop: 14 }}>intraday + AH chart</div>
          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <span className="pill pill-green mono" style={{ fontSize: 11 }}>+2.7% next day</span>
            <span className="pill mono" style={{ fontSize: 11 }}>predicted +2.3</span>
            <span className="pill mono" style={{ fontSize: 11 }}>error +0.4</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="stroke" style={{ padding: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>filters</div>
            <div style={{ marginTop: 8, fontSize: 13 }}>
              index: <span className="h-uline">all</span><br/>
              regime: <span className="h-uline">bull</span><br/>
              IV: <span className="h-uline">elevated</span><br/>
              day: <span className="h-uline">tue</span>
            </div>
          </div>
          <div className="stroke" style={{ padding: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>cohort stats</div>
            <div style={{ marginTop: 6, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              <Mini label="win" value="79%" />
              <Mini label="avg" value="+2.1%" />
              <Mini label="best" value="+5.4%" />
              <Mini label="worst" value="−2.2%" />
            </div>
          </div>
          <div className="stroke-dash" style={{ padding: 10, fontSize: 12 }}>
            <span className="mono" style={{ fontSize: 10, textTransform: "uppercase", color: "var(--ink-soft)" }}>note to self</span><br/>
            fri + bear + IV crush = avoid. seen this before.
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CockpitDesktop, CockpitMobile, CockpitBacktest });

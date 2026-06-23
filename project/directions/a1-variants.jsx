// A1 — verdict-first, deeper exploration
// Same DNA: signal-tinted bg + huge verdict. Different intensities and treatments.

function signalDataA1(signal) {
  if (signal === "green") return {
    idx: "NASDAQ", drop: "-1.24%", timeAgo: "8 min ago",
    ctx: "tue · bull · IV elevated",
    winRate: 82, avgMag: 2.3, n: 57, last5: "4W / 1L",
    verdict: "TAKE THE TRADE",
    short: "TAKE IT",
    subhead: "Strong cohort · 47 of 57 prior matches closed higher · entry window opens at 16:00.",
    hist: "47 of 57 prior matches closed higher",
  };
  if (signal === "yellow") return {
    idx: "S&P 500", drop: "-1.08%", timeAgo: "26 min ago",
    ctx: "wed · bull · IV normal",
    winRate: 64, avgMag: 1.5, n: 44, last5: "3W / 2L",
    verdict: "DECENT — SIZE DOWN",
    short: "MAYBE",
    subhead: "Edges exist but thin · consider half size or tighter TP · good for learning the pattern.",
    hist: "28 of 44 prior matches closed higher",
  };
  return {
    idx: "RUSSELL 2K", drop: "-1.42%", timeAgo: "2 min ago",
    ctx: "fri · bear · IV crushed",
    winRate: 41, avgMag: 0.8, n: 29, last5: "1W / 4L",
    verdict: "SKIP IT",
    short: "SKIP",
    subhead: "Cohort underperforms · friday in a downtrend with crushed IV is the worst combo on record.",
    hist: "12 of 29 prior matches closed higher",
  };
}

function PillA1({ signal, big, children }) {
  const cls = signal === "green" ? "pill-green" : signal === "yellow" ? "pill-yellow" : "pill-red";
  const dot = signal === "green" ? "dot-green" : signal === "yellow" ? "dot-yellow" : "dot-red";
  return (
    <span className={`pill ${cls}`} style={{ fontSize: big ? 16 : 13, fontWeight: 700, padding: big ? "6px 16px" : undefined }}>
      <span className={`dot ${dot}`} /> {children}
    </span>
  );
}

function Track2RowA1({ label, value, tone }) {
  const t = tone === "ok" ? "dot-green" : tone === "warn" ? "dot-yellow" : "dot-red";
  return (
    <div className="stroke" style={{ padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--paper)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span className={`dot ${t}`} />
        <span className="mono" style={{ fontSize: 11, textTransform: "uppercase" }}>{label}</span>
      </div>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{value}</span>
    </div>
  );
}

function Track2A1() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>track 2 · context</div>
      <Track2RowA1 label="FED" value="quiet" tone="ok" />
      <Track2RowA1 label="CPI / NFP" value="none" tone="ok" />
      <Track2RowA1 label="VIX vs 30d" value="+18%" tone="warn" />
      <Track2RowA1 label="earnings" value="NVDA AH" tone="warn" />
      <Track2RowA1 label="news" value="—" tone="ok" />
    </div>
  );
}

function TopBarA1({ tag }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, position: "relative", zIndex: 2 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
        <div className="annotation mono" style={{ fontSize: 11 }}>{tag}</div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <span className="pill mono" style={{ fontSize: 11 }}>tue · 14:08 ET</span>
        <span className="pill mono" style={{ fontSize: 11 }}>AH 16:00</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// V1 · ORIGINAL — full-bleed bg tint, 84pt verdict (baseline)
// ─────────────────────────────────────────────────────────────
function A1_FullBleed({ signal = "green", showTrack2 = true }) {
  const s = signalDataA1(signal);
  return (
    <div className="wf" style={{ padding: 24 }}>
      <TopBarA1 tag="V1 · full bleed (original)" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 0, position: "relative", minHeight: 480, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `var(--${signal}-bg)`, opacity: 0.4 }} />
          <div style={{ position: "relative", padding: 28 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
              {s.idx} · {s.drop} · {s.timeAgo}
            </div>
            <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 0.95, marginTop: 16, letterSpacing: -2, color: `var(--${signal})` }}>
              {s.verdict}
            </div>
            <div style={{ fontSize: 17, color: "var(--ink-soft)", marginTop: 10, maxWidth: 520, lineHeight: 1.4 }}>
              {s.subhead}
            </div>
            <div className="rule" style={{ margin: "22px 0", opacity: 0.4 }} />
            <div style={{ display: "flex", gap: 28 }}>
              <StatA1 k="win" v={`${s.winRate}%`} />
              <StatA1 k="avg" v={`+${s.avgMag}%`} />
              <StatA1 k="n" v={s.n} />
              <StatA1 k="last 5" v={s.last5} />
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>
                {signal === "red" ? "skip · log ↗" : "stage 0DTE call →"}
              </div>
              <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>{signal === "red" ? "show why" : "history"}</div>
            </div>
          </div>
        </div>
        {showTrack2 && <Track2A1 />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// V2 · TINTED PANEL — tint contained to the verdict block, paper bg around
// More restrained. Verdict still huge.
// ─────────────────────────────────────────────────────────────
function A1_TintedPanel({ signal = "green", showTrack2 = true }) {
  const s = signalDataA1(signal);
  return (
    <div className="wf" style={{ padding: 24 }}>
      <TopBarA1 tag="V2 · tinted panel" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            {s.idx} · {s.drop} · {s.timeAgo}
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>{s.idx}</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>{s.ctx}</div>

          <div style={{
            background: `var(--${signal}-bg)`,
            border: `2.5px solid var(--${signal})`,
            padding: "28px 28px",
            margin: "20px 0",
            position: "relative",
          }}>
            <div className="mono" style={{ fontSize: 10, color: `var(--${signal})`, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: `var(--${signal})` }}>
              {s.verdict}
            </div>
            <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, maxWidth: 520, lineHeight: 1.4, opacity: 0.85 }}>
              {s.subhead}
            </div>
          </div>

          <div style={{ display: "flex", gap: 28 }}>
            <StatA1 k="win" v={`${s.winRate}%`} />
            <StatA1 k="avg" v={`+${s.avgMag}%`} />
            <StatA1 k="n" v={s.n} />
            <StatA1 k="last 5" v={s.last5} />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>
              {signal === "red" ? "skip · log ↗" : "stage 0DTE call →"}
            </div>
            <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>{signal === "red" ? "show why" : "history"}</div>
          </div>
        </div>
        {showTrack2 && <Track2A1 />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// V3 · SIDE STRIPE — left edge full-height signal stripe, paper bg
// Most minimal. Color is a cue, not a wash.
// ─────────────────────────────────────────────────────────────
function A1_SideStripe({ signal = "green", showTrack2 = true }) {
  const s = signalDataA1(signal);
  return (
    <div className="wf" style={{ padding: 24 }}>
      <TopBarA1 tag="V3 · side stripe (minimal)" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 0, minHeight: 480, display: "flex", overflow: "hidden" }}>
          <div style={{ width: 14, background: `var(--${signal})`, flexShrink: 0 }} />
          <div style={{ padding: 28, flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  {s.idx} · {s.drop} · {s.timeAgo}
                </div>
                <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>{s.ctx}</div>
              </div>
              <PillA1 signal={signal} big>{signal.toUpperCase()}</PillA1>
            </div>
            <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 0.95, marginTop: 24, letterSpacing: -2 }}>
              {s.verdict}
            </div>
            <div style={{ fontSize: 17, color: "var(--ink-soft)", marginTop: 12, maxWidth: 520, lineHeight: 1.4 }}>
              {s.subhead}
            </div>

            <div className="rule" style={{ margin: "26px 0", opacity: 0.3 }} />

            <div style={{ display: "flex", gap: 28 }}>
              <StatA1 k="win" v={`${s.winRate}%`} />
              <StatA1 k="avg" v={`+${s.avgMag}%`} />
              <StatA1 k="n" v={s.n} />
              <StatA1 k="last 5" v={s.last5} />
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>
                {signal === "red" ? "skip · log ↗" : "stage 0DTE call →"}
              </div>
              <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>{signal === "red" ? "show why" : "history"}</div>
            </div>
          </div>
        </div>
        {showTrack2 && <Track2A1 />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// V4 · BILLBOARD — verdict only, no chrome. Most extreme minimal.
// Two clicks: take it, or don't. Numbers behind a "details" pull.
// ─────────────────────────────────────────────────────────────
function A1_Billboard({ signal = "green", showTrack2 = true }) {
  const s = signalDataA1(signal);
  return (
    <div className="wf" style={{ padding: 24 }}>
      <TopBarA1 tag="V4 · billboard (extreme)" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 0, position: "relative", minHeight: 480, overflow: "hidden",
          background: `var(--${signal}-bg)`, borderColor: `var(--${signal})`, borderWidth: 3 }}>
          {/* center stack */}
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 30 }}>
            <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.18em" }}>
              {s.idx} {s.drop}
            </div>
            <div style={{ fontSize: 140, fontWeight: 700, lineHeight: 0.9, marginTop: 8, letterSpacing: -4, color: `var(--${signal})` }}>
              {s.short}
            </div>
            <div className="mono" style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 12, maxWidth: 480, lineHeight: 1.4 }}>
              {s.winRate}% historical win · avg {s.avgMag}% · n={s.n}
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 30 }}>
              <div className="stroke-thick" style={{ padding: "14px 32px", fontWeight: 700, fontSize: 18, background: "var(--ink)", color: "var(--paper)" }}>
                {signal === "red" ? "skip ↗" : "stage trade →"}
              </div>
              <div className="stroke" style={{ padding: "14px 24px", fontSize: 14, background: "var(--paper)" }}>details</div>
            </div>
          </div>

          {/* tiny corner labels */}
          <div className="mono annotation" style={{ position: "absolute", top: 14, left: 18, fontSize: 10 }}>verdict</div>
          <div className="mono annotation" style={{ position: "absolute", top: 14, right: 18, fontSize: 10 }}>{s.timeAgo}</div>
        </div>
        {showTrack2 && <Track2A1 />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// V5 · SPLIT — left half: verdict on tint. right half: receipt of evidence.
// Decision is loud, but the why is right next to it.
// ─────────────────────────────────────────────────────────────
function A1_Split({ signal = "green", showTrack2 = true }) {
  const s = signalDataA1(signal);
  return (
    <div className="wf" style={{ padding: 24 }}>
      <TopBarA1 tag="V5 · split · verdict + receipt" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 0, minHeight: 480, display: "grid", gridTemplateColumns: "1.1fr 1fr", overflow: "hidden" }}>
          {/* LEFT — verdict on tint */}
          <div style={{ background: `var(--${signal}-bg)`, padding: 28, position: "relative", borderRight: "2px solid var(--rule)" }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
              {s.idx} · {s.drop}
            </div>
            <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 0.95, marginTop: 14, letterSpacing: -1.5, color: `var(--${signal})` }}>
              {s.verdict}
            </div>
            <div style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 10, lineHeight: 1.4 }}>
              {s.subhead}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 24, flexDirection: "column" }}>
              <div className="stroke-thick" style={{ padding: "12px 18px", fontWeight: 700, fontSize: 15, background: "var(--ink)", color: "var(--paper)", textAlign: "center" }}>
                {signal === "red" ? "skip · log ↗" : "stage 0DTE call →"}
              </div>
              <div className="stroke" style={{ padding: "10px 18px", fontSize: 13, textAlign: "center", background: "var(--paper)" }}>
                {signal === "red" ? "override (size 0.25×)" : "defer"}
              </div>
            </div>
          </div>

          {/* RIGHT — receipt of evidence */}
          <div style={{ padding: 22, fontFamily: '"JetBrains Mono", monospace', fontSize: 12, lineHeight: 1.7 }}>
            <div style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 10 }}>evidence · receipt</div>
            <Receipt k="match cohort" v={s.ctx} />
            <Receipt k="historical n" v={`${s.n} matches`} />
            <Receipt k="bounce rate" v={`${s.winRate}%`} hi={signal === "green"} lo={signal === "red"} />
            <Receipt k="avg magnitude" v={`+${s.avgMag}%`} hi={s.avgMag >= 2} lo={s.avgMag < 1} />
            <Receipt k="last 5 matches" v={s.last5} />
            <Receipt k="latest match" v="2024-03-14" />
            <div style={{ borderTop: "1px dashed var(--ink-ghost)", margin: "10px 0" }} />
            <Receipt k="track 2 · FED" v="quiet" />
            <Receipt k="track 2 · IV" v="+18% vs 30d" warn />
            <Receipt k="track 2 · NVDA" v="earn AH" warn />
            <div style={{ borderTop: "1.5px solid var(--rule)", margin: "10px 0" }} />
            <Receipt k="conclusion" v={s.verdict.toLowerCase()} bold />
          </div>
        </div>
        {showTrack2 && <Track2A1 />}
      </div>
    </div>
  );
}

function Receipt({ k, v, hi, lo, warn, bold }) {
  const color = hi ? "var(--green)" : lo ? "var(--red)" : warn ? "var(--yellow)" : "var(--ink)";
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
      <span style={{ color: "var(--ink-soft)" }}>{k}</span>
      <span style={{ color, fontWeight: bold ? 700 : 500, textAlign: "right" }}>{v}</span>
    </div>
  );
}

function StatA1({ k, v }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 26, fontWeight: 700, marginTop: 2, lineHeight: 1 }}>{v}</div>
    </div>
  );
}

Object.assign(window, {
  A1_FullBleed, A1_TintedPanel, A1_SideStripe, A1_Billboard, A1_Split,
});

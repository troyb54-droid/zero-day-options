// W1-styled mobile + Track 2 conflict explorations.
// Reuses signalDataA1 from a1-variants.jsx.

// ─────────────────────────────────────────────
// W1 MOBILE — verdict band as the entire screen
// ─────────────────────────────────────────────
function W1Mobile({ signal = "green" }) {
  const s = signalDataA1(signal);
  return (
    <div className="wf" style={{ padding: 14 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", marginBottom: 8 }}>
        push · tapped · 14:08
      </div>
      <div className="phone" style={{ width: "100%", margin: 0, padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
        {/* meta */}
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
          {s.idx} · {s.drop} · {s.timeAgo}
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1, marginTop: -4 }}>{s.idx}</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: -8 }}>{s.ctx}</div>

        {/* verdict band */}
        <div style={{
          background: `var(--${signal}-bg)`,
          border: `2.5px solid var(--${signal})`,
          padding: "16px 14px",
        }}>
          <div className="mono" style={{ fontSize: 9, color: `var(--${signal})`, textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 700 }}>verdict</div>
          <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 0.95, letterSpacing: -1, marginTop: 4, color: `var(--${signal})` }}>{s.verdict}</div>
          <div style={{ fontSize: 12, color: "var(--ink)", marginTop: 8, lineHeight: 1.4, opacity: 0.85 }}>{s.subhead}</div>
        </div>

        {/* stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
          <MobMini k="win" v={`${s.winRate}%`} />
          <MobMini k="avg" v={`+${s.avgMag}%`} />
          <MobMini k="n" v={s.n} />
        </div>

        {/* track 2 strip — collapsed */}
        <div className="stroke-dash" style={{ padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>context</div>
          <div style={{ display: "flex", gap: 4 }}>
            <span className="dot dot-green" /><span className="dot dot-green" />
            <span className="dot dot-yellow" /><span className="dot dot-yellow" /><span className="dot dot-green" />
          </div>
          <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>2 watches ›</span>
        </div>

        {/* primary action */}
        <div className="stroke-thick" style={{ padding: "12px", textAlign: "center", background: "var(--ink)", color: "var(--paper)", fontWeight: 700, fontSize: 14 }}>
          {signal === "red" ? "skip · log →" : "stage 0DTE call →"}
        </div>

        {/* secondary */}
        <div style={{ display: "flex", justifyContent: "space-around", fontSize: 11 }}>
          <span className="mono" style={{ color: "var(--ink-soft)" }}>show why</span>
          <span className="mono" style={{ color: "var(--ink-soft)" }}>history</span>
          <span className="mono" style={{ color: "var(--ink-soft)" }}>snooze</span>
        </div>
      </div>
    </div>
  );
}

function MobMini({ k, v }) {
  return (
    <div className="stroke" style={{ padding: 6, textAlign: "center" }}>
      <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase" }}>{k}</div>
      <div style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.1 }}>{v}</div>
    </div>
  );
}

// ─────────────────────────────────────────────
// TRACK 2 CONFLICT — what does the verdict band look like
// when context disagrees with Track 1?
// Three sub-variants: warn-band / split-verdict / contested
// ─────────────────────────────────────────────

function T2_WarnBand({ showTrack2 = true }) {
  // Track 1 says GREEN. Track 2 says: FED speaking in 12 min.
  return (
    <div className="wf" style={{ padding: 24 }}>
      <T2TopBar tag="C1 · warn band — verdict + caution stripe" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            NASDAQ · -1.24% · 8 min ago
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>NASDAQ</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>tue · bull · IV elevated</div>

          {/* verdict block — green base */}
          <div style={{
            background: "var(--green-bg)",
            border: "2.5px solid var(--green)",
            padding: 28,
            margin: "20px 0 0",
            position: "relative",
          }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict · track 1</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: "var(--green)" }}>TAKE THE TRADE</div>
            <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, maxWidth: 520, lineHeight: 1.4, opacity: 0.85 }}>
              47 of 57 prior matches closed higher · entry window opens at 16:00.
            </div>
          </div>

          {/* warn stripe attached below */}
          <div style={{
            background: "var(--yellow-bg)",
            border: "2.5px solid var(--yellow)",
            borderTop: "none",
            padding: "14px 28px",
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}>
            <div style={{
              width: 28, height: 28, border: "2px solid var(--yellow)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: 16, color: "var(--yellow)",
            }}>!</div>
            <div style={{ flex: 1 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--yellow)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>track 2 · caution</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2, lineHeight: 1.3 }}>FED chair speaking 14:30 ET (in 22m). Could derail the bounce.</div>
            </div>
            <div className="stroke" style={{ padding: "6px 10px", fontSize: 12, background: "var(--paper)" }}>delay 30m</div>
          </div>

          <div style={{ display: "flex", gap: 28 }}>
            <T2Stat k="win" v="82%" />
            <T2Stat k="avg" v="+2.3%" />
            <T2Stat k="n" v="57" />
            <T2Stat k="last 5" v="4W / 1L" />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>stage anyway →</div>
            <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>wait for FED</div>
          </div>
        </div>
        {showTrack2 && <T2Sidebar fed="hot" />}
      </div>
    </div>
  );
}

function T2_SplitVerdict({ showTrack2 = true }) {
  // Two verdict blocks side by side: track 1 says green, track 2 says yellow.
  return (
    <div className="wf" style={{ padding: 24 }}>
      <T2TopBar tag="C2 · split verdict — track 1 vs track 2" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            NASDAQ · -1.24% · 8 min ago · tue · bull · IV ↑
          </div>

          {/* split verdict */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, margin: "20px 0", border: "2.5px solid var(--ink)" }}>
            <div style={{ background: "var(--green-bg)", borderRight: "2.5px solid var(--ink)", padding: 22 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>track 1 · pattern</div>
              <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -0.8, color: "var(--green)" }}>TAKE IT</div>
              <div style={{ fontSize: 13, color: "var(--ink)", marginTop: 10, lineHeight: 1.4, opacity: 0.85 }}>
                47/57 prior · +2.3% avg
              </div>
            </div>
            <div style={{ background: "var(--yellow-bg)", padding: 22 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--yellow)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>track 2 · context</div>
              <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -0.8, color: "var(--yellow)" }}>HOLD UP</div>
              <div style={{ fontSize: 13, color: "var(--ink)", marginTop: 10, lineHeight: 1.4, opacity: 0.85 }}>
                FED 14:30 · CPI tomorrow
              </div>
            </div>
          </div>

          {/* combined recommendation */}
          <div className="stroke-thick" style={{ padding: "14px 20px", background: "var(--paper-2)" }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>net recommendation</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, lineHeight: 1.1 }}>Half size · enter after 14:30 if Fed is uneventful.</div>
          </div>

          <div style={{ display: "flex", gap: 28, marginTop: 18 }}>
            <T2Stat k="win" v="82%" />
            <T2Stat k="avg" v="+2.3%" />
            <T2Stat k="n" v="57" />
            <T2Stat k="last 5" v="4W / 1L" />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 15, background: "var(--ink)", color: "var(--paper)" }}>stage half size →</div>
            <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>full size anyway</div>
            <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>wait</div>
          </div>
        </div>
        {showTrack2 && <T2Sidebar fed="hot" />}
      </div>
    </div>
  );
}

function T2_Contested({ showTrack2 = true }) {
  // Track 2 wins. Verdict band itself flips yellow despite Track 1 being green.
  return (
    <div className="wf" style={{ padding: 24 }}>
      <T2TopBar tag="C3 · contested — track 2 overrides track 1" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            NASDAQ · -1.24% · 8 min ago
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>NASDAQ</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>tue · bull · IV elevated</div>

          {/* yellow verdict band with strikethrough green underneath */}
          <div style={{
            background: "var(--yellow-bg)",
            border: "2.5px solid var(--yellow)",
            padding: 28,
            margin: "20px 0",
            position: "relative",
          }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--yellow)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict · contested</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: "var(--yellow)" }}>WAIT</div>

            {/* sub: what the model alone would have said */}
            <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 10, fontSize: 13, lineHeight: 1.4, color: "var(--ink-soft)" }}>
              <span className="mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em" }}>track 1 alone said</span>
              <span style={{ fontWeight: 700, color: "var(--green)", textDecoration: "line-through", textDecorationColor: "var(--ink-soft)", textDecorationThickness: 1 }}>TAKE THE TRADE</span>
            </div>
            <div style={{ fontSize: 14, color: "var(--ink)", marginTop: 10, maxWidth: 520, lineHeight: 1.45 }}>
              Pattern is strong, but FED chair speaks in 22 min and CPI prints tomorrow before open. Your override rule: <span className="mono" style={{ background: "var(--paper-2)", padding: "1px 6px" }}>no entry within 30m of macro event</span>.
            </div>
          </div>

          <div style={{ display: "flex", gap: 28 }}>
            <T2Stat k="win" v="82%" sub="cohort" />
            <T2Stat k="avg" v="+2.3%" sub="cohort" />
            <T2Stat k="next event" v="22m" sub="FED 14:30" />
            <T2Stat k="rule" v="30m" sub="your buffer" />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>wait & re-check at 14:35</div>
            <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>override rule, take it</div>
          </div>
        </div>
        {showTrack2 && <T2Sidebar fed="hot" />}
      </div>
    </div>
  );
}

// shared
function T2TopBar({ tag }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
        <div className="annotation mono" style={{ fontSize: 11 }}>{tag}</div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <span className="pill mono" style={{ fontSize: 11 }}>tue · 14:08 ET</span>
        <span className="pill pill-yellow mono" style={{ fontSize: 11 }}><span className="dot dot-yellow" /> FED 14:30</span>
      </div>
    </div>
  );
}

function T2Sidebar({ fed = "ok" }) {
  const rows = [
    { l: "FED", v: fed === "hot" ? "speaks 14:30" : "quiet", t: fed === "hot" ? "dot-red" : "dot-green" },
    { l: "CPI / NFP", v: "tom 8:30", t: "dot-yellow" },
    { l: "VIX vs 30d", v: "+18%", t: "dot-yellow" },
    { l: "earnings", v: "NVDA AH", t: "dot-yellow" },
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
      <div className="stroke-dash" style={{ padding: 8, marginTop: 4, fontSize: 10, lineHeight: 1.4, color: "var(--ink-soft)" }}>
        FED is hot — context informs the verdict above.
      </div>
    </div>
  );
}

function T2Stat({ k, v, sub }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 26, fontWeight: 700, marginTop: 2, lineHeight: 1 }}>{v}</div>
      {sub && <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

Object.assign(window, { W1Mobile, T2_WarnBand, T2_SplitVerdict, T2_Contested });

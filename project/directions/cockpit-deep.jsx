// Cockpit — deeper exploration
// Hero variants + stage trade flow + closed-trade review + learning loop

// ─────────────────────────────────────────────────────────────
// HERO VARIANT 1 — VERDICT FIRST (most extreme)
// Verdict is the loudest thing on screen. Numbers are subordinate.
// ─────────────────────────────────────────────────────────────
function CockpitHeroVerdict({ signal = "red", showTrack2 = true }) {
  const s = signalData(signal);
  return (
    <div className="wf" style={{ padding: 28 }}>
      <CockpitTopBar tag="A1 · verdict-first" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 220px" : "1fr", gap: 22 }}>
        <div className="sketch-box" style={{ padding: 0, position: "relative", minHeight: 480, overflow: "hidden" }}>
          {/* whole card is tinted by signal */}
          <div style={{ position: "absolute", inset: 0, background: `var(--${signal}-bg)`, opacity: 0.35, pointerEvents: "none" }} />
          <div style={{ position: "relative", padding: 32 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
              {s.idx} · {s.drop} · {s.timeAgo}
            </div>

            <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 0.95, marginTop: 18, letterSpacing: -2, color: `var(--${signal})` }}>
              {s.verdict}
            </div>
            <div style={{ fontSize: 18, color: "var(--ink-soft)", marginTop: 10, maxWidth: 540, lineHeight: 1.4 }}>
              {s.subhead}
            </div>

            <div className="rule" style={{ margin: "24px 0", opacity: 0.4 }} />

            {/* mini stat row */}
            <div style={{ display: "flex", gap: 28, alignItems: "baseline" }}>
              <Stat2 k="win rate" v={`${s.winRate}%`} />
              <Stat2 k="avg magnitude" v={`+${s.avgMag}%`} />
              <Stat2 k="cohort n" v={`${s.n}`} />
              <Stat2 k="last 5" v={s.last5} />
            </div>

            {/* action row */}
            <div style={{ display: "flex", gap: 10, marginTop: 26, alignItems: "center" }}>
              {signal === "red" ? (
                <>
                  <div className="stroke-thick" style={{ padding: "12px 24px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>skip · log it ↗</div>
                  <div className="stroke" style={{ padding: "12px 18px", fontSize: 14 }}>show why</div>
                  <div className="stroke-dash" style={{ padding: "12px 18px", fontSize: 13, color: "var(--ink-soft)" }}>override (size 0.25×)</div>
                </>
              ) : (
                <>
                  <div className="stroke-thick" style={{ padding: "12px 24px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>stage 0DTE call →</div>
                  <div className="stroke" style={{ padding: "12px 18px", fontSize: 14 }}>see history</div>
                  <div className="stroke-dash" style={{ padding: "12px 18px", fontSize: 13, color: "var(--ink-soft)" }}>defer · skip</div>
                </>
              )}
            </div>

            <div className="annotation" style={{ position: "absolute", top: 24, right: 32, fontSize: 12, transform: "rotate(2deg)", textAlign: "right" }}>
              ← bg color = signal.<br/>can read from across the room.
            </div>
          </div>
        </div>
        {showTrack2 && <Track2Sidebar />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// HERO VARIANT 2 — DIAL CLUSTER
// Verdict is normal weight. Three big dials carry the story.
// ─────────────────────────────────────────────────────────────
function CockpitHeroDials({ signal = "red", showTrack2 = true }) {
  const s = signalData(signal);
  return (
    <div className="wf" style={{ padding: 28 }}>
      <CockpitTopBar tag="A2 · dial-cluster" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 220px" : "1fr", gap: 22 }}>
        <div className="sketch-box" style={{ padding: 28 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
            <div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>signal · 1% drop</div>
              <div style={{ fontSize: 40, fontWeight: 700, marginTop: 4, lineHeight: 1 }}>
                {s.idx} <span style={{ color: "var(--ink-soft)", fontSize: 28 }}>{s.drop}</span>
              </div>
              <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>{s.ctx}</div>
            </div>
            <Pill signal={signal} big>{signal.toUpperCase()} · {s.verdict}</Pill>
          </div>

          {/* THREE BIG GAUGES */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginTop: 12 }}>
            <Gauge label="WIN RATE" value={s.winRate} max={100} unit="%" signal={signal} bands={[50,75]} note="75%+ ideal" />
            <Gauge label="AVG MAG" value={s.avgMag} max={3} unit="%" signal={signal} bands={[1,2]} note="incl. AH+PM" />
            <Gauge label="COHORT" value={s.n} max={100} unit="" signal={signal} bands={[30,50]} note={`n = ${s.n}`} />
          </div>

          <div className="rule-dash" style={{ margin: "20px 0 14px" }} />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{s.hist}</div>
            <div className="stroke-thick" style={{ padding: "10px 22px", fontWeight: 700, background: signal === "red" ? "var(--paper)" : "var(--ink)", color: signal === "red" ? "var(--ink)" : "var(--paper)" }}>
              {signal === "red" ? "skip ↗" : "stage trade →"}
            </div>
          </div>
        </div>
        {showTrack2 && <Track2Sidebar />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// HERO VARIANT 3 — NARRATIVE
// Reads like a sentence. "Today's setup is X because Y, so Z."
// ─────────────────────────────────────────────────────────────
function CockpitHeroNarrative({ signal = "red", showTrack2 = true }) {
  const s = signalData(signal);
  return (
    <div className="wf" style={{ padding: 28 }}>
      <CockpitTopBar tag="A3 · narrative" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 220px" : "1fr", gap: 22 }}>
        <div className="sketch-box" style={{ padding: 36, minHeight: 460, position: "relative" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            today's setup
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.35, fontWeight: 500, marginTop: 14, maxWidth: 720, letterSpacing: -0.3 }}>
            <span>{s.idx} dropped </span>
            <span style={{ color: "var(--red)", fontWeight: 700 }}>{s.drop}</span>
            <span> at {s.timeAgo} on a </span>
            <span style={{ borderBottom: "2px solid var(--rule)" }}>{s.ctx}</span>
            <span> day. Historically this exact combo bounces </span>
            <span style={{ background: `var(--${signal}-bg)`, color: `var(--${signal})`, padding: "0 6px", fontWeight: 700 }}>{s.winRate}%</span>
            <span> of the time, averaging </span>
            <span style={{ fontWeight: 700 }}>{s.avgMag}%</span>
            <span> by next close.</span>
          </div>

          <div className="rule-dash" style={{ margin: "24px 0" }} />

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
            <div style={{ flex: 1 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>so</div>
              <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4, color: `var(--${signal})` }}>
                {s.verdict.toLowerCase()}.
              </div>
              <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 8 }}>
                {s.hist}
              </div>
            </div>
            <Pill signal={signal} big>{signal.toUpperCase()}</Pill>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 28 }}>
            {signal === "red" ? (
              <>
                <div className="stroke-thick" style={{ padding: "10px 22px", fontWeight: 700, background: "var(--ink)", color: "var(--paper)" }}>skip · log ↗</div>
                <div className="stroke" style={{ padding: "10px 18px" }}>see why</div>
              </>
            ) : (
              <>
                <div className="stroke-thick" style={{ padding: "10px 22px", fontWeight: 700, background: "var(--ink)", color: "var(--paper)" }}>stage 0DTE call →</div>
                <div className="stroke" style={{ padding: "10px 18px" }}>defer</div>
              </>
            )}
          </div>

          <div className="annotation" style={{ position: "absolute", bottom: 30, right: 32, fontSize: 12, transform: "rotate(-3deg)", textAlign: "right", maxWidth: 160 }}>
            reads like a sentence.<br/>verdict at the bottom.
          </div>
        </div>
        {showTrack2 && <Track2Sidebar />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STAGE TRADE FLOW — the screen after "stage 0DTE call"
// ─────────────────────────────────────────────────────────────
function CockpitStage({ signal = "red" }) {
  const sig = signal === "red" ? "yellow" : signal; // can't stage on red, fall back to yellow
  const s = signalData(sig);
  const verdict = sig === "green" ? "TAKE THE TRADE" : "DECENT — SIZE DOWN";
  return (
    <div className="wf" style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>← back to cockpit</span>
        <div style={{ fontSize: 20, fontWeight: 700 }}>stage trade · {s.idx} 0DTE call</div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>tue · 14:08 ET · AH opens 16:00</span>
      </div>

      {/* W1 verdict band — carries forward from cockpit */}
      <div style={{
        background: `var(--${sig}-bg)`,
        border: `2.5px solid var(--${sig})`,
        padding: "14px 18px",
        marginBottom: 16,
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center",
        gap: 18,
      }}>
        <div>
          <div className="mono" style={{ fontSize: 10, color: `var(--${sig})`, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict carried forward</div>
          <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1, color: `var(--${sig})`, letterSpacing: -0.5, marginTop: 4 }}>{verdict}</div>
        </div>
        <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
          <MiniStat k="win" v={`${s.winRate}%`} />
          <MiniStat k="avg" v={`+${s.avgMag}%`} />
          <MiniStat k="n" v={s.n} />
        </div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textAlign: "right", maxWidth: 180, lineHeight: 1.4 }}>
          {sig === "green" ? "47 of 57 prior matches closed higher" : "edges thin · half size · pattern-learning"}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 18 }}>
        {/* LEFT — strike picker + sizing */}
        <div className="sketch-box" style={{ padding: 18 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>strike selection</div>
          <div style={{ fontSize: 14, marginTop: 6, color: "var(--ink-soft)" }}>
            recommended OTM <b>{sig === "yellow" ? "0.6" : "0.8"}%</b> based on cohort avg magnitude {s.avgMag}%
          </div>

          {/* strike ladder */}
          <div style={{ marginTop: 14, border: "1.5px solid var(--rule)" }}>
            {[
              { strike: "21,250", offset: "+0.4%", picked: false, dim: true },
              { strike: "21,300", offset: "+0.6%", picked: sig === "yellow" },
              { strike: "21,350", offset: "+0.8%", picked: sig === "green", recommended: true },
              { strike: "21,400", offset: "+1.0%", picked: false },
              { strike: "21,450", offset: "+1.2%", picked: false, dim: true },
            ].map((row, i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "auto 1fr 90px 70px 80px",
                padding: "10px 14px", alignItems: "center", gap: 12,
                borderBottom: i === 4 ? "none" : "1px dashed var(--ink-ghost)",
                background: row.picked ? "var(--paper-2)" : "transparent",
                opacity: row.dim ? 0.45 : 1,
              }}>
                <input type="radio" checked={row.picked} readOnly style={{ accentColor: "currentColor" }} />
                <div className="mono" style={{ fontSize: 14, fontWeight: row.picked ? 700 : 400 }}>{row.strike} <span style={{ color: "var(--ink-soft)", fontWeight: 400 }}>· call</span></div>
                <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>OTM {row.offset}</div>
                <div className="mono" style={{ fontSize: 12 }}>$2.{40 - i * 8}</div>
                {row.recommended && <span className="pill mono" style={{ fontSize: 10, padding: "0 6px" }}>rec</span>}
              </div>
            ))}
          </div>

          <div className="rule-dash" style={{ margin: "16px 0" }} />

          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>position sizing</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 8 }}>
            <div className="stroke" style={{ padding: 10 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>contracts</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>4</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>≈ $920 total</div>
            </div>
            <div className="stroke" style={{ padding: 10 }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>vs base size</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>1.0×</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>learning phase · no scale-up</div>
            </div>
          </div>
        </div>

        {/* RIGHT — exit rules + entry window */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="sketch-box" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>entry window</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <div className="stroke" style={{ padding: "6px 10px", flex: 1, textAlign: "center", background: "var(--paper-2)", fontWeight: 600, fontSize: 13 }}>after-hours · today</div>
              <div className="stroke-dash" style={{ padding: "6px 10px", flex: 1, textAlign: "center", color: "var(--ink-soft)", fontSize: 13 }}>pre-market · tomorrow</div>
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 6 }}>opens 16:00 ET (1h 52m)</div>
          </div>

          <div className="sketch-box" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>exit rules</div>
            <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }}>
              <Rule k="TP1" v="+50% gain" sub={`fits ${sig} · medium magnitude`} active={sig === "yellow"} />
              <Rule k="TP2" v="+100% gain" sub="if magnitude > 2%" active={sig === "green"} />
              <Rule k="STOP" v="market close" sub="if not profitable, exit at 15:55" active />
            </div>
          </div>

          <div className="stroke-thick" style={{ padding: 16, background: "var(--ink)", color: "var(--paper)" }}>
            <div className="mono" style={{ fontSize: 10, opacity: 0.7, textTransform: "uppercase" }}>review & confirm</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>4 × NDX 21,3{sig === "yellow" ? "00" : "50"}c · 0DTE</div>
            <div className="mono" style={{ fontSize: 11, opacity: 0.85, marginTop: 4 }}>≈ $920 · TP +50/100% · stop @ close</div>
            <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
              <span style={{ flex: 1, padding: "8px 12px", textAlign: "center", border: "1.5px solid var(--paper)", fontSize: 13, fontWeight: 700 }}>send to broker →</span>
              <span style={{ padding: "8px 14px", textAlign: "center", border: "1.5px dashed var(--paper)", fontSize: 13, opacity: 0.7 }}>cancel</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ k, v }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 20, fontWeight: 700, marginTop: 2, lineHeight: 1 }}>{v}</div>
    </div>
  );
}

function Rule({ k, v, sub, active }) {
  return (
    <div className={active ? "stroke" : "stroke-dash"} style={{ padding: "8px 10px", display: "grid", gridTemplateColumns: "60px 1fr auto", gap: 10, alignItems: "center", opacity: active ? 1 : 0.55 }}>
      <span className="mono" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>{k}</span>
      <span style={{ fontWeight: 600 }}>{v}</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textAlign: "right" }}>{sub}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CLOSED TRADE / LEARNING LOOP
// After a trade closes — what happened, what does it teach?
// ─────────────────────────────────────────────────────────────
function CockpitClosed() {
  return (
    <div className="wf" style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>← back to cockpit</span>
        <div style={{ fontSize: 20, fontWeight: 700 }}>closed · NDX 0DTE call</div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>tue · entered AH 16:04 · exited 11:42 next day</span>
      </div>

      {/* W1 verdict band — outcome reframed as a verdict */}
      <div style={{
        background: "var(--green-bg)",
        border: "2.5px solid var(--green)",
        padding: "14px 18px",
        marginBottom: 16,
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center",
        gap: 18,
      }}>
        <div>
          <div className="mono" style={{ fontSize: 10, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>outcome</div>
          <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1, color: "var(--green)", letterSpacing: -0.5, marginTop: 4 }}>WIN · +73%</div>
        </div>
        <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
          <MiniStat k="entry" v="$2.32" />
          <MiniStat k="exit" v="$4.01" />
          <MiniStat k="held" v="19h 38m" />
        </div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textAlign: "right", maxWidth: 180, lineHeight: 1.4 }}>
          predicted band held · TP1 hit at 11:42
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 18 }}>
        {/* OUTCOME CHART */}
        <div className="sketch-box" style={{ padding: 16 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
            predicted vs actual · NDX 30-min bars
          </div>
          <div className="placeholder" style={{ height: 220, position: "relative" }}>
            <svg width="90%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, padding: "10%" }}>
              {/* predicted band */}
              <path d="M0 130 Q 80 90, 160 100 T 320 80 L 400 70 L 400 110 Q 320 120, 240 130 T 80 150 L 0 160 Z" fill="var(--green-bg)" stroke="var(--green)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
              {/* actual line */}
              <path d="M0 145 L 40 160 L 80 130 L 120 110 L 160 95 L 200 70 L 240 60 L 280 75 L 320 65 L 360 50 L 400 55" stroke="var(--ink)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              {/* entry/exit dots */}
              <circle cx="20" cy="148" r="4" fill="var(--ink)" />
              <circle cx="360" cy="50" r="5" fill="var(--green)" stroke="var(--ink)" strokeWidth="1.5" />
              <text x="22" y="165" fontSize="10" fontFamily="monospace" fill="var(--ink-soft)">entry</text>
              <text x="335" y="42" fontSize="10" fontFamily="monospace" fill="var(--ink-soft)">TP1 hit</text>
            </svg>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 10, fontSize: 11 }} className="mono">
            <span style={{ color: "var(--ink-soft)" }}>—— actual</span>
            <span style={{ color: "var(--green)" }}>┄┄ predicted band</span>
          </div>
        </div>

        {/* COMPARE */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="stroke" style={{ padding: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>predicted vs actual</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
              <Compare k="bounce" pred="yes" actual="yes" hit />
              <Compare k="magnitude" pred="+2.3%" actual="+2.7%" hit />
              <Compare k="time to peak" pred="11:30" actual="11:42" hit />
            </div>
          </div>

          <div className="stroke-dash" style={{ padding: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>learning loop · what this updates</div>
            <ul style={{ margin: "6px 0 0", paddingLeft: 18, fontSize: 13, lineHeight: 1.5 }}>
              <li>tue + bull + IV↑ cohort: <span className="mono">82% → 82.4%</span> (n: 57 → 58)</li>
              <li>magnitude estimate: <span className="mono">+2.30% → +2.31%</span></li>
              <li>track 2 confidence: NVDA AH did not derail — <i>noted</i></li>
            </ul>
          </div>

          <div className="stroke" style={{ padding: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>note to self</div>
            <div style={{ marginTop: 6, fontSize: 14, fontFamily: "Kalam, cursive", lineHeight: 1.4 }}>
              Pattern held. AH window opened slightly red (-0.2%) before reversal — don't panic if first 30min is red.
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginTop: 14 }}>
        <Stat3 k="trades 30d" v="15" sub="11W / 4L" />
        <Stat3 k="hit rate" v="73%" sub="vs 64% baseline" />
        <Stat3 k="avg ret" v="+1.8%" sub="incl. losses" />
        <Stat3 k="green precision" v="86%" sub="of green setups won" />
      </div>
    </div>
  );
}

function Compare({ k, pred, actual, hit }) {
  return (
    <div style={{ borderLeft: `2px solid var(--${hit ? "green" : "red"})`, paddingLeft: 8 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>{k}</div>
      <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>pred {pred}</div>
      <div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>act {actual} {hit ? "✓" : "✗"}</div>
    </div>
  );
}

function Stat3({ k, v, sub }) {
  return (
    <div className="stroke" style={{ padding: 10 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>{k}</div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>{v}</div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>{sub}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SHARED PIECES
// ─────────────────────────────────────────────────────────────
function CockpitTopBar({ tag }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
        <div className="annotation mono" style={{ fontSize: 11 }}>{tag}</div>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <span className="pill mono" style={{ fontSize: 11 }}>tue · 14:08 ET</span>
        <span className="pill mono" style={{ fontSize: 11 }}>AH window opens 16:00</span>
      </div>
    </div>
  );
}

function Pill({ signal, big, children }) {
  const cls = signal === "green" ? "pill-green" : signal === "yellow" ? "pill-yellow" : "pill-red";
  const dot = signal === "green" ? "dot-green" : signal === "yellow" ? "dot-yellow" : "dot-red";
  return (
    <span className={`pill ${cls}`} style={{ fontSize: big ? 16 : 13, fontWeight: 700, padding: big ? "6px 16px" : undefined }}>
      <span className={`dot ${dot}`} /> {children}
    </span>
  );
}

function Stat2({ k, v }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 28, fontWeight: 700, marginTop: 2, lineHeight: 1 }}>{v}</div>
    </div>
  );
}

function Track2Sidebar() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>track 2 · context</div>
      <Ctx label="FED" value="quiet" tone="ok" />
      <Ctx label="CPI / NFP" value="none today" tone="ok" />
      <Ctx label="VIX vs 30d" value="+18%" tone="warn" />
      <Ctx label="earnings" value="NVDA AH" tone="warn" />
      <Ctx label="news flag" value="—" tone="ok" />
      <div className="stroke-dash" style={{ padding: 10, marginTop: 6, fontSize: 12, lineHeight: 1.4 }}>
        <span className="mono" style={{ fontSize: 10, textTransform: "uppercase", color: "var(--ink-soft)" }}>read me</span><br/>
        context informs · does not override.
      </div>
    </div>
  );
}

function Ctx({ label, value, tone }) {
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

// ─────────────────────────────────────────────────────────────
// GAUGE — bar with threshold bands
// ─────────────────────────────────────────────────────────────
function Gauge({ label, value, max, unit, signal, bands, note }) {
  const pct = Math.min(100, (value / max) * 100);
  const color = signal === "green" ? "var(--green)" : signal === "yellow" ? "var(--yellow)" : "var(--red)";
  return (
    <div className="stroke" style={{ padding: 12 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</div>
      <div style={{ fontSize: 36, fontWeight: 700, marginTop: 4, lineHeight: 1 }}>{value}{unit}</div>

      <div style={{ position: "relative", height: 14, background: "var(--paper-2)", border: "1.5px solid var(--rule)", marginTop: 10 }}>
        {/* threshold ticks */}
        {bands.map((b, i) => (
          <div key={i} style={{ position: "absolute", top: -3, bottom: -3, left: `${(b / max) * 100}%`, width: 1.5, background: "var(--rule)" }} />
        ))}
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: `${pct}%`, background: color }} />
      </div>

      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 6 }}>{note}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────
function signalData(signal) {
  if (signal === "green") return {
    idx: "NASDAQ", drop: "-1.24%", timeAgo: "8 min ago",
    ctx: "tue · bull · IV elevated",
    winRate: 82, avgMag: 2.3, n: 57, last5: "4W / 1L",
    verdict: "TAKE THE TRADE",
    subhead: "Strong cohort · 47 of 57 prior matches closed higher · entry window opens at 16:00.",
    hist: "47 of 57 prior matches closed higher",
  };
  if (signal === "yellow") return {
    idx: "S&P 500", drop: "-1.08%", timeAgo: "26 min ago",
    ctx: "wed · bull · IV normal",
    winRate: 64, avgMag: 1.5, n: 44, last5: "3W / 2L",
    verdict: "DECENT — SIZE DOWN",
    subhead: "Edges exist but thin · consider half size or tighter TP · good for learning the pattern.",
    hist: "28 of 44 prior matches closed higher",
  };
  return {
    idx: "RUSSELL 2K", drop: "-1.42%", timeAgo: "2 min ago",
    ctx: "fri · bear · IV crushed",
    winRate: 41, avgMag: 0.8, n: 29, last5: "1W / 4L",
    verdict: "SKIP IT",
    subhead: "Cohort underperforms · friday in a downtrend with crushed IV is the worst combo on record.",
    hist: "12 of 29 prior matches closed higher",
  };
}

Object.assign(window, {
  CockpitHeroVerdict, CockpitHeroDials, CockpitHeroNarrative,
  CockpitStage, CockpitClosed,
});

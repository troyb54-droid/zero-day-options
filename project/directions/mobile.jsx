// Mobile · cockpit + watching + notifications
// Translates verdict-band DNA to phone width.
// Same wireframe aesthetic, in iOS device frames.

// ─────────────────────────────────────────────────
// shared mobile chrome — typewriter status bar
// ─────────────────────────────────────────────────
function MTopChrome({ tag, dark }) {
  const ink = dark ? "rgba(255,255,255,0.95)" : "var(--ink)";
  const soft = dark ? "rgba(255,255,255,0.55)" : "var(--ink-soft)";
  return (
    <div style={{ padding: "16px 18px 12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1.5px solid " + (dark ? "rgba(255,255,255,0.12)" : "var(--rule)") }}>
      <div className="mono" style={{ fontSize: 11, color: ink, fontWeight: 700, letterSpacing: "0.05em" }}>0DTE</div>
      <div className="mono" style={{ fontSize: 9, color: soft, textTransform: "uppercase", letterSpacing: "0.12em" }}>{tag}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────
// M1 · MOBILE COCKPIT · GREEN — the morning verdict on glass
// ─────────────────────────────────────────────────
function Mobile_Cockpit_Green() {
  return (
    <IOSDevice width={402} height={874}>
      <div className="wf" style={{ height: "100%", display: "flex", flexDirection: "column", paddingTop: 56, background: "var(--paper)", overflow: "hidden" }}>
        <MTopChrome tag="tue · 09:35 ET" />

        <div style={{ padding: "20px 18px", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            NASDAQ · today
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4, lineHeight: 1, letterSpacing: -0.4 }}>NASDAQ</div>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 3 }}>tue · bull · IV elevated</div>

          {/* verdict band — full bleed of content area */}
          <div style={{
            background: "var(--green-bg)", border: "2.5px solid var(--green)",
            padding: "20px 18px", marginTop: 16,
          }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 38, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -0.8, color: "var(--green)" }}>
              TAKE THE<br />TRADE
            </div>
            <div style={{ fontSize: 13, color: "var(--ink)", marginTop: 10, lineHeight: 1.4, opacity: 0.85 }}>
              47 of 57 prior matches closed higher.
            </div>
          </div>

          {/* stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginTop: 14 }}>
            <MStat k="win" v="82%" />
            <MStat k="avg" v="+2.3%" />
            <MStat k="n" v="57" />
            <MStat k="last 5" v="4W/1L" />
          </div>

          {/* primary action */}
          <button className="stroke-thick" style={{
            marginTop: 16, padding: "14px 22px", fontSize: 14, fontWeight: 700,
            background: "var(--ink)", color: "var(--paper)",
            border: "2px solid var(--ink)", cursor: "pointer", width: "100%",
            fontFamily: '"JetBrains Mono", monospace', letterSpacing: "0.05em",
          }}>
            stage 0DTE call →
          </button>

          {/* secondary — entry window */}
          <div style={{ marginTop: 14, padding: "10px 12px", border: "1.5px solid var(--rule)", background: "var(--paper-2)" }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>entry window</div>
            <div className="mono" style={{ fontSize: 12, fontWeight: 700, marginTop: 2 }}>09:35 → 10:15 ET</div>
            <div style={{ position: "relative", height: 4, background: "var(--paper)", border: "1px solid var(--rule)", marginTop: 8 }}>
              <div style={{ position: "absolute", inset: 0, width: "12%", background: "var(--green)" }} />
            </div>
          </div>

          <div style={{ marginTop: "auto", paddingTop: 12 }}>
            <button className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", background: "transparent", border: "none", cursor: "pointer", fontFamily: '"JetBrains Mono", monospace' }}>
              history · explain · settings
            </button>
          </div>
        </div>
      </div>
    </IOSDevice>
  );
}

// ─────────────────────────────────────────────────
// M2 · MOBILE COCKPIT · WATCHING — calmer state
// ─────────────────────────────────────────────────
function Mobile_Cockpit_Watching() {
  return (
    <IOSDevice width={402} height={874}>
      <div className="wf" style={{ height: "100%", display: "flex", flexDirection: "column", paddingTop: 56, background: "var(--paper)", overflow: "hidden" }}>
        <MTopChrome tag="tue · 14:08 ET" />

        <div style={{ padding: "20px 18px", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            no qualifying signal · 1 watch active
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4, lineHeight: 1, color: "var(--ink-soft)", letterSpacing: -0.4 }}>NO SETUP</div>

          {/* neutral verdict */}
          <div style={{
            background: "var(--paper-2)", border: "2.5px dashed var(--rule)",
            padding: "20px 18px", marginTop: 14,
          }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 38, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -0.8, color: "var(--ink)" }}>
              SIT IT<br />OUT
            </div>
            <div style={{ fontSize: 13, color: "var(--ink)", marginTop: 10, lineHeight: 1.4, opacity: 0.85 }}>
              nothing qualifies — but NASDAQ is 0.34% from threshold.
            </div>
          </div>

          {/* watch stripe */}
          <div style={{
            background: "var(--ink)", color: "var(--paper)",
            padding: "12px 14px", display: "flex", alignItems: "center", gap: 10,
          }}>
            <div style={{
              width: 22, height: 22, border: "2px solid var(--paper)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: 11, flexShrink: 0,
            }}>◔</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="mono" style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700, opacity: 0.7 }}>watching</div>
              <div className="mono" style={{ fontSize: 11, fontWeight: 600, marginTop: 1 }}>NDX -0.66% · 0.34% to go</div>
            </div>
          </div>

          {/* threshold rail */}
          <div style={{ marginTop: 18 }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>distance to threshold</div>
            <div style={{ position: "relative", height: 14, background: "var(--paper-2)", border: "1.5px solid var(--rule)" }}>
              <div style={{ position: "absolute", inset: 0, width: "66%", background: "var(--ink)" }} />
              <div style={{ position: "absolute", top: -4, bottom: -4, right: -1, width: 3, background: "var(--green)" }} />
            </div>
            <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              <span>-0.66%</span>
              <span>-1.00%</span>
            </div>
          </div>

          {/* index list */}
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 18, marginBottom: 8 }}>
            today's indexes
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <MIdxRow idx="NASDAQ" v="-0.66%" pct={66} watch />
            <MIdxRow idx="S&P 500" v="-0.18%" pct={18} />
            <MIdxRow idx="RUSSELL" v="-0.52%" pct={52} />
          </div>

          <div style={{ marginTop: "auto", paddingTop: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textAlign: "center" }}>
              auto-stages call if NDX hits −1.0% before 15:30
            </div>
          </div>
        </div>
      </div>
    </IOSDevice>
  );
}

function MIdxRow({ idx, v, pct, watch }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 10px", border: "1.5px solid " + (watch ? "var(--ink)" : "var(--rule)"), background: watch ? "var(--paper-2)" : "var(--paper)" }}>
      {watch && <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>◔</span>}
      <span style={{ fontSize: 12, fontWeight: 600, flex: 1 }}>{idx}</span>
      <div style={{ position: "relative", width: 90, height: 4, background: "var(--paper)", border: "1px solid var(--rule)" }}>
        <div style={{ position: "absolute", inset: 0, width: `${pct}%`, background: "var(--ink)" }} />
      </div>
      <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-soft)", minWidth: 50, textAlign: "right" }}>{v}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────
// M3 · MOBILE COCKPIT · RED — sit it out
// ─────────────────────────────────────────────────
function Mobile_Cockpit_Red() {
  return (
    <IOSDevice width={402} height={874}>
      <div className="wf" style={{ height: "100%", display: "flex", flexDirection: "column", paddingTop: 56, background: "var(--paper)", overflow: "hidden" }}>
        <MTopChrome tag="fri · 09:35 ET" />

        <div style={{ padding: "20px 18px", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            S&P 500 · today
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4, lineHeight: 1, letterSpacing: -0.4 }}>S&P 500</div>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 3 }}>fri · bear · IV crushed</div>

          <div style={{
            background: "var(--red-bg)", border: "2.5px solid var(--red)",
            padding: "20px 18px", marginTop: 16,
          }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--red)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 38, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -0.8, color: "var(--red)" }}>
              SKIP IT
            </div>
            <div style={{ fontSize: 13, color: "var(--ink)", marginTop: 10, lineHeight: 1.4, opacity: 0.85 }}>
              4 of 19 prior matches closed higher. friday + crushed IV.
            </div>
          </div>

          <div style={{ marginTop: 14, padding: "12px 14px", border: "1.5px solid var(--rule)", background: "var(--paper-2)" }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>why</div>
            <ul style={{ listStyle: "none", padding: 0, margin: "6px 0 0 0", fontSize: 12, color: "var(--ink)" }}>
              <li style={{ paddingLeft: 14, position: "relative", marginTop: 4 }}>
                <span style={{ position: "absolute", left: 0, color: "var(--red)" }}>·</span>
                friday weekend-effect: -8pt
              </li>
              <li style={{ paddingLeft: 14, position: "relative", marginTop: 4 }}>
                <span style={{ position: "absolute", left: 0, color: "var(--red)" }}>·</span>
                IV crushed below 12: -11pt
              </li>
              <li style={{ paddingLeft: 14, position: "relative", marginTop: 4 }}>
                <span style={{ position: "absolute", left: 0, color: "var(--red)" }}>·</span>
                no momentum confirmation
              </li>
            </ul>
          </div>

          <div style={{ marginTop: "auto", paddingTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <button className="mono" style={{ fontSize: 12, padding: "10px 14px", border: "1.5px solid var(--rule)", background: "var(--paper)", cursor: "pointer", fontFamily: '"JetBrains Mono", monospace', textAlign: "center" }}>
              log skip · move on
            </button>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textAlign: "center" }}>
              next verdict tomorrow at 09:35 ET
            </div>
          </div>
        </div>
      </div>
    </IOSDevice>
  );
}

function MStat({ k, v }) {
  return (
    <div style={{ padding: "8px 10px", border: "1.5px solid var(--rule)" }}>
      <div className="mono" style={{ fontSize: 8, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div className="mono" style={{ fontSize: 14, fontWeight: 700, marginTop: 1 }}>{v}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────
// M4 · LOCK SCREEN NOTIFICATIONS — three states
// ─────────────────────────────────────────────────
function Mobile_Notifications() {
  return (
    <IOSDevice width={402} height={874} dark>
      {/* fake lock-screen wallpaper — soft gradient on ink */}
      <div style={{
        height: "100%",
        background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)",
        paddingTop: 56,
        display: "flex", flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* time */}
        <div style={{ textAlign: "center", padding: "30px 0 24px 0" }}>
          <div style={{ fontSize: 78, fontWeight: 200, color: "#fff", letterSpacing: -3, lineHeight: 1, fontFamily: "system-ui, -apple-system, sans-serif" }}>
            14:08
          </div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>Tuesday, April 29</div>
        </div>

        {/* stack of notifications */}
        <div style={{ padding: "0 12px", display: "flex", flexDirection: "column", gap: 8 }}>
          <NotifCard
            time="now"
            kind="watch-cross"
            title="NASDAQ crossed −1.0%"
            body="new verdict ready · TAKE THE TRADE · 82% cohort win"
            badge="◆"
          />
          <NotifCard
            time="9:35 AM"
            kind="morning"
            title="morning verdict ready"
            body="NDX · TAKE THE TRADE · 47/57 priors closed up"
            badge="●"
          />
          <NotifCard
            time="yesterday"
            kind="closed"
            title="trade closed: +73%"
            body="TP1 hit at 11:14 · added to journal"
            badge="✓"
            muted
          />
        </div>

        <div style={{ marginTop: "auto", padding: "0 0 80px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ width: 36, height: 36, border: "1px solid rgba(255,255,255,0.4)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.7)", fontSize: 16 }}>◐</div>
          <div className="mono" style={{ fontSize: 9, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.15em" }}>
            0DTE · watching markets
          </div>
        </div>
      </div>
    </IOSDevice>
  );
}

function NotifCard({ time, kind, title, body, badge, muted }) {
  // glass-y card on dark wallpaper, but rendered with our typewriter aesthetic
  const accentColor = kind === "watch-cross" ? "var(--green)" :
                      kind === "morning" ? "rgba(255,255,255,0.95)" :
                      "rgba(255,255,255,0.6)";
  return (
    <div style={{
      background: muted ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.16)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      border: kind === "watch-cross" ? "1.5px solid var(--green)" : "1px solid rgba(255,255,255,0.18)",
      padding: "12px 14px",
      borderRadius: 16,
      display: "flex", gap: 10, alignItems: "flex-start",
      opacity: muted ? 0.7 : 1,
    }}>
      <div style={{
        width: 30, height: 30, flexShrink: 0,
        background: kind === "watch-cross" ? "var(--green)" : "rgba(255,255,255,0.15)",
        color: kind === "watch-cross" ? "#000" : "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        borderRadius: 8,
        fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: 14,
      }}>{badge}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: accentColor, fontFamily: '"JetBrains Mono", monospace', letterSpacing: "0.02em" }}>0DTE</span>
          <span className="mono" style={{ fontSize: 10, color: "rgba(255,255,255,0.55)" }}>{time}</span>
        </div>
        <div style={{ fontSize: 13, color: "#fff", marginTop: 3, fontWeight: 600, lineHeight: 1.3 }}>
          {title}
        </div>
        <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 3, lineHeight: 1.35 }}>
          {body}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────
// M5 · NOTIFICATION DETAIL — tapped state
// ─────────────────────────────────────────────────
function Mobile_NotifDetail() {
  return (
    <IOSDevice width={402} height={874}>
      <div className="wf" style={{ height: "100%", display: "flex", flexDirection: "column", paddingTop: 56, background: "var(--paper)", overflow: "hidden" }}>
        <div style={{ padding: "16px 18px 12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1.5px solid var(--rule)" }}>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>← lock</span>
          <span className="mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.05em" }}>0DTE</span>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>14:08</span>
        </div>

        <div style={{ padding: "16px 18px", flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>
            ◔ watch crossed · just now
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, lineHeight: 1.15 }}>
            NASDAQ crossed −1.0%
          </div>

          <div style={{
            background: "var(--green-bg)", border: "2.5px solid var(--green)",
            padding: "18px 16px", marginTop: 14,
          }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict · just resolved</div>
            <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -0.6, color: "var(--green)" }}>
              TAKE THE<br />TRADE
            </div>
            <div style={{ fontSize: 12, color: "var(--ink)", marginTop: 10, lineHeight: 1.4, opacity: 0.85 }}>
              47 of 57 prior matches closed higher · entry window opens 16:00.
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginTop: 12 }}>
            <MStat k="win" v="82%" />
            <MStat k="avg" v="+2.3%" />
            <MStat k="n" v="57" />
          </div>

          {/* mini equity */}
          <div style={{ padding: "12px 14px", border: "1.5px solid var(--rule)", marginTop: 12, background: "var(--paper-2)" }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>your similar trades</div>
            <div className="mono" style={{ fontSize: 11, marginTop: 4, color: "var(--ink)" }}>last 5: 4W / 1L · +1.9% avg</div>
          </div>

          <div style={{ marginTop: "auto", paddingTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <button className="stroke-thick" style={{
              padding: "14px 22px", fontSize: 14, fontWeight: 700,
              background: "var(--ink)", color: "var(--paper)",
              border: "2px solid var(--ink)", cursor: "pointer",
              fontFamily: '"JetBrains Mono", monospace', letterSpacing: "0.05em",
            }}>
              stage 0DTE call →
            </button>
            <button className="mono" style={{
              fontSize: 12, padding: "10px 14px",
              border: "1.5px solid var(--rule)", background: "var(--paper)", cursor: "pointer",
              fontFamily: '"JetBrains Mono", monospace',
            }}>
              snooze · log as observed
            </button>
          </div>
        </div>
      </div>
    </IOSDevice>
  );
}

Object.assign(window, {
  Mobile_Cockpit_Green, Mobile_Cockpit_Watching, Mobile_Cockpit_Red,
  Mobile_Notifications, Mobile_NotifDetail,
});

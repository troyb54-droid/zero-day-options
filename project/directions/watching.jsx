// E2 wired in: "watching" mode + crossover transition.
// W1 canonical cockpit gains a 4th state (red/yellow/green/watching).
// Plus a tiny animated transition showing watching → ready.

// ─────────────────────────────────────────────
// W1 · canonical · watching mode
// (verdict band = neutral dashed, with attached "watching" stripe in ink)
// ─────────────────────────────────────────────
function V2_Watching({ showTrack2 = true, threshold = -1.0, current = -0.66, accelerating = true }) {
  const gap = (threshold - current).toFixed(2); // negative number: how much further drop needed
  const gapAbs = Math.abs(gap);
  const pct = Math.min(100, Math.max(0, (current / threshold) * 100));
  return (
    <div className="wf" style={{ padding: 24 }}>
      <V2WatchTopBar accelerating={accelerating} />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            no qualifying signal · 1 watch active · tue 14:08 ET
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1, color: "var(--ink-soft)" }}>NASDAQ</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>tue · sideways · IV normal</div>

          {/* neutral verdict block */}
          <div style={{
            background: "var(--paper-2)",
            border: "2.5px dashed var(--rule)",
            padding: 28,
            marginTop: 20,
            marginBottom: 0,
          }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: "var(--ink)" }}>SIT IT OUT</div>
            <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, maxWidth: 520, lineHeight: 1.4, opacity: 0.85 }}>
              Nothing qualifies — but NASDAQ is {gapAbs}% from threshold {accelerating ? "and accelerating" : ""}.
            </div>
          </div>

          {/* watching stripe — ink fill */}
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
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2, lineHeight: 1.3 }}>
                {Math.abs(current).toFixed(2)}% · {gapAbs}% from threshold · alert if it crosses.
              </div>
            </div>
            <div style={{ padding: "5px 10px", fontSize: 11, border: "1.5px solid var(--paper)", background: "transparent", whiteSpace: "nowrap", fontFamily: '"JetBrains Mono", monospace' }}>alert me</div>
          </div>

          {/* threshold rail */}
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>distance to threshold</div>
          <div style={{ position: "relative", height: 18, background: "var(--paper-2)", border: "1.5px solid var(--rule)" }}>
            <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: `${pct}%`, background: "var(--ink)" }} />
            <div style={{ position: "absolute", top: -4, bottom: -4, right: -1, width: 3, background: "var(--green)" }} />
            <div style={{ position: "absolute", top: -16, right: -2, fontSize: 10, fontFamily: '"JetBrains Mono", monospace', color: "var(--green)" }}>{threshold}%</div>
            <div style={{ position: "absolute", top: -16, left: `${pct}%`, transform: "translateX(-50%)", fontSize: 10, fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>{current}%</div>
          </div>

          <div style={{ display: "flex", gap: 28, marginTop: 24 }}>
            <V2Stat k="if it crosses" v="green" />
            <V2Stat k="cohort win" v="82%" />
            <V2Stat k="auto-stage" v="ON" />
            <V2Stat k="alert by" v="15:30" />
          </div>
        </div>
        {showTrack2 && <V2Track2 hot={false} />}
      </div>
    </div>
  );
}

function V2WatchTopBar({ accelerating }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
        <div className="annotation mono" style={{ fontSize: 11 }}>W1 · watching · 1 active</div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <span className="pill mono" style={{ fontSize: 11 }}>tue · 14:08 ET</span>
        <span className="pill mono" style={{ fontSize: 11, background: "var(--ink)", color: "var(--paper)" }}>
          ◔ NDX -0.66% {accelerating ? "↓" : "·"}
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CROSSOVER · the moment threshold is hit
// Animated step-frames so the canvas can show motion as a sequence.
// ─────────────────────────────────────────────
function V2_Crossover({ showTrack2 = true, frame = "auto" }) {
  // frames: 0 = at threshold (countdown), 1 = crossing (flash), 2 = ready (verdict appears)
  const [auto, setAuto] = React.useState(0);
  React.useEffect(() => {
    if (frame !== "auto") return;
    const id = setInterval(() => setAuto((f) => (f + 1) % 3), 1700);
    return () => clearInterval(id);
  }, [frame]);
  const f = frame === "auto" ? auto : Number(frame);

  return (
    <div className="wf" style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
          <div className="annotation mono" style={{ fontSize: 11 }}>watching → ready · live transition</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="pill mono" style={{
              fontSize: 10, padding: "3px 9px",
              background: f === i ? "var(--ink)" : "var(--paper)",
              color: f === i ? "var(--paper)" : "var(--ink-soft)",
              border: "1.5px solid var(--rule)",
            }}>{["t-0", "t+0.4s", "t+1.2s"][i]}</div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480, position: "relative", overflow: "hidden" }}>
          <CrossoverFrame frame={f} />
        </div>
        {showTrack2 && <V2Track2 hot={false} />}
      </div>

      <div className="annotation mono" style={{ fontSize: 11, marginTop: 10, color: "var(--ink-soft)" }}>
        ↑ auto-loops · the index ticks down past −1.0% · neutral band morphs through a brief flash, then resolves to green verdict.
      </div>
    </div>
  );
}

function CrossoverFrame({ frame }) {
  // Three frame snapshots
  if (frame === 0) {
    // Approaching — dashed neutral, small countdown
    return (
      <>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
          NASDAQ · approaching threshold · -0.97%
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1, color: "var(--ink-soft)" }}>NASDAQ</div>
        <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>tue · bull · IV elevated</div>

        <div style={{
          background: "var(--paper-2)",
          border: "2.5px dashed var(--rule)",
          padding: 28, margin: "20px 0 0",
          transition: "all 400ms ease",
        }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: "var(--ink)" }}>ALMOST</div>
          <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, lineHeight: 1.4, opacity: 0.85 }}>
            0.03% from threshold. Hold for crossover.
          </div>
        </div>

        <CrossoverRail value={-0.97} />
      </>
    );
  }
  if (frame === 1) {
    // Crossing — flash. Black band, white text. Brief.
    return (
      <>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
          NASDAQ · crossed · -1.02%
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>NASDAQ</div>
        <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>tue · bull · IV elevated</div>

        <div style={{
          background: "var(--ink)",
          border: "2.5px solid var(--ink)",
          padding: 28, margin: "20px 0 0",
          color: "var(--paper)",
          transition: "all 400ms ease",
        }}>
          <div className="mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700, opacity: 0.7 }}>matching cohort…</div>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, fontFamily: '"JetBrains Mono", monospace' }}>·──→</div>
          <div style={{ fontSize: 15, marginTop: 12, lineHeight: 1.4, opacity: 0.8 }}>
            tue · bull · IV↑ · scanning 8,400 historical days…
          </div>
        </div>
        <CrossoverRail value={-1.02} crossed />
      </>
    );
  }
  // frame 2 — ready, full W1 verdict
  return (
    <>
      <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
        NASDAQ · -1.02% · just now
      </div>
      <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>NASDAQ</div>
      <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>tue · bull · IV elevated</div>

      <div style={{
        background: "var(--green-bg)",
        border: "2.5px solid var(--green)",
        padding: 28, margin: "20px 0 20px",
        transition: "all 400ms ease",
      }}>
        <div className="mono" style={{ fontSize: 10, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict · just resolved</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: "var(--green)" }}>TAKE THE TRADE</div>
        <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, lineHeight: 1.4, opacity: 0.85 }}>
          47 of 57 prior matches closed higher · entry window opens 16:00.
        </div>
      </div>

      <div style={{ display: "flex", gap: 28 }}>
        <V2Stat k="win" v="82%" />
        <V2Stat k="avg" v="+2.3%" />
        <V2Stat k="n" v="57" />
        <V2Stat k="last 5" v="4W / 1L" />
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
        <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>stage 0DTE call →</div>
        <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>history</div>
      </div>
    </>
  );
}

function CrossoverRail({ value, crossed }) {
  const threshold = -1.0;
  const pct = Math.min(100, Math.max(0, (value / threshold) * 100));
  return (
    <div style={{ marginTop: 22 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>distance to threshold</div>
      <div style={{ position: "relative", height: 18, background: "var(--paper-2)", border: "1.5px solid var(--rule)" }}>
        <div style={{
          position: "absolute", top: 0, bottom: 0, left: 0,
          width: `${pct}%`,
          background: crossed ? "var(--green)" : "var(--ink)",
          transition: "width 700ms ease, background 400ms ease",
        }} />
        <div style={{ position: "absolute", top: -4, bottom: -4, left: "100%", width: 3, background: "var(--green)" }} />
      </div>
    </div>
  );
}

Object.assign(window, { V2_Watching, V2_Crossover });

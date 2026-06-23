// V2 · tinted panel — deeper exploration
// Same DNA: verdict in a contained tinted+bordered block, paper around.
// Variations on panel proportion, framing, position, and what's around it.

function v2Data(signal) {
  if (signal === "green") return {
    idx: "NASDAQ", drop: "-1.24%", timeAgo: "8 min ago",
    ctx: "tue · bull · IV elevated",
    winRate: 82, avgMag: 2.3, n: 57, last5: "4W / 1L",
    verdict: "TAKE THE TRADE",
    subhead: "47 of 57 prior matches closed higher · entry window opens at 16:00.",
    hist: "47 of 57 prior matches closed higher",
  };
  if (signal === "yellow") return {
    idx: "S&P 500", drop: "-1.08%", timeAgo: "26 min ago",
    ctx: "wed · bull · IV normal",
    winRate: 64, avgMag: 1.5, n: 44, last5: "3W / 2L",
    verdict: "DECENT — SIZE DOWN",
    subhead: "Edges exist but thin · half size or tighter TP · good for pattern-learning.",
    hist: "28 of 44 prior matches closed higher",
  };
  return {
    idx: "RUSSELL 2K", drop: "-1.42%", timeAgo: "2 min ago",
    ctx: "fri · bear · IV crushed",
    winRate: 41, avgMag: 0.8, n: 29, last5: "1W / 4L",
    verdict: "SKIP IT",
    subhead: "Cohort underperforms · friday + downtrend + crushed IV is the worst combo on record.",
    hist: "12 of 29 prior matches closed higher",
  };
}

function V2TopBar({ tag, track2Hot }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · cockpit</div>
        <div className="annotation mono" style={{ fontSize: 11 }}>{tag}</div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <span className="pill mono" style={{ fontSize: 11 }}>tue · 14:08 ET</span>
        {track2Hot
          ? <span className="pill pill-yellow mono" style={{ fontSize: 11 }}><span className="dot dot-yellow" /> FED 14:30</span>
          : <span className="pill mono" style={{ fontSize: 11 }}>AH 16:00</span>
        }
      </div>
    </div>
  );
}

function V2Track2({ hot = false }) {
  const rows = hot
    ? [
        { l: "FED", v: "speaks 14:30", t: "dot-red" },
        { l: "CPI / NFP", v: "tom 8:30", t: "dot-yellow" },
        { l: "VIX vs 30d", v: "+18%", t: "dot-yellow" },
        { l: "earnings", v: "NVDA AH", t: "dot-yellow" },
        { l: "news", v: "—", t: "dot-green" },
      ]
    : [
        { l: "FED", v: "quiet", t: "dot-green" },
        { l: "CPI / NFP", v: "none", t: "dot-green" },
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
    </div>
  );
}

function V2Stat({ k, v }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 26, fontWeight: 700, marginTop: 2, lineHeight: 1 }}>{v}</div>
    </div>
  );
}

function V2Action({ signal }) {
  return (
    <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
      <div className="stroke-thick" style={{ padding: "11px 22px", fontWeight: 700, fontSize: 16, background: "var(--ink)", color: "var(--paper)" }}>
        {signal === "red" ? "skip · log ↗" : "stage 0DTE call →"}
      </div>
      <div className="stroke" style={{ padding: "11px 18px", fontSize: 14 }}>{signal === "red" ? "show why" : "history"}</div>
    </div>
  );
}

// ─────────────────────────────────────────────
// W1 · ORIGINAL — verdict band, with optional C1 caution stripe
// when Track 2 has a hot signal. This is the canonical W1 cockpit.
// ─────────────────────────────────────────────
function V2_Original({ signal = "green", showTrack2 = true, track2Hot = false }) {
  const s = v2Data(signal);
  const cautionMessage = signal === "red"
    ? "FED chair speaks 14:30 — already aligned with skip."
    : signal === "yellow"
      ? "FED chair speaks 14:30 (in 22m). Already sized down — wait or take half."
      : "FED chair speaks 14:30 (in 22m). Could derail the bounce.";
  return (
    <div className="wf" style={{ padding: 24 }}>
      <V2TopBar tag={track2Hot ? "W1 · with C1 caution stripe" : "W1 · original"} track2Hot={track2Hot} />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            {s.idx} · {s.drop} · {s.timeAgo}
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>{s.idx}</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>{s.ctx}</div>

          {/* verdict block */}
          <div style={{
            background: `var(--${signal}-bg)`,
            border: `2.5px solid var(--${signal})`,
            padding: 28,
            marginTop: 20,
            marginBottom: track2Hot ? 0 : 20,
          }}>
            <div className="mono" style={{ fontSize: 10, color: `var(--${signal})`, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: `var(--${signal})` }}>{s.verdict}</div>
            <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, maxWidth: 520, lineHeight: 1.4, opacity: 0.85 }}>{s.subhead}</div>
          </div>

          {/* C1 caution stripe — attached, only when track2Hot */}
          {track2Hot && (
            <div style={{
              background: "var(--yellow-bg)",
              border: "2.5px solid var(--yellow)",
              borderTop: "none",
              padding: "12px 20px",
              marginBottom: 20,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}>
              <div style={{
                width: 26, height: 26, border: "2px solid var(--yellow)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: 15, color: "var(--yellow)",
                flexShrink: 0,
              }}>!</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="mono" style={{ fontSize: 10, color: "var(--yellow)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>track 2 · caution</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2, lineHeight: 1.3 }}>{cautionMessage}</div>
              </div>
              <div className="stroke" style={{ padding: "5px 10px", fontSize: 11, background: "var(--paper)", whiteSpace: "nowrap" }}>delay 30m</div>
            </div>
          )}

          <div style={{ display: "flex", gap: 28 }}>
            <V2Stat k="win" v={`${s.winRate}%`} />
            <V2Stat k="avg" v={`+${s.avgMag}%`} />
            <V2Stat k="n" v={s.n} />
            <V2Stat k="last 5" v={s.last5} />
          </div>
          <V2Action signal={signal} />
        </div>
        {showTrack2 && <V2Track2 hot={track2Hot} />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// W2 · CORNER TAB — verdict block has a tab corner with the signal label
// (like a folder tab). Heavy frame, very deliberate.
// ─────────────────────────────────────────────
function V2_CornerTab({ signal = "green", showTrack2 = true }) {
  const s = v2Data(signal);
  return (
    <div className="wf" style={{ padding: 24 }}>
      <V2TopBar tag="W2 · corner tab" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            {s.idx} · {s.drop} · {s.timeAgo}
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>{s.idx}</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>{s.ctx}</div>

          <div style={{ position: "relative", margin: "32px 0 20px" }}>
            {/* Folder tab */}
            <div style={{
              position: "absolute", top: -22, left: 18,
              background: `var(--${signal})`, color: "var(--paper)",
              padding: "4px 18px", fontSize: 11, fontWeight: 700, letterSpacing: "0.18em",
              fontFamily: '"JetBrains Mono", monospace', textTransform: "uppercase",
              border: `2.5px solid var(--${signal})`, borderBottom: "none",
            }}>{signal} · verdict</div>
            <div style={{ background: `var(--${signal}-bg)`, border: `2.5px solid var(--${signal})`, padding: "30px 28px 26px" }}>
              <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, letterSpacing: -1.5, color: `var(--${signal})` }}>{s.verdict}</div>
              <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, maxWidth: 520, lineHeight: 1.4, opacity: 0.85 }}>{s.subhead}</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 28 }}>
            <V2Stat k="win" v={`${s.winRate}%`} />
            <V2Stat k="avg" v={`+${s.avgMag}%`} />
            <V2Stat k="n" v={s.n} />
            <V2Stat k="last 5" v={s.last5} />
          </div>
          <V2Action signal={signal} />
        </div>
        {showTrack2 && <V2Track2 />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// W3 · STAMPED — tinted panel + diagonal "stamp" overlay (status as ink)
// Verdict feels final, like an approval / rejection stamp.
// ─────────────────────────────────────────────
function V2_Stamped({ signal = "green", showTrack2 = true }) {
  const s = v2Data(signal);
  const stampLabel = signal === "green" ? "APPROVED" : signal === "yellow" ? "PROVISIONAL" : "REJECTED";
  return (
    <div className="wf" style={{ padding: 24 }}>
      <V2TopBar tag="W3 · stamped" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            {s.idx} · {s.drop} · {s.timeAgo}
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>{s.idx}</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>{s.ctx}</div>

          <div style={{ position: "relative", background: `var(--${signal}-bg)`, border: `2.5px solid var(--${signal})`, padding: 28, margin: "20px 0", overflow: "hidden" }}>
            <div className="mono" style={{ fontSize: 10, color: `var(--${signal})`, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict</div>
            <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: `var(--${signal})`, maxWidth: "70%" }}>{s.verdict}</div>
            <div style={{ fontSize: 14, color: "var(--ink)", marginTop: 10, maxWidth: 460, lineHeight: 1.4, opacity: 0.85 }}>{s.subhead}</div>

            {/* Stamp */}
            <div style={{
              position: "absolute", top: 30, right: 24,
              transform: "rotate(-12deg)",
              border: `3px solid var(--${signal})`,
              padding: "8px 18px",
              color: `var(--${signal})`,
              fontFamily: '"JetBrains Mono", monospace',
              fontWeight: 700, fontSize: 22, letterSpacing: "0.1em",
              opacity: 0.85,
              textShadow: "1px 1px 0 rgba(0,0,0,0.05)",
              background: "rgba(255,255,255,0.4)",
            }}>{stampLabel}</div>
          </div>

          <div style={{ display: "flex", gap: 28 }}>
            <V2Stat k="win" v={`${s.winRate}%`} />
            <V2Stat k="avg" v={`+${s.avgMag}%`} />
            <V2Stat k="n" v={s.n} />
            <V2Stat k="last 5" v={s.last5} />
          </div>
          <V2Action signal={signal} />
        </div>
        {showTrack2 && <V2Track2 />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// W4 · CARD-ON-CARD — outer frame holds a smaller, centered tinted card
// Almost like a ticket. More breathing room, ceremonial.
// ─────────────────────────────────────────────
function V2_CardOnCard({ signal = "green", showTrack2 = true }) {
  const s = v2Data(signal);
  return (
    <div className="wf" style={{ padding: 24 }}>
      <V2TopBar tag="W4 · card on card" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 0, minHeight: 480, position: "relative", display: "flex", flexDirection: "column" }}>
          {/* top meta strip */}
          <div style={{ padding: "16px 24px", borderBottom: "1.5px dashed var(--rule)", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
              {s.idx} · {s.drop} · {s.timeAgo}
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{s.ctx}</div>
          </div>

          {/* centered ticket */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
            <div style={{
              background: `var(--${signal}-bg)`,
              border: `2.5px solid var(--${signal})`,
              padding: "30px 40px",
              maxWidth: 560,
              textAlign: "center",
              boxShadow: "4px 4px 0 var(--rule)",
            }}>
              <div className="mono" style={{ fontSize: 10, color: `var(--${signal})`, textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700 }}>{signal} verdict</div>
              <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 0.95, marginTop: 10, letterSpacing: -1.5, color: `var(--${signal})` }}>{s.verdict}</div>
              <div style={{ fontSize: 14, color: "var(--ink)", marginTop: 14, lineHeight: 1.45, opacity: 0.85 }}>{s.subhead}</div>
              <div style={{ borderTop: `1.5px dashed var(--${signal})`, margin: "16px -10px 14px", opacity: 0.5 }} />
              <div style={{ display: "flex", justifyContent: "space-around", gap: 18 }}>
                <V2Stat k="win" v={`${s.winRate}%`} />
                <V2Stat k="avg" v={`+${s.avgMag}%`} />
                <V2Stat k="n" v={s.n} />
              </div>
            </div>
          </div>

          {/* footer actions */}
          <div style={{ padding: "16px 24px", borderTop: "1.5px solid var(--rule)", display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <div className="stroke" style={{ padding: "9px 18px", fontSize: 13 }}>{signal === "red" ? "show why" : "history"}</div>
            <div className="stroke-thick" style={{ padding: "9px 22px", fontWeight: 700, fontSize: 14, background: "var(--ink)", color: "var(--paper)" }}>
              {signal === "red" ? "skip · log ↗" : "stage 0DTE call →"}
            </div>
          </div>
        </div>
        {showTrack2 && <V2Track2 />}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// W5 · INSET RULE — verdict block as a thick double-rule frame
// Sketchier, more "draft" feel.
// ─────────────────────────────────────────────
function V2_InsetRule({ signal = "green", showTrack2 = true }) {
  const s = v2Data(signal);
  return (
    <div className="wf" style={{ padding: 24 }}>
      <V2TopBar tag="W5 · inset rule" />
      <div style={{ display: "grid", gridTemplateColumns: showTrack2 ? "1fr 200px" : "1fr", gap: 18 }}>
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
            {s.idx} · {s.drop} · {s.timeAgo}
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>{s.idx}</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>{s.ctx}</div>

          <div style={{
            position: "relative",
            background: `var(--${signal}-bg)`,
            border: `1.5px solid var(--${signal})`,
            outline: `1.5px solid var(--${signal})`,
            outlineOffset: 5,
            padding: 28,
            margin: "26px 6px 26px",
          }}>
            <div className="mono" style={{ fontSize: 10, color: `var(--${signal})`, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict · {signal}</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5, color: `var(--${signal})` }}>{s.verdict}</div>
            <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, maxWidth: 520, lineHeight: 1.4, opacity: 0.85 }}>{s.subhead}</div>
            {/* corner ticks */}
            {[
              { t: -7, l: -7 }, { t: -7, r: -7 }, { b: -7, l: -7 }, { b: -7, r: -7 },
            ].map((p, i) => (
              <div key={i} style={{
                position: "absolute",
                top: p.t, bottom: p.b, left: p.l, right: p.r,
                width: 8, height: 8,
                background: `var(--${signal})`,
              }} />
            ))}
          </div>

          <div style={{ display: "flex", gap: 28 }}>
            <V2Stat k="win" v={`${s.winRate}%`} />
            <V2Stat k="avg" v={`+${s.avgMag}%`} />
            <V2Stat k="n" v={s.n} />
            <V2Stat k="last 5" v={s.last5} />
          </div>
          <V2Action signal={signal} />
        </div>
        {showTrack2 && <V2Track2 />}
      </div>
    </div>
  );
}

Object.assign(window, { V2_Original, V2_CornerTab, V2_Stamped, V2_CardOnCard, V2_InsetRule });

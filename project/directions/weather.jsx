// Direction C — Weather Station
// Novel metaphor. Signals = pressure fronts moving across a timeline.
// Track 2 = atmospheric layer (overlaid as cloud bands).
// Decision-first but data-curious: today's "forecast" up top, history as horizon.

function WeatherDesktop({ signal = "green", showTrack2 = true }) {
  const setups = {
    green:  { idx: "NASDAQ",   drop: "-1.24%", win: 82, mag: "+2.3%", desc: "warm front · likely bounce" },
    yellow: { idx: "S&P 500",  drop: "-1.08%", win: 64, mag: "+1.5%", desc: "mixed pressure · uncertain" },
    red:    { idx: "RUSSELL",  drop: "-1.42%", win: 41, mag: "+0.8%", desc: "cold front · poor visibility" },
  };
  const s = setups[signal];
  const sigClass = signal === "green" ? "pill-green" : signal === "yellow" ? "pill-yellow" : "pill-red";
  const dotClass = signal === "green" ? "dot-green" : signal === "yellow" ? "dot-yellow" : "dot-red";

  return (
    <div className="wf" style={{ padding: 22 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>0DTE · weather station</div>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>tue 14:08 ET · forecast for next session</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <span className="pill mono" style={{ fontSize: 11 }}>◐ today</span>
          <span className="pill mono" style={{ fontSize: 11 }}>↻ refresh 2m</span>
        </div>
      </div>

      {/* TODAY'S FORECAST CARD */}
      <div className="sketch-box" style={{ padding: 18, marginBottom: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 18, alignItems: "center" }}>
          {/* Big weather glyph (abstract pressure system) */}
          <div className="stroke-dash" style={{ width: 110, height: 110, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--paper-2)" }}>
            <svg width="80" height="80" viewBox="0 0 80 80">
              {signal === "green" && (
                <>
                  <path d="M10 50 Q 25 30, 40 45 T 70 40" stroke="var(--green)" strokeWidth="2.5" fill="none" />
                  <path d="M10 60 Q 25 42, 40 56 T 70 52" stroke="var(--green)" strokeWidth="2" fill="none" opacity="0.6" />
                  <circle cx="60" cy="22" r="10" fill="var(--green-bg)" stroke="var(--green)" strokeWidth="1.5" />
                </>
              )}
              {signal === "yellow" && (
                <>
                  <path d="M10 40 Q 25 30, 40 40 T 70 38" stroke="var(--yellow)" strokeWidth="2" fill="none" />
                  <path d="M10 55 Q 25 65, 40 55 T 70 58" stroke="var(--yellow)" strokeWidth="2" fill="none" />
                  <circle cx="40" cy="48" r="6" fill="var(--yellow-bg)" stroke="var(--yellow)" strokeWidth="1.5" />
                </>
              )}
              {signal === "red" && (
                <>
                  <path d="M10 30 L 25 50 L 15 50 L 30 70" stroke="var(--red)" strokeWidth="2.5" fill="none" />
                  <path d="M40 25 L 55 45 L 45 45 L 60 65" stroke="var(--red)" strokeWidth="2.5" fill="none" />
                </>
              )}
            </svg>
          </div>

          <div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              setup detected · {s.desc}
            </div>
            <div style={{ fontSize: 36, fontWeight: 700, marginTop: 4, lineHeight: 1 }}>
              {s.idx} <span style={{ color: "var(--ink-soft)", fontSize: 26 }}>{s.drop}</span>
            </div>
            <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>
              tue · bull regime · IV elevated
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <span className="pill mono" style={{ fontSize: 11 }}>win {s.win}%</span>
              <span className="pill mono" style={{ fontSize: 11 }}>avg {s.mag}</span>
              <span className="pill mono" style={{ fontSize: 11 }}>strike OTM 0.8%</span>
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <span className={`pill ${sigClass}`} style={{ fontSize: 22, fontWeight: 700, padding: "10px 22px" }}>
              <span className={`dot ${dotClass}`} /> {signal.toUpperCase()}
            </span>
            <div className="mono annotation" style={{ fontSize: 10, marginTop: 6 }}>confidence reading</div>
          </div>
        </div>
      </div>

      {/* THE MAIN CANVAS — pressure timeline */}
      <div className="sketch-box" style={{ padding: 16, position: "relative", height: 260 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            pressure map · last 30 sessions
          </span>
          <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>height = magnitude · color = signal</span>
        </div>

        {/* Track 2 cloud band */}
        {showTrack2 && (
          <div style={{ position: "absolute", top: 38, left: 16, right: 16, height: 36, opacity: 0.7 }}>
            <svg width="100%" height="36" preserveAspectRatio="none" viewBox="0 0 100 36">
              <path d="M0 22 Q 10 12, 22 20 T 45 18 T 70 24 T 100 16 L 100 36 L 0 36 Z" fill="var(--ink-ghost)" opacity="0.5" />
              <text x="2" y="12" fontSize="4" fontFamily="monospace" fill="var(--ink-soft)">VIX ENVELOPE — TRACK 2</text>
            </svg>
          </div>
        )}

        {/* Bars = setups */}
        <div style={{ position: "absolute", left: 16, right: 16, bottom: 36, top: 80, display: "flex", alignItems: "flex-end", gap: 4 }}>
          {Array.from({ length: 30 }).map((_, i) => {
            const sigs = ["green", "yellow", "red", "green", "yellow", "green", "red", "yellow", "green", "green",
                          "yellow", "green", "green", "red", "yellow", "green", "yellow", "green", "red", "green",
                          "yellow", "green", "yellow", "yellow", "red", "green", "yellow", "green", "yellow", "green"];
            const heights = [60, 35, 22, 78, 50, 70, 28, 45, 82, 65, 48, 75, 60, 30, 52, 70, 55, 80, 25, 90,
                             58, 72, 50, 45, 32, 85, 60, 75, 50, 95];
            const sig = sigs[i];
            const bg = sig === "green" ? "var(--green)" : sig === "yellow" ? "var(--yellow)" : "var(--red)";
            const isToday = i === 29;
            return (
              <div key={i} style={{
                flex: 1,
                height: `${heights[i]}%`,
                background: bg,
                opacity: isToday ? 1 : 0.55,
                border: isToday ? "2px solid var(--rule)" : "1px solid var(--rule)",
                position: "relative",
              }}>
                {isToday && (
                  <div style={{ position: "absolute", bottom: "100%", left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap" }}>
                    <span className="mono" style={{ fontSize: 9, fontWeight: 700 }}>↓ now</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Time axis */}
        <div style={{ position: "absolute", left: 16, right: 16, bottom: 12, display: "flex", justifyContent: "space-between" }}>
          <span className="mono" style={{ fontSize: 9, color: "var(--ink-soft)" }}>30d ago</span>
          <span className="mono" style={{ fontSize: 9, color: "var(--ink-soft)" }}>15d</span>
          <span className="mono" style={{ fontSize: 9, color: "var(--ink-soft)" }}>today</span>
        </div>
      </div>

      {/* Bottom drawer — outlook + action */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 14, marginTop: 14 }}>
        <div className="stroke" style={{ padding: 14 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            dynamic interpretation
          </div>
          <div style={{ fontSize: 14, marginTop: 6, lineHeight: 1.5 }}>
            tuesday + bull + elevated IV on NDX has historically produced an
            <span className="pill pill-green mono" style={{ fontSize: 11, padding: "0 6px", margin: "0 4px" }}>82% bounce</span>
            with average <b>+2.3%</b> magnitude including AH + PM. last 5 matches: 4 winners.
          </div>
        </div>

        <div className="stroke-thick" style={{ padding: 14, background: "var(--ink)", color: "var(--paper)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div className="mono" style={{ fontSize: 10, opacity: 0.7, textTransform: "uppercase" }}>action</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>stage 0DTE call · NDX</div>
            <div className="mono" style={{ fontSize: 11, opacity: 0.8 }}>strike OTM 0.8% · TP 50% / 100%</div>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
            <span style={{ flex: 1, padding: "6px 10px", textAlign: "center", border: "1.5px solid var(--paper)", fontSize: 13 }}>stage</span>
            <span style={{ flex: 1, padding: "6px 10px", textAlign: "center", border: "1.5px dashed var(--paper)", fontSize: 13, opacity: 0.7 }}>defer</span>
          </div>
        </div>
      </div>

      <div className="annotation" style={{ marginTop: 8, fontSize: 12, transform: "rotate(-1.5deg)" }}>
        ← timeline metaphor: weather you can read at a glance.
      </div>
    </div>
  );
}

function WeatherMobile({ signal = "green" }) {
  const sigClass = signal === "green" ? "pill-green" : signal === "yellow" ? "pill-yellow" : "pill-red";
  return (
    <div className="wf" style={{ padding: 12 }}>
      <div className="phone" style={{ width: "100%", margin: 0, padding: "20px 12px 14px" }}>
        <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase" }}>forecast · tue 14:08</div>
        <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>NDX · warm front</div>

        <div className="stroke-dash" style={{ height: 80, marginTop: 8, position: "relative", background: "var(--paper-2)" }}>
          <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="none">
            <path d="M0 60 Q 25 30, 50 50 T 100 35" stroke="var(--green)" strokeWidth="2" fill="none" />
            <circle cx="80" cy="40" r="5" fill="var(--green)" />
          </svg>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
          <span className={`pill ${sigClass}`} style={{ fontSize: 18, fontWeight: 700, padding: "6px 18px" }}>{signal}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4, marginTop: 10 }}>
          <Mini2 k="win" v="82%" />
          <Mini2 k="avg" v="+2.3" />
          <Mini2 k="n" v="57" />
        </div>

        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 8, fontSize: 10 }}>
          <span className="mono">↑VIX</span>
          <span className="mono">FED ─</span>
          <span className="mono">NVDA AH ⚠</span>
        </div>

        <div className="stroke-thick" style={{ marginTop: 10, padding: "8px", textAlign: "center", background: "var(--ink)", color: "var(--paper)", fontWeight: 700, fontSize: 13 }}>
          stage trade →
        </div>
      </div>
    </div>
  );
}

function Mini2({ k, v }) {
  return (
    <div className="stroke" style={{ padding: 4, textAlign: "center" }}>
      <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)" }}>{k}</div>
      <div style={{ fontWeight: 700, fontSize: 14 }}>{v}</div>
    </div>
  );
}

function WeatherBacktest() {
  return (
    <div className="wf" style={{ padding: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
        <div style={{ fontSize: 22, fontWeight: 700 }}>backtest · climate</div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>10y · pressure history</div>
      </div>

      <div className="sketch-box" style={{ padding: 14, height: 220, position: "relative" }}>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>10-year heatmap · win % per scenario</div>

        {/* Heatmap grid: rows = day of week, cols = months/quarters */}
        <div style={{ display: "grid", gridTemplateColumns: "60px repeat(20, 1fr)", gap: 2, marginTop: 12 }}>
          {["mon", "tue", "wed", "thu", "fri"].map((d) => (
            <React.Fragment key={d}>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", padding: "2px 4px" }}>{d}</div>
              {Array.from({ length: 20 }).map((_, c) => {
                const v = (Math.sin(d.charCodeAt(0) + c * 0.7) + 1) / 2;
                const bg = v > 0.66 ? "var(--green-bg)" : v > 0.33 ? "var(--yellow-bg)" : "var(--red-bg)";
                const bd = v > 0.66 ? "var(--green)" : v > 0.33 ? "var(--yellow)" : "var(--red)";
                return <div key={c} style={{ height: 22, background: bg, border: `1px solid ${bd}` }} />;
              })}
            </React.Fragment>
          ))}
        </div>

        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 8, display: "flex", justifyContent: "space-between" }}>
          <span>2016</span><span>2020</span><span>2024</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 14 }}>
        <div className="stroke" style={{ padding: 10 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>warmest cohort</div>
          <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>tue · NDX · bull · IV↑</div>
          <div className="mono" style={{ fontSize: 11 }}>82% · n=57 · +2.3%</div>
        </div>
        <div className="stroke" style={{ padding: 10 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase" }}>coldest cohort</div>
          <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>fri · RUT · bear · IV↓</div>
          <div className="mono" style={{ fontSize: 11 }}>34% · n=22 · +0.4%</div>
        </div>
        <div className="stroke-dash" style={{ padding: 10, fontSize: 12 }}>
          <span className="mono" style={{ fontSize: 10, textTransform: "uppercase", color: "var(--ink-soft)" }}>learning loop</span><br/>
          last 30 trades · prediction matched 19, overshot 6, missed 5
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { WeatherDesktop, WeatherMobile, WeatherBacktest });

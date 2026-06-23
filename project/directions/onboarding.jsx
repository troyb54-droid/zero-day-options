// Onboarding · 3 directions, conversational Q&A
// All share the same calibration goals; differ in metaphor and pacing.
// O1 · transcript — chat-like log accumulates as you answer
// O2 · single-question stage — one big question on screen at a time, theater style
// O3 · split intake — left rail shows running profile, right side asks current question

// shared question content (warmer/coaching voice)
const ONBOARD_STEPS = [
  { k: "welcome", title: "welcome", line: "hey — i'm the model that calls 0DTE setups. before i start watching markets for you, can i ask 5 quick things? takes about a minute." },
  { k: "experience", title: "have you traded 0DTE before?", line: "no judgment either way. it just changes the defaults i'll suggest.",
    options: ["never", "tried a few", "regularly"] },
  { k: "indices", title: "which indices should i watch?", line: "i'll only call setups on these. you can change anytime.",
    multi: ["NASDAQ (NDX / QQQ)", "S&P 500 (SPX / SPY)", "Russell 2000 (RUT / IWM)", "Dow (DJI / DIA)"] },
  { k: "risk", title: "how much per trade?", line: "the green verdicts size up; yellows half this. i'll never exceed your daily cap.",
    slider: { v: 250, min: 50, max: 1500, step: 50, unit: "$", label: "per trade" } },
  { k: "cap", title: "and a daily ceiling?", line: "if losses hit this, i go quiet for the rest of the day. one bad call shouldn't ruin a week.",
    slider: { v: 500, min: 100, max: 5000, step: 100, unit: "$", label: "daily max loss" } },
  { k: "alerts", title: "when should i tap your shoulder?", line: "i'll only ping when there's a green verdict or a watch crosses threshold. quiet days stay quiet.",
    multi: ["push notifications", "email digest at 16:30", "morning verdict ready (09:35)", "watch alerts"] },
  { k: "backtest", title: "want to see how this would have looked?", line: "i'll run your settings against the last 6 months. takes a sec.",
    backtest: true },
  { k: "done", title: "we're set", line: "i'll watch markets quietly. first verdict ready tomorrow at 09:35 ET." },
];

// ─────────────────────────────────────────────
// O1 · TRANSCRIPT — chat log
// ─────────────────────────────────────────────
function Onboard_Transcript() {
  // Show steps 0..3 as a conversation transcript, with current question = "experience" answered, "indices" being answered
  return (
    <div className="wf" style={{ padding: 24, maxWidth: 740, margin: "0 auto" }}>
      <OTopBar tag="O1 · transcript · conversational log" step="2 of 7" />

      <div className="sketch-box" style={{ padding: 0, minHeight: 580, display: "flex", flexDirection: "column" }}>
        {/* scroll log */}
        <div style={{ padding: "24px 28px", flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
          <BotBubble>{ONBOARD_STEPS[0].line}</BotBubble>
          <BotBubble big title={ONBOARD_STEPS[1].title} sub="i'll calibrate the verdict band based on this →" />
          <UserBubble>tried a few</UserBubble>
          <BotBubble>good. defaults will lean conservative — you can loosen them later.</BotBubble>
          <BotBubble big title={ONBOARD_STEPS[2].title} sub="pick any. you can add more from settings later." />

          {/* current question chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {ONBOARD_STEPS[2].multi.map((opt, i) => (
              <button key={opt} className="mono" style={{
                fontSize: 12, padding: "8px 14px",
                border: "1.5px solid var(--rule)",
                background: i < 2 ? "var(--ink)" : "var(--paper)",
                color: i < 2 ? "var(--paper)" : "var(--ink)",
                cursor: "pointer", fontFamily: '"JetBrains Mono", monospace',
                textTransform: "lowercase", letterSpacing: "0.05em",
              }}>
                {i < 2 && "✓ "}{opt}
              </button>
            ))}
          </div>
          <div style={{ alignSelf: "flex-end" }}>
            <button className="stroke-thick" style={{ padding: "8px 18px", fontSize: 13, fontWeight: 700, background: "var(--ink)", color: "var(--paper)", cursor: "pointer", border: "2px solid var(--ink)" }}>
              continue →
            </button>
          </div>
        </div>

        {/* progress strip */}
        <OProgress step={2} total={7} />
      </div>

      <div className="annotation mono" style={{ fontSize: 11, marginTop: 10, color: "var(--ink-soft)" }}>
        ↑ feels like a calibration chat. log scrolls; previous answers stay visible. quiet, low-pressure.
      </div>
    </div>
  );
}

function BotBubble({ children, big, title, sub }) {
  if (big) {
    return (
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <BotMark />
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2, letterSpacing: -0.3 }}>{title}</div>
          {sub && <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 4 }}>{sub}</div>}
        </div>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <BotMark />
      <div style={{
        background: "var(--paper-2)", border: "1.5px solid var(--rule)",
        padding: "10px 14px", maxWidth: 480, fontSize: 14, lineHeight: 1.45,
      }}>{children}</div>
    </div>
  );
}

function UserBubble({ children }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", justifyContent: "flex-end" }}>
      <div style={{
        background: "var(--ink)", color: "var(--paper)",
        padding: "8px 14px", fontSize: 13, fontFamily: '"JetBrains Mono", monospace',
      }}>{children}</div>
    </div>
  );
}

function BotMark() {
  return (
    <div style={{
      width: 28, height: 28, border: "1.5px solid var(--ink)",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
      fontFamily: '"JetBrains Mono", monospace', fontSize: 11, fontWeight: 700,
    }}>0d</div>
  );
}

function OProgress({ step, total }) {
  return (
    <div style={{
      borderTop: "1.5px solid var(--rule)",
      padding: "10px 28px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: "var(--paper-2)",
    }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
        question {step + 1} of {total}
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            width: 22, height: 4,
            background: i < step ? "var(--ink)" : i === step ? "var(--ink-soft)" : "var(--rule)",
          }} />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// O2 · STAGE — one big question, theater style
// Each screen is a single decision; previous answers surface as small marks
// ─────────────────────────────────────────────
function Onboard_Stage() {
  return (
    <div className="wf" style={{ padding: 24 }}>
      <OTopBar tag="O2 · stage · one question per screen" step="4 of 7" />

      <div className="sketch-box" style={{ padding: 0, minHeight: 580, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* small ledger of prior answers */}
        <div style={{
          padding: "14px 28px", borderBottom: "1.5px dashed var(--ink-ghost)",
          display: "flex", gap: 18, alignItems: "center", background: "var(--paper-2)",
        }}>
          <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>so far</span>
          <PriorAnswer k="experience" v="tried a few" />
          <PriorAnswer k="indices" v="NDX, SPX" />
          <PriorAnswer k="risk" v="$250 / trade" />
        </div>

        {/* the big question */}
        <div style={{ flex: 1, padding: "60px 64px 40px 64px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 14 }}>
            04 / risk
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.1, letterSpacing: -0.6, maxWidth: 680 }}>
            and a daily ceiling?
          </div>
          <div style={{ fontSize: 16, color: "var(--ink-soft)", marginTop: 12, maxWidth: 560, lineHeight: 1.45 }}>
            if losses hit this, i go quiet for the rest of the day. one bad call shouldn't ruin a week.
          </div>

          {/* slider */}
          <div style={{ marginTop: 44, maxWidth: 540 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 48, fontWeight: 700, fontFamily: '"JetBrains Mono", monospace', letterSpacing: -1 }}>$500</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>daily max loss</span>
            </div>
            <div style={{ position: "relative", height: 6, background: "var(--paper-2)", border: "1.5px solid var(--rule)" }}>
              <div style={{ position: "absolute", inset: 0, width: "20%", background: "var(--ink)" }} />
              <div style={{ position: "absolute", top: -6, bottom: -6, left: "20%", transform: "translateX(-50%)", width: 14, background: "var(--ink)", border: "2px solid var(--paper)", boxShadow: "0 0 0 1.5px var(--ink)" }} />
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              <span>$100</span>
              <span>$5,000</span>
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 22, padding: "10px 14px", background: "var(--paper-2)", border: "1.5px solid var(--rule)", maxWidth: 380 }}>
              ≈ 2 losing greens · or 1 yellow gone wrong
            </div>
          </div>
        </div>

        {/* nav */}
        <div style={{
          padding: "16px 28px", borderTop: "1.5px solid var(--rule)",
          display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--paper-2)",
        }}>
          <button className="mono" style={{ fontSize: 12, padding: "8px 16px", border: "1.5px solid var(--rule)", background: "var(--paper)", cursor: "pointer", fontFamily: '"JetBrains Mono", monospace' }}>← back</button>
          <div style={{ display: "flex", gap: 4 }}>
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} style={{
                width: 28, height: 4,
                background: i < 3 ? "var(--ink)" : i === 3 ? "var(--ink-soft)" : "var(--rule)",
              }} />
            ))}
          </div>
          <button className="stroke-thick" style={{ padding: "8px 22px", fontSize: 13, fontWeight: 700, background: "var(--ink)", color: "var(--paper)", cursor: "pointer", border: "2px solid var(--ink)", fontFamily: '"JetBrains Mono", monospace' }}>
            continue →
          </button>
        </div>
      </div>

      <div className="annotation mono" style={{ fontSize: 11, marginTop: 10, color: "var(--ink-soft)" }}>
        ↑ each question gets its own moment. prior answers shown as small marks at top. slower, more deliberate.
      </div>
    </div>
  );
}

function PriorAnswer({ k, v }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <span className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>{k}</span>
      <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>{v}</span>
    </div>
  );
}

// ─────────────────────────────────────────────
// O3 · SPLIT INTAKE — left = profile being built, right = current question
// Most "form-like" but with the warmth of seeing your profile assemble in real time
// ─────────────────────────────────────────────
function Onboard_Split() {
  return (
    <div className="wf" style={{ padding: 24 }}>
      <OTopBar tag="O3 · split · profile assembles live" step="6 of 7" />

      <div className="sketch-box" style={{ padding: 0, minHeight: 580, display: "grid", gridTemplateColumns: "300px 1fr" }}>
        {/* left rail — growing profile */}
        <div style={{ background: "var(--paper-2)", borderRight: "1.5px solid var(--rule)", padding: 22, display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em" }}>your profile</div>

          <ProfileLine k="experience" v="tried a few" done />
          <ProfileLine k="indices" v="NASDAQ · S&P 500" done />
          <ProfileLine k="per trade" v="$250" done />
          <ProfileLine k="daily max loss" v="$500" done />
          <ProfileLine k="alerts" v="push · 09:35 verdict · watches" done />
          <ProfileLine k="backtest" v="reviewing…" current />
          <ProfileLine k="" v="" />

          <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1.5px dashed var(--ink-ghost)" }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>preview verdict</div>
            <div className="sketch-box" style={{ padding: 10, background: "var(--green-bg)", border: "1.5px solid var(--green)", marginTop: 6 }}>
              <div className="mono" style={{ fontSize: 9, color: "var(--green)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em" }}>verdict</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--green)", lineHeight: 1, marginTop: 2 }}>TAKE</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink)", marginTop: 4 }}>$250 · max loss $100</div>
            </div>
          </div>
        </div>

        {/* right — current question */}
        <div style={{ padding: "32px 36px", display: "flex", flexDirection: "column" }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 8 }}>
            06 · backtest preview
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.15, letterSpacing: -0.4, maxWidth: 540 }}>
            here's how this would have looked.
          </div>
          <div style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 8, maxWidth: 480, lineHeight: 1.45 }}>
            your settings, run on the last 6 months. not a promise — just a sanity check.
          </div>

          {/* tiny backtest viz */}
          <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            <BTStat k="trades" v="61" sub="33 taken · 28 skipped" />
            <BTStat k="hit rate" v="73%" sub="vs 64% baseline" highlight />
            <BTStat k="net" v="+$1,840" sub="after $580 max-loss days" highlight />
          </div>

          {/* sparkline-ish equity curve */}
          <div style={{ marginTop: 18, padding: 16, border: "1.5px solid var(--rule)", background: "var(--paper-2)" }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8 }}>equity · 6 months</div>
            <BTSpark />
          </div>

          <div style={{ marginTop: "auto", paddingTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button className="mono" style={{ fontSize: 12, padding: "8px 16px", border: "1.5px solid var(--rule)", background: "var(--paper)", cursor: "pointer", fontFamily: '"JetBrains Mono", monospace' }}>← back</button>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="mono" style={{ fontSize: 12, padding: "8px 14px", border: "1.5px solid var(--rule)", background: "var(--paper)", cursor: "pointer", fontFamily: '"JetBrains Mono", monospace' }}>tighten settings</button>
              <button className="stroke-thick" style={{ padding: "10px 22px", fontSize: 13, fontWeight: 700, background: "var(--ink)", color: "var(--paper)", cursor: "pointer", border: "2px solid var(--ink)", fontFamily: '"JetBrains Mono", monospace' }}>
                looks good → finish
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="annotation mono" style={{ fontSize: 11, marginTop: 10, color: "var(--ink-soft)" }}>
        ↑ profile assembles live on the left. mid-flow value preview (a tiny verdict band) reinforces what they're building.
      </div>
    </div>
  );
}

function ProfileLine({ k, v, done, current }) {
  if (!k) return <div style={{ flex: 1 }} />;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2, opacity: current ? 0.7 : 1 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{
          width: 10, height: 10,
          border: `1.5px solid ${done ? "var(--green)" : "var(--rule)"}`,
          background: done ? "var(--green)" : current ? "var(--ink-soft)" : "transparent",
          flexShrink: 0,
        }} />
        <span className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>{k}</span>
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, paddingLeft: 16 }}>{v}</span>
    </div>
  );
}

function BTStat({ k, v, sub, highlight }) {
  return (
    <div style={{ padding: "10px 12px", border: "1.5px solid var(--rule)" }}>
      <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.12em" }}>{k}</div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2, lineHeight: 1, color: highlight ? "var(--green)" : "var(--ink)" }}>{v}</div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 2 }}>{sub}</div>
    </div>
  );
}

function BTSpark() {
  // hand-drawn-ish equity curve
  const pts = [0, 5, 3, 8, 6, 12, 10, 15, 13, 18, 22, 20, 26, 24, 30, 28, 34, 38, 36, 42];
  const w = 540, h = 80, max = Math.max(...pts), min = Math.min(...pts);
  const path = pts.map((p, i) => {
    const x = (i / (pts.length - 1)) * w;
    const y = h - ((p - min) / (max - min)) * h;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: 80, display: "block" }}>
      <line x1="0" y1={h - 5} x2={w} y2={h - 5} stroke="var(--rule)" strokeDasharray="2 3" />
      <path d={path} stroke="var(--green)" strokeWidth="2" fill="none" />
      <circle cx={w} cy={h - ((pts[pts.length - 1] - min) / (max - min)) * h} r="3.5" fill="var(--green)" />
    </svg>
  );
}

// shared
function OTopBar({ tag, step }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>0DTE · setup</div>
        <div className="annotation mono" style={{ fontSize: 11 }}>{tag}</div>
      </div>
      <div className="pill mono" style={{ fontSize: 11 }}>{step}</div>
    </div>
  );
}

// ─────────────────────────────────────────────
// WELCOME — shared, "show value on welcome screen"
// ─────────────────────────────────────────────
function Onboard_Welcome() {
  return (
    <div className="wf" style={{ padding: 24, maxWidth: 880, margin: "0 auto" }}>
      <div className="sketch-box" style={{ padding: 0, minHeight: 540, display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
        {/* left — pitch */}
        <div style={{ padding: "44px 36px 36px 36px", display: "flex", flexDirection: "column" }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em" }}>
            0DTE
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.05, letterSpacing: -0.8, marginTop: 12 }}>
            one verdict<br />a day. that's it.
          </div>
          <div style={{ fontSize: 15, color: "var(--ink-soft)", marginTop: 18, lineHeight: 1.5, maxWidth: 360 }}>
            i watch markets quietly. each morning at 09:35 ET, you get one line: take it, size down, or sit it out. no charts to read. no signals to interpret.
          </div>

          <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 10 }}>
            <WelcomePoint n="01" t="quiet by default" s="most days are 'sit it out'. that's the point." />
            <WelcomePoint n="02" t="cohort-backed" s="every verdict cites the historical pattern it matches." />
            <WelcomePoint n="03" t="learns from yours" s="the journal shows what's working — and what isn't." />
          </div>

          <button className="stroke-thick" style={{
            marginTop: "auto", padding: "14px 28px", fontSize: 14, fontWeight: 700,
            background: "var(--ink)", color: "var(--paper)", cursor: "pointer",
            border: "2px solid var(--ink)", alignSelf: "flex-start",
            fontFamily: '"JetBrains Mono", monospace',
          }}>
            calibrate · 60 sec →
          </button>
        </div>

        {/* right — preview verdict band */}
        <div style={{ padding: "44px 36px 36px 36px", borderLeft: "1.5px dashed var(--ink-ghost)", background: "var(--paper-2)" }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em" }}>
            what you'll see
          </div>

          <div style={{ marginTop: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>tue · 09:35 ET · NASDAQ</div>
            <div style={{
              background: "var(--green-bg)", border: "2.5px solid var(--green)",
              padding: 18, marginTop: 6,
            }}>
              <div className="mono" style={{ fontSize: 9, color: "var(--green)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em" }}>verdict</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: "var(--green)", lineHeight: 0.95, marginTop: 4, letterSpacing: -0.6 }}>TAKE THE TRADE</div>
              <div style={{ fontSize: 12, color: "var(--ink)", marginTop: 8, lineHeight: 1.4, opacity: 0.85 }}>
                47 of 57 prior matches closed higher.
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>thu · 09:35 ET · S&P 500</div>
            <div style={{
              background: "var(--paper-2)", border: "2.5px dashed var(--rule)",
              padding: 18, marginTop: 6,
            }}>
              <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em" }}>verdict</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: "var(--ink-soft)", lineHeight: 0.95, marginTop: 4, letterSpacing: -0.6 }}>SIT IT OUT</div>
              <div style={{ fontSize: 12, color: "var(--ink)", marginTop: 8, lineHeight: 1.4, opacity: 0.7 }}>
                no qualifying signal today.
              </div>
            </div>
          </div>

          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 14, fontStyle: "italic" }}>
            ↑ a real verdict band looks like this.
          </div>
        </div>
      </div>

      <div className="annotation mono" style={{ fontSize: 11, marginTop: 10, color: "var(--ink-soft)" }}>
        welcome screen · shared across O1/O2/O3 · shows actual verdict band before any calibration.
      </div>
    </div>
  );
}

function WelcomePoint({ n, t, s }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "32px 1fr", gap: 10, alignItems: "baseline" }}>
      <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", letterSpacing: "0.1em" }}>{n}</span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 700 }}>{t}</div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 1, lineHeight: 1.4 }}>{s}</div>
      </div>
    </div>
  );
}

Object.assign(window, { Onboard_Welcome, Onboard_Transcript, Onboard_Stage, Onboard_Split });

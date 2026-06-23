// Settings / overrides — the power-user surface.
// Per BRIEF §10: indices watched · override rules · sizing · alerts · quiet hours.
// Same verdict-band DNA — this is the same product, not an afterthought screen.

function SettingsScreen() {
  return (
    <div className="wf" style={{ padding: 24 }}>
      {/* top bar */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 16 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>← cockpit</span>
        <div style={{ fontSize: 20, fontWeight: 700 }}>settings</div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>changes apply to tomorrow's verdicts</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, alignItems: "start" }}>
        {/* LEFT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* indices watched */}
          <Panel title="indices watched" note="I only call setups on these">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <Check label="NASDAQ-100 (NDX)" sub="QQQ · most active" on />
              <Check label="S&P 500 (SPX)" sub="SPY" on />
              <Check label="Russell 2000 (RUT)" sub="IWM" on />
              <Check label="Dow 30 (DJI)" sub="DIA" />
            </div>
          </Panel>

          {/* sizing */}
          <Panel title="position sizing" note="how big each verdict trades">
            <Field k="risk per trade">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ position: "relative", flex: 1, height: 6, background: "var(--paper-2)", border: "1.5px solid var(--rule)" }}>
                  <div style={{ position: "absolute", inset: 0, width: "20%", background: "var(--ink)" }} />
                  <div style={{ position: "absolute", top: -6, left: "20%", transform: "translateX(-50%)", width: 14, height: 14, background: "var(--ink)", border: "2px solid var(--paper)", boxShadow: "0 0 0 1.5px var(--ink)" }} />
                </div>
                <span className="mono" style={{ fontSize: 16, fontWeight: 700, minWidth: 48, textAlign: "right" }}>1.0%</span>
              </div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 6 }}>≈ $920 on a $92k account · green = 1.0× · yellow = 0.5×</div>
            </Field>
            <Field k="max contracts cap">
              <div className="stroke" style={{ padding: "8px 12px", background: "var(--paper)", display: "inline-flex", gap: 8, alignItems: "baseline" }}>
                <span className="mono" style={{ fontSize: 16, fontWeight: 700 }}>10</span>
                <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>contracts · hard ceiling</span>
              </div>
            </Field>
            <Field k="take-profit ladder">
              <div style={{ display: "flex", gap: 8 }}>
                <TPChip k="TP1" v="+50%" sub="sell half" />
                <TPChip k="TP2" v="+100%" sub="sell rest" />
                <TPChip k="stop" v="15:55 ET" sub="time-based" />
              </div>
            </Field>
          </Panel>

          {/* quiet hours */}
          <Panel title="quiet hours" note="suppress non-critical alerts">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div className="mono" style={{ fontSize: 13 }}>
                22:00 <span style={{ color: "var(--ink-soft)" }}>→</span> 07:00 ET
              </div>
              <Toggle on />
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 8 }}>
              crossover + thesis-break alerts still fire. morning verdict held to 07:00.
            </div>
          </Panel>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* override rules — the C1 source */}
          <Panel title="override rules" note="run before every verdict · top to bottom">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <RuleCard
                cond={<>if <b>NDX</b> drops <b>&gt; 1.5%</b> by 15:30</>}
                then={<>prefer <b>SPX</b> <span style={{ color: "var(--ink-soft)" }}>(less overnight drift)</span></>}
                on />
              <RuleCard
                cond={<>if <b>VIX &gt; 30</b></>}
                then={<>half-size all <span style={{ color: "var(--green)", fontWeight: 700 }}>greens</span></>}
                on />
              <RuleCard
                cond={<>if macro event <b>&lt; 30 min</b> away</>}
                then={<>show <b>C1 caution stripe</b> · no auto-stage</>}
                on />
              <RuleCard
                cond={<>if 2 losses <b>same day</b></>}
                then={<>go quiet · <b>no more verdicts</b> today</>}
                />
            </div>
            <div className="stroke-dash" style={{ padding: "8px 12px", marginTop: 10, textAlign: "center", fontSize: 12, color: "var(--ink-soft)", cursor: "pointer" }}>
              + add rule
            </div>
          </Panel>

          {/* alerts */}
          <Panel title="alerts" note="how I reach you">
            <AlertRow label="in-app banner" sub="always on" on locked />
            <AlertRow label="browser / native push" sub="PWA installed · permission granted" on />
            <AlertRow label="SMS" sub="+1 ••• ••• 4821 · Twilio · ~$0.01/msg" on paid />
            <AlertRow label="email digest" sub="not in v1" />
            <div className="rule-dash" style={{ margin: "12px 0 8px" }} />
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>fire an alert when</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              <EventChip label="green verdict" on />
              <EventChip label="watch crosses threshold" on />
              <EventChip label="TP1 / TP2 hit" on />
              <EventChip label="thesis break" on />
              <EventChip label="15:55 close warning" on />
              <EventChip label="every verdict" />
            </div>
          </Panel>
        </div>
      </div>

      {/* footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 18, paddingTop: 14, borderTop: "1.5px solid var(--rule)" }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>account · data feed: yahoo (free) · positions self-managed</span>
        <div style={{ display: "flex", gap: 8 }}>
          <div className="stroke" style={{ padding: "9px 18px", fontSize: 13 }}>reset to defaults</div>
          <div className="stroke-thick" style={{ padding: "9px 22px", fontSize: 13, fontWeight: 700, background: "var(--ink)", color: "var(--paper)" }}>save changes</div>
        </div>
      </div>
    </div>
  );
}

// ─── helpers ───
function Panel({ title, note, children }) {
  return (
    <div className="sketch-box" style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 12 }}>
        <div className="mono" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>{title}</div>
        {note && <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>{note}</div>}
      </div>
      {children}
    </div>
  );
}

function Field({ k, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>{k}</div>
      {children}
    </div>
  );
}

function Check({ label, sub, on }) {
  return (
    <div className={on ? "stroke" : "stroke-dash"} style={{ padding: "9px 11px", display: "flex", alignItems: "center", gap: 9, opacity: on ? 1 : 0.6 }}>
      <span style={{ width: 16, height: 16, border: "1.5px solid var(--rule)", background: on ? "var(--ink)" : "transparent", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{on ? "✓" : ""}</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>{sub}</div>
      </div>
    </div>
  );
}

function Toggle({ on }) {
  return (
    <div style={{ width: 42, height: 22, borderRadius: 999, border: "1.5px solid var(--rule)", background: on ? "var(--ink)" : "var(--paper-2)", position: "relative", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 2, left: on ? 22 : 2, width: 16, height: 16, borderRadius: "50%", background: "var(--paper)", border: "1.5px solid var(--rule)", transition: "left .15s" }} />
    </div>
  );
}

function TPChip({ k, v, sub }) {
  return (
    <div className="stroke" style={{ padding: "7px 11px", flex: 1, textAlign: "center" }}>
      <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>{v}</div>
      <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)" }}>{sub}</div>
    </div>
  );
}

function RuleCard({ cond, then, on }) {
  return (
    <div className={on ? "stroke" : "stroke-dash"} style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 12, opacity: on ? 1 : 0.55 }}>
      <div style={{ flex: 1, fontSize: 13, lineHeight: 1.4 }}>
        <div>{cond}</div>
        <div style={{ color: "var(--ink-soft)", marginTop: 2 }}>→ {then}</div>
      </div>
      <Toggle on={on} />
    </div>
  );
}

function AlertRow({ label, sub, on, locked, paid }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px dashed var(--ink-ghost)" }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
          {label}
          {paid && <span className="mono" style={{ fontSize: 9, padding: "1px 6px", border: "1.5px solid var(--yellow)", color: "var(--yellow)", textTransform: "uppercase", letterSpacing: "0.08em" }}>paid</span>}
        </div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 1 }}>{sub}</div>
      </div>
      {locked
        ? <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>locked on</span>
        : <Toggle on={on} />}
    </div>
  );
}

function EventChip({ label, on }) {
  return (
    <span className={on ? "pill mono" : "stroke-dash mono"} style={{
      fontSize: 11, padding: "4px 10px", borderRadius: 0,
      background: on ? "var(--ink)" : "transparent",
      color: on ? "var(--paper)" : "var(--ink-soft)",
      fontWeight: on ? 700 : 400,
    }}>{label}</span>
  );
}

Object.assign(window, { SettingsScreen });

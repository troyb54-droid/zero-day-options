import { useState } from "react";
import { useSettings } from "../hooks/useAppData";
import { MonoLabel, Toggle, Pill, InkButton } from "../components/ui";
import { DEFAULT_SETTINGS } from "../db/defaults";
import { INDEX_META, type AlertEvent, type IndexCode, type Settings as S } from "../types";
import { money } from "../lib/format";

const ALL_INDICES: IndexCode[] = ["NDX", "SPX", "RUT", "DJI"];
const EVENTS: { id: AlertEvent; label: string }[] = [
  { id: "green_verdict", label: "green verdict" },
  { id: "watch_cross", label: "watch crosses threshold" },
  { id: "tp_hit", label: "TP1 / TP2 hit" },
  { id: "thesis_break", label: "thesis break" },
  { id: "close_warning", label: "15:55 close warning" },
  { id: "every_verdict", label: "every verdict" },
];

export default function Settings() {
  const { settings, update } = useSettings();
  const [saved, setSaved] = useState(false);

  const set = (patch: Partial<S>) => update(patch);

  const toggleIndex = (ix: IndexCode) => {
    const has = settings.indices.includes(ix);
    set({ indices: has ? settings.indices.filter((i) => i !== ix) : [...settings.indices, ix] });
  };

  const toggleEvent = (id: AlertEvent) => {
    const has = settings.alertEvents.includes(id);
    set({ alertEvents: has ? settings.alertEvents.filter((e) => e !== id) : [...settings.alertEvents, id] });
  };

  const requestPush = async () => {
    if (!("Notification" in window)) return;
    const perm = await Notification.requestPermission();
    set({ alerts: { ...settings.alerts, push: perm === "granted" } });
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 700 }}>settings</div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>changes apply to tomorrow's verdicts · saved automatically</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, alignItems: "start" }} className="settings-grid">
        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Panel title="indices watched" note="I only call setups on these">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {ALL_INDICES.map((ix) => (
                <Check
                  key={ix}
                  label={`${INDEX_META[ix].label} (${ix})`}
                  sub={INDEX_META[ix].etf}
                  on={settings.indices.includes(ix)}
                  onClick={() => toggleIndex(ix)}
                />
              ))}
            </div>
          </Panel>

          <Panel title="position sizing" note="how big each verdict trades">
            <Field k="risk per trade">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input
                  type="range"
                  min={0.25}
                  max={3}
                  step={0.25}
                  value={settings.riskPerTradePct}
                  onChange={(e) => set({ riskPerTradePct: parseFloat(e.target.value) })}
                  style={{ flex: 1, accentColor: "var(--ink)" }}
                />
                <span className="mono" style={{ fontSize: 16, fontWeight: 700, minWidth: 48, textAlign: "right" }}>{settings.riskPerTradePct.toFixed(2)}%</span>
              </div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 6 }}>
                ≈ {money(settings.accountEquity * (settings.riskPerTradePct / 100))} on a {money(settings.accountEquity)} account · green = 1.0× · yellow = 0.5×
              </div>
            </Field>
            <Field k="account equity">
              <NumberBox value={settings.accountEquity} step={1000} onChange={(v) => set({ accountEquity: v })} suffix="account" />
            </Field>
            <Field k="max contracts cap">
              <NumberBox value={settings.maxContracts} step={1} onChange={(v) => set({ maxContracts: v })} suffix="hard ceiling" />
            </Field>
            <Field k="take-profit ladder">
              <div style={{ display: "flex", gap: 8 }}>
                <TPChip k="TP1" v={`+${settings.tp1Pct}%`} sub="sell half" />
                <TPChip k="TP2" v={`+${settings.tp2Pct}%`} sub="sell rest" />
                <TPChip k="stop" v="15:55 ET" sub="time-based" />
              </div>
            </Field>
          </Panel>

          <Panel title="data feed" note="BRIEF §0.3">
            <Row2 label="Yahoo Finance live feed" sub={settings.useLiveFeed ? "live (needs egress to query1.finance.yahoo.com)" : "bundled fixtures (offline-safe)"}>
              <Toggle on={settings.useLiveFeed} onClick={() => set({ useLiveFeed: !settings.useLiveFeed })} />
            </Row2>
          </Panel>

          <Panel title="quiet hours" note="suppress non-critical alerts">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div className="mono" style={{ fontSize: 13, display: "flex", gap: 8, alignItems: "center" }}>
                <TimeBox value={settings.quietHours.from} onChange={(v) => set({ quietHours: { ...settings.quietHours, from: v } })} />
                <span style={{ color: "var(--ink-soft)" }}>→</span>
                <TimeBox value={settings.quietHours.to} onChange={(v) => set({ quietHours: { ...settings.quietHours, to: v } })} />
                <span style={{ color: "var(--ink-soft)" }}>ET</span>
              </div>
              <Toggle on={settings.quietHours.enabled} onClick={() => set({ quietHours: { ...settings.quietHours, enabled: !settings.quietHours.enabled } })} />
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 8 }}>crossover + thesis-break alerts still fire. morning verdict held to {settings.quietHours.to}.</div>
          </Panel>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Panel title="override rules" note="run before every verdict · top to bottom">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {settings.overrides.map((rule) => (
                <div key={rule.id} className={rule.enabled ? "stroke" : "stroke-dash"} style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 12, opacity: rule.enabled ? 1 : 0.55 }}>
                  <div style={{ flex: 1, fontSize: 13, lineHeight: 1.4 }}>
                    <div>{rule.condition}</div>
                    <div style={{ color: "var(--ink-soft)", marginTop: 2 }}>→ {rule.action}</div>
                  </div>
                  <Toggle
                    on={rule.enabled}
                    onClick={() => set({ overrides: settings.overrides.map((r) => (r.id === rule.id ? { ...r, enabled: !r.enabled } : r)) })}
                  />
                </div>
              ))}
            </div>
            <button
              className="stroke-dash"
              style={{ padding: "8px 12px", marginTop: 10, width: "100%", textAlign: "center", fontSize: 12, color: "var(--ink-soft)", cursor: "pointer", background: "transparent" }}
              onClick={() =>
                set({
                  overrides: [
                    ...settings.overrides,
                    { id: `ov-${Date.now().toString(36)}`, enabled: true, condition: "if {index} drops > {X}% by 15:30", action: "{action}" },
                  ],
                })
              }
            >
              + add rule
            </button>
          </Panel>

          <Panel title="alerts" note="how I reach you">
            <Row2 label="in-app banner" sub="always on" locked>
              <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>locked on</span>
            </Row2>
            <Row2 label="browser / native push" sub={settings.alerts.push ? "permission granted" : "tap to request permission"}>
              <Toggle on={settings.alerts.push} onClick={() => (settings.alerts.push ? set({ alerts: { ...settings.alerts, push: false } }) : requestPush())} />
            </Row2>
            <Row2 label="SMS" sub="Twilio · ~$0.01/msg" paid>
              <Toggle on={settings.alerts.sms} onClick={() => set({ alerts: { ...settings.alerts, sms: !settings.alerts.sms } })} />
            </Row2>
            {settings.alerts.sms && (
              <input
                value={settings.alerts.smsPhone ?? ""}
                onChange={(e) => set({ alerts: { ...settings.alerts, smsPhone: e.target.value } })}
                placeholder="+1 phone number"
                className="stroke mono"
                style={{ width: "100%", padding: "8px 10px", marginTop: 8, background: "var(--paper)", fontSize: 13 }}
              />
            )}
            <div className="rule-dash" style={{ margin: "12px 0 8px" }} />
            <MonoLabel style={{ letterSpacing: "0.1em", marginBottom: 8 }}>fire an alert when</MonoLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {EVENTS.map((e) => (
                <Pill key={e.id} on={settings.alertEvents.includes(e.id)} onClick={() => toggleEvent(e.id)}>{e.label}</Pill>
              ))}
            </div>
          </Panel>
        </div>
      </div>

      {/* footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 18, paddingTop: 14, borderTop: "1.5px solid var(--rule)", flexWrap: "wrap", gap: 10 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>solo account · positions self-managed · no auth</span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {saved && <span className="mono pill pill-green" style={{ fontSize: 11 }}>✓ saved</span>}
          <button className="stroke" style={{ padding: "9px 18px", fontSize: 13, cursor: "pointer", background: "var(--paper)" }} onClick={() => set(stripId(DEFAULT_SETTINGS))}>
            reset to defaults
          </button>
          <InkButton style={{ padding: "9px 22px", fontSize: 13 }} onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1500); }}>
            saved ✓
          </InkButton>
        </div>
      </div>
    </div>
  );
}

function stripId(s: S): Partial<S> {
  const { id: _id, ...rest } = s;
  return rest;
}

// ── helpers ──
function Panel({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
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

function Field({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <MonoLabel style={{ letterSpacing: "0.1em", marginBottom: 6 }}>{k}</MonoLabel>
      {children}
    </div>
  );
}

function Check({ label, sub, on, onClick }: { label: string; sub: string; on: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={on ? "stroke" : "stroke-dash"} style={{ padding: "9px 11px", display: "flex", alignItems: "center", gap: 9, opacity: on ? 1 : 0.6, cursor: "pointer", background: "var(--paper)", textAlign: "left" }}>
      <span style={{ width: 16, height: 16, border: "1.5px solid var(--rule)", background: on ? "var(--ink)" : "transparent", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{on ? "✓" : ""}</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>{sub}</div>
      </div>
    </button>
  );
}

function NumberBox({ value, step, onChange, suffix }: { value: number; step: number; onChange: (v: number) => void; suffix: string }) {
  return (
    <div className="stroke" style={{ padding: "6px 12px", background: "var(--paper)", display: "inline-flex", gap: 8, alignItems: "baseline" }}>
      <input
        type="number"
        value={value}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="mono"
        style={{ width: 90, border: "none", background: "transparent", fontSize: 16, fontWeight: 700, outline: "none" }}
      />
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{suffix}</span>
    </div>
  );
}

function TimeBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input type="time" value={value} onChange={(e) => onChange(e.target.value)} className="stroke mono" style={{ padding: "4px 8px", background: "var(--paper)", fontSize: 13 }} />
  );
}

function TPChip({ k, v, sub }: { k: string; v: string; sub: string }) {
  return (
    <div className="stroke" style={{ padding: "7px 11px", flex: 1, textAlign: "center" }}>
      <MonoLabel style={{ fontSize: 9, letterSpacing: "0.1em" }}>{k}</MonoLabel>
      <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>{v}</div>
      <div className="mono" style={{ fontSize: 9, color: "var(--ink-soft)" }}>{sub}</div>
    </div>
  );
}

function Row2({ label, sub, children, locked, paid }: { label: string; sub: string; children: React.ReactNode; locked?: boolean; paid?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px dashed var(--ink-ghost)" }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
          {label}
          {paid && <span className="mono" style={{ fontSize: 9, padding: "1px 6px", border: "1.5px solid var(--yellow)", color: "var(--yellow)", textTransform: "uppercase", letterSpacing: "0.08em" }}>paid</span>}
          {locked && <span className="mono" style={{ fontSize: 9, padding: "1px 6px", border: "1.5px solid var(--ink-soft)", color: "var(--ink-soft)", textTransform: "uppercase" }}>locked</span>}
        </div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 1 }}>{sub}</div>
      </div>
      {children}
    </div>
  );
}

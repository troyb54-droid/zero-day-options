import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSettings, useSetups } from "../hooks/useAppData";
import { stageTrade, logSkip } from "../lib/actions";
import { MonoLabel, MiniStat, InkButton } from "../components/ui";
import { Pill } from "../components/ui";
import { INDEX_META, type DailySetup, type IndexCode } from "../types";
import { indexDisplay, money, money2 } from "../lib/format";

export default function StageTicket() {
  const [params] = useSearchParams();
  const indexParam = (params.get("index") as IndexCode) || "NDX";
  const { settings } = useSettings();
  const { data: setups } = useSetups(settings);
  const navigate = useNavigate();

  const setup = useMemo(
    () => setups?.find((s) => s.index === indexParam)?.setup ?? null,
    [setups, indexParam],
  );

  if (!setup) {
    return (
      <div className="mono" style={{ padding: 40, color: "var(--ink-soft)" }}>
        no active setup for {indexParam}. <button onClick={() => navigate("/")} style={linkBtn}>← cockpit</button>
      </div>
    );
  }

  if (setup.signal === "red") return <SkipLog setup={setup} />;
  return <Ticket setup={setup} />;
}

function Ticket({ setup }: { setup: DailySetup }) {
  const navigate = useNavigate();
  const rec = setup.recommendation!;
  const meta = INDEX_META[setup.index];
  const [filled, setFilled] = useState(rec.limitPrice.toFixed(2));
  const winners = Math.round(setup.cohort.winRate * setup.cohort.n);

  const ticketText = [
    `${meta.label} (${setup.index})`,
    `BUY TO OPEN  CALL ${rec.strike}`,
    `0DTE (today)  QTY ${rec.contracts}  LIMIT $${rec.limitPrice.toFixed(2)}  DAY`,
  ].join("\n");

  const onTrack = async () => {
    const price = parseFloat(filled);
    if (!isFinite(price) || price <= 0) return;
    await stageTrade(setup, price, rec.contracts);
    navigate("/live");
  };

  return (
    <div>
      <Breadcrumb title="stage trade · self-managed" right="snapshot 15:30 · AH opens 16:00" />

      {/* verdict carry-forward */}
      <div
        style={{
          background: `var(--${setup.signal}-bg)`,
          border: `2.5px solid var(--${setup.signal})`,
          padding: "14px 18px",
          marginBottom: 16,
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          alignItems: "center",
          gap: 18,
        }}
        className="carry-grid"
      >
        <div>
          <MonoLabel color={`var(--${setup.signal})`} style={{ letterSpacing: "0.15em" }}>
            verdict carried forward
          </MonoLabel>
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1, color: `var(--${setup.signal})`, letterSpacing: -0.5, marginTop: 4 }}>
            {setup.verdict}
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
          <MiniStat k="win" v={`${Math.round(setup.cohort.winRate * 100)}%`} />
          <MiniStat k="avg" v={`+${setup.cohort.avgMagnitude}%`} />
          <MiniStat k="n" v={setup.cohort.n} />
        </div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textAlign: "right", maxWidth: 200, lineHeight: 1.4 }}>
          {winners} of {setup.cohort.n} prior matches closed higher
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 16 }} className="stage-grid">
        {/* the ticket */}
        <div className="stroke-thick" style={{ background: "var(--paper-2)", position: "relative" }}>
          <div className="mono" style={{ position: "absolute", top: -10, right: 14, background: "var(--ink)", color: "var(--paper)", fontSize: 10, padding: "2px 10px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            trade ticket
          </div>
          <div style={{ padding: 22 }}>
            <MonoLabel style={{ letterSpacing: "0.15em" }}>copy this into your broker</MonoLabel>
            <div
              className="mono"
              style={{ marginTop: 12, padding: "16px 18px", background: "var(--paper)", border: "1.5px solid var(--ink)", fontSize: 14, lineHeight: 1.85 }}
            >
              <Row k="symbol" v={`${meta.label} (${setup.index})`} />
              <Row k="action" v="BUY TO OPEN" bold />
              <Row k="contract" v={`CALL · strike ${rec.strike.toLocaleString()}`} bold />
              <Row k="expiry" v="0DTE (today)" />
              <Row k="quantity" v={`${rec.contracts} contracts`} bold />
              <Row k="order" v="LIMIT" />
              <Row k="limit px" v={`$${rec.limitPrice.toFixed(2)} · mid`} />
              <Row k="duration" v="DAY" />
              <div style={{ borderTop: "1.5px dashed var(--ink-ghost)", margin: "10px 0 6px" }} />
              <Row k="est cost" v={`≈ ${money(rec.estDebit)} debit · ${rec.contracts} × $${rec.limitPrice.toFixed(2)} × 100`} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
              <CopyButton text={ticketText} />
              <div className="stroke-dash" style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, color: "var(--ink-soft)" }}>
                share to broker app
              </div>
            </div>

            <div className="rule-dash" style={{ margin: "16px 0" }} />

            <MonoLabel style={{ letterSpacing: "0.15em" }}>once you've placed it</MonoLabel>
            <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4, lineHeight: 1.45 }}>
              Type the price you actually got filled at — slippage is fine, we just need it to track P/L.
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 8, alignItems: "center", marginTop: 10 }}>
              <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>filled @</span>
              <div className="stroke" style={{ padding: "4px 12px", background: "var(--paper)", display: "flex", alignItems: "center", gap: 4 }}>
                <span className="mono" style={{ fontSize: 16, fontWeight: 700 }}>$</span>
                <input
                  value={filled}
                  onChange={(e) => setFilled(e.target.value)}
                  inputMode="decimal"
                  className="mono"
                  style={{ border: "none", background: "transparent", fontSize: 16, fontWeight: 700, width: "100%", outline: "none" }}
                />
              </div>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>× {rec.contracts}</span>
            </div>

            <InkButton onClick={onTrack} style={{ marginTop: 14, width: "100%", textAlign: "center", padding: "12px 16px" }}>
              I placed it · start tracking →
            </InkButton>
            <div style={{ display: "flex", gap: 8, marginTop: 6, fontSize: 12 }}>
              <button onClick={() => navigate("/")} className="mono" style={{ ...linkBtn, flex: 1, textAlign: "left" }}>· cancel · changed my mind</button>
            </div>
          </div>
        </div>

        {/* right rail */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="sketch-box" style={{ padding: 14 }}>
            <MonoLabel style={{ letterSpacing: "0.1em" }}>why these numbers</MonoLabel>
            <ul style={{ margin: "8px 0 0 0", paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55 }}>
              <li>strike <b>{rec.strike.toLocaleString()} (OTM +{rec.otmPct}%)</b> matches the cohort's median magnitude</li>
              <li><b>{rec.contracts} contracts</b> = base size{rec.sizeMultiplier === 0.5 ? " × 0.5 (yellow)" : ""}, ≈ {money(rec.estDebit)} risk</li>
              <li>limit @ <b>mid</b> — saves slippage if filled, retry +0.02 if not</li>
            </ul>
          </div>

          <div className="sketch-box" style={{ padding: 14 }}>
            <MonoLabel style={{ letterSpacing: "0.1em" }}>your exit plan · I'll alert you</MonoLabel>
            <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }}>
              <ExitRule k="TP1" v={money2(rec.limitPrice * 1.5)} sub={`+${rec.tp1Pct}% · sell half`} />
              <ExitRule k="TP2" v={money2(rec.limitPrice * 2.0)} sub={`+${rec.tp2Pct}% · sell rest`} />
              <ExitRule k="STOP" v="15:55 ET" sub="exit at close · don't hold" />
              <ExitRule k="THESIS" v={`${indexDisplay(setup.index)} rolls −0.5%`} sub="I'll ping you · consider exit" />
            </div>
          </div>

          <div className="sketch-box" style={{ padding: 14 }}>
            <MonoLabel style={{ letterSpacing: "0.1em" }}>alerts</MonoLabel>
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              <Pill on>push</Pill>
              <Pill>SMS</Pill>
              <Pill>just check the app</Pill>
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 8 }}>
              away-from-screens mode: alerts only · no live view
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkipLog({ setup }: { setup: DailySetup }) {
  const navigate = useNavigate();
  const [note, setNote] = useState("Logged — cohort underperforms. Skip is correct.");
  const onLog = async () => {
    await logSkip(setup, note);
    navigate("/history");
  };
  return (
    <div style={{ maxWidth: 620 }}>
      <Breadcrumb title="log skip · self-managed" right="no position taken" />
      <div style={{ marginBottom: 16 }}>
        <div style={{ background: "var(--red-bg)", border: "2.5px solid var(--red)", padding: 20 }}>
          <MonoLabel color="var(--red)" style={{ letterSpacing: "0.15em" }}>verdict</MonoLabel>
          <div style={{ fontSize: 40, fontWeight: 700, color: "var(--red)", lineHeight: 1, marginTop: 6 }}>{setup.verdict}</div>
          <div style={{ fontSize: 13, marginTop: 10, opacity: 0.85 }}>
            {indexDisplay(setup.index)} · {Math.round(setup.cohort.winRate * 100)}% cohort hit rate on {setup.cohort.n} priors.
          </div>
        </div>
      </div>
      <div className="sketch-box" style={{ padding: 16 }}>
        <MonoLabel style={{ letterSpacing: "0.1em" }}>note · feeds the learning loop</MonoLabel>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          className="stroke"
          style={{ width: "100%", marginTop: 8, padding: 10, background: "var(--paper)", fontSize: 13, resize: "vertical" }}
        />
        <InkButton onClick={onLog} style={{ marginTop: 12, width: "100%", textAlign: "center" }}>
          log skip · move on →
        </InkButton>
      </div>
    </div>
  );
}

// ── small bits ──
function Breadcrumb({ title, right }: { title: string; right: string }) {
  const navigate = useNavigate();
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
      <button onClick={() => navigate("/")} className="mono" style={{ ...linkBtn, fontSize: 11 }}>← back to cockpit</button>
      <div style={{ fontSize: 20, fontWeight: 700 }}>{title}</div>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>{right}</span>
    </div>
  );
}

function Row({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 12 }}>
      <span style={{ color: "var(--ink-soft)", fontSize: 12 }}>{k}</span>
      <span style={{ fontWeight: bold ? 700 : 500, fontSize: 14 }}>{v}</span>
    </div>
  );
}

function ExitRule({ k, v, sub }: { k: string; v: string; sub: string }) {
  return (
    <div className="stroke" style={{ padding: "8px 10px", display: "grid", gridTemplateColumns: "60px 1fr auto", gap: 10, alignItems: "center" }}>
      <span className="mono" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>{k}</span>
      <span style={{ fontWeight: 600, fontSize: 13 }}>{v}</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textAlign: "right" }}>{sub}</span>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="stroke"
      style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, fontWeight: 600, background: "var(--paper)", cursor: "pointer" }}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard may be unavailable */
        }
      }}
    >
      {copied ? "✓ copied" : "⧉ copy ticket"}
    </button>
  );
}

const linkBtn: React.CSSProperties = {
  background: "transparent",
  border: "none",
  color: "var(--ink-soft)",
  cursor: "pointer",
  fontFamily: "var(--wf-font-mono)",
  padding: 0,
};

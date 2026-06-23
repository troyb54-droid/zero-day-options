import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useOpenTrade, useLiveQuote } from "../hooks/useAppData";
import { recordExit, saveJournal } from "../lib/actions";
import { openContracts, avgEntryPrice, tpPrice } from "../lib/pnl";
import { MonoLabel, InkButton, Pill } from "../components/ui";
import { indexDisplay, money, money2 } from "../lib/format";
import type { Feeling, Fill, FollowedPlan } from "../types";

const EXIT_REASONS: { id: Fill["reason"]; label: string }[] = [
  { id: "TP1", label: "TP1 hit · sold half" },
  { id: "TP2", label: "TP2 hit · sold rest" },
  { id: "STOP", label: "stop · time-based" },
  { id: "THESIS_BREAK", label: "thesis broke · early" },
  { id: "DISCRETIONARY", label: "I changed my mind" },
];

const FEELINGS: Feeling[] = ["calm", "tense", "greedy", "surprised"];
const PLANS: { id: FollowedPlan; label: string }[] = [
  { id: "yes", label: "yes · as planned" },
  { id: "early", label: "exited early" },
  { id: "held_past", label: "held past target" },
];

export default function ClosedJournal() {
  const [params] = useSearchParams();
  const mode = params.get("mode") === "half" ? "half" : "all";
  const trade = useOpenTrade();
  const navigate = useNavigate();
  const { data: price } = useLiveQuote(trade);

  const open = trade ? openContracts(trade.legs) : 0;
  const sellContracts = mode === "half" ? Math.max(1, Math.floor(open / 2)) : open;
  const entry = trade ? avgEntryPrice(trade.legs) : 0;

  const [reason, setReason] = useState<Fill["reason"]>(mode === "half" ? "TP1" : "TP2");
  const [fillStr, setFillStr] = useState("");
  const [plan, setPlan] = useState<FollowedPlan>("yes");
  const [feelings, setFeelings] = useState<Feeling[]>(["calm"]);
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  const fillPrice = parseFloat(fillStr) || price || tpPrice(entry, 50);
  const legPnl = useMemo(() => (fillPrice - entry) * sellContracts * 100, [fillPrice, entry, sellContracts]);
  const legPct = entry ? ((fillPrice - entry) / entry) * 100 : 0;

  if (!trade) {
    return (
      <div className="mono" style={{ padding: 40, color: "var(--ink-soft)" }}>
        no open position to close. <button onClick={() => navigate("/history")} style={linkBtn}>→ history</button>
      </div>
    );
  }

  if (done) {
    return (
      <div style={{ maxWidth: 520 }}>
        <div style={{ background: "var(--green-bg)", border: "2.5px solid var(--green)", padding: 22 }}>
          <MonoLabel color="var(--green)" style={{ letterSpacing: "0.15em" }}>logged · learning loop updated</MonoLabel>
          <div style={{ fontSize: 30, fontWeight: 700, color: "var(--green)", marginTop: 6 }}>
            {legPnl >= 0 ? "+" : ""}{money(legPnl)} · {legPct >= 0 ? "+" : ""}{legPct.toFixed(1)}%
          </div>
          <div style={{ fontSize: 13, marginTop: 8, opacity: 0.85 }}>
            Exit recorded against the cohort. {sellContracts < open ? "Runners still tracking." : "Position closed."}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <InkButton onClick={() => navigate("/history")}>view history →</InkButton>
          <button onClick={() => navigate("/")} className="stroke" style={{ padding: "11px 18px", cursor: "pointer", background: "var(--paper)" }}>cockpit</button>
        </div>
      </div>
    );
  }

  const onLog = async () => {
    const fill: Fill = {
      kind: "exit",
      reason,
      price: fillPrice,
      contracts: sellContracts,
      timestamp: new Date().toISOString(),
    };
    await recordExit(trade, fill);
    await saveJournal({
      tradeId: trade.id,
      followedPlan: plan,
      feeling: feelings,
      note,
      createdAt: new Date().toISOString(),
    });
    setDone(true);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        <button onClick={() => navigate("/live")} className="mono" style={{ ...linkBtn, fontSize: 11 }}>← live</button>
        <div style={{ fontSize: 20, fontWeight: 700 }}>
          log your exit · {indexDisplay(trade.index)} {trade.strike.toLocaleString()}c
        </div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>tap when you've sold in your broker</span>
      </div>

      {/* exit reason chips */}
      <div className="sketch-box" style={{ padding: 18, marginBottom: 14 }}>
        <MonoLabel style={{ letterSpacing: "0.1em" }}>why are you exiting?</MonoLabel>
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          {EXIT_REASONS.map((r) => (
            <Pill key={r.id} on={reason === r.id} onClick={() => setReason(r.id)}>{r.label}</Pill>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 14 }} className="closed-grid">
        {/* fill receipt */}
        <div className="stroke-thick" style={{ background: "var(--paper-2)", padding: 22, position: "relative" }}>
          <div className="mono" style={{ position: "absolute", top: -10, right: 14, background: "var(--ink)", color: "var(--paper)", fontSize: 10, padding: "2px 10px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            exit receipt
          </div>
          <MonoLabel style={{ letterSpacing: "0.15em" }}>fill details</MonoLabel>

          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", rowGap: 12, columnGap: 14, alignItems: "center", marginTop: 14 }}>
            <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>action</span>
            <div className="stroke" style={{ padding: "8px 12px", background: "var(--paper)", fontSize: 14, fontWeight: 700 }}>
              SELL TO CLOSE · {sellContracts} of {open} contracts
            </div>

            <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>filled @</span>
            <div className="stroke" style={{ padding: "6px 12px", background: "var(--paper)", display: "flex", alignItems: "center", gap: 4 }}>
              <span className="mono" style={{ fontSize: 16, fontWeight: 700 }}>$</span>
              <input
                value={fillStr}
                onChange={(e) => setFillStr(e.target.value)}
                placeholder={(price ?? tpPrice(entry, 50)).toFixed(2)}
                inputMode="decimal"
                className="mono"
                style={{ border: "none", background: "transparent", fontSize: 16, fontWeight: 700, width: 90, outline: "none" }}
              />
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>· live {money2(price ?? 0)}</span>
            </div>

            <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>P/L</span>
            <div
              className="stroke"
              style={{ padding: "10px 12px", background: legPnl >= 0 ? "var(--green-bg)" : "var(--red-bg)", color: legPnl >= 0 ? "var(--green)" : "var(--red)", fontSize: 18, fontWeight: 700, border: `2px solid var(--${legPnl >= 0 ? "green" : "red"})` }}
            >
              {legPnl >= 0 ? "+" : ""}{money(legPnl)} · {legPct >= 0 ? "+" : ""}{legPct.toFixed(1)}% on this leg
            </div>
          </div>

          <InkButton onClick={onLog} style={{ marginTop: 18, width: "100%", textAlign: "center" }}>
            {sellContracts < open ? "log fill · keep tracking runners →" : "log fill · close position →"}
          </InkButton>
        </div>

        {/* journal capture */}
        <div className="sketch-box" style={{ padding: 18 }}>
          <MonoLabel style={{ letterSpacing: "0.1em" }}>journal · 30s capture</MonoLabel>
          <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>optional · feeds the learning loop.</div>

          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>did you follow the plan?</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {PLANS.map((p) => (
                  <Pill key={p.id} on={plan === p.id} onClick={() => setPlan(p.id)}>{p.label}</Pill>
                ))}
              </div>
            </div>
            <div>
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>how did it feel?</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {FEELINGS.map((f) => (
                  <Pill
                    key={f}
                    on={feelings.includes(f)}
                    onClick={() => setFeelings((cur) => (cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f]))}
                  >
                    {f}
                  </Pill>
                ))}
              </div>
            </div>
            <div>
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>note · 1 line (optional)</div>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder="rolled exactly as the cohort suggested…"
                className="stroke"
                style={{ width: "100%", padding: 10, background: "var(--paper)", fontSize: 13, resize: "vertical" }}
              />
            </div>
          </div>

          <div className="rule-dash" style={{ margin: "14px 0" }} />
          <MonoLabel style={{ letterSpacing: "0.1em" }}>what the app learns</MonoLabel>
          <ul style={{ margin: "6px 0 0 0", paddingLeft: 18, fontSize: 12, lineHeight: 1.55 }}>
            <li>this outcome joins the {indexDisplay(trade.index)} cohort (n grows by 1)</li>
            <li>your exit discipline streak updates from the journal</li>
            <li>median TP1 hit-time recalculated</li>
          </ul>
        </div>
      </div>
    </div>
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

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSettings, useSetups, type IndexSetup } from "../hooks/useAppData";
import { VerdictBand, type Caution } from "../components/VerdictBand";
import { Track2Panel } from "../components/Track2Panel";
import { Stat, MonoLabel, InkButton, GhostButton } from "../components/ui";
import { track2IsHot } from "../track2/track2";
import { INDEX_META, type DailySetup, type IndexCode } from "../types";
import { indexDisplay, pct } from "../lib/format";
import { TRIGGER_THRESHOLD } from "../engine/signalEngine";

function subheadFor(s: DailySetup): string {
  const winners = Math.round(s.cohort.winRate * s.cohort.n);
  if (s.signal === "green")
    return `${winners} of ${s.cohort.n} prior matches closed higher · entry window opens 16:00.`;
  if (s.signal === "yellow")
    return `Edges exist but thin (${winners}/${s.cohort.n}) · half size or tighter TP · good for pattern-learning.`;
  return `Cohort underperforms — only ${winners} of ${s.cohort.n} closed higher. Friday/IV combo is the worst on record.`;
}

function cautionFor(s: DailySetup): Caution | null {
  if (!track2IsHot(s.track2)) return null;
  const flag = s.track2.flags[0] ?? "macro event near";
  const msg =
    s.signal === "red"
      ? `${flag} — already aligned with skip.`
      : s.signal === "yellow"
        ? `${flag}. Already sized down — wait or take half.`
        : `${flag}. Could derail the bounce.`;
  return { message: msg, action: "delay 30m" };
}

export default function Cockpit() {
  const { settings } = useSettings();
  const { data: setups, isLoading } = useSetups(settings);
  const [selected, setSelected] = useState<string | null>(null);
  const navigate = useNavigate();

  const list = setups ?? [];
  const active: IndexSetup | undefined = useMemo(() => {
    if (selected) return list.find((s) => s.index === selected);
    return list.find((s) => s.setup) ?? list[0];
  }, [list, selected]);

  if (isLoading || !active) {
    return <div className="mono" style={{ padding: 40, color: "var(--ink-soft)" }}>computing today's setup…</div>;
  }

  return (
    <div>
      {/* index selector */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {list.map((s) => {
          const isActive = s.index === active.index;
          const sig = s.setup?.signal;
          return (
            <button
              key={s.index}
              onClick={() => setSelected(s.index)}
              className="mono"
              style={{
                fontSize: 12,
                padding: "6px 12px",
                border: "1.5px solid var(--rule)",
                background: isActive ? "var(--ink)" : "var(--paper)",
                color: isActive ? "var(--paper)" : "var(--ink)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                className={`dot ${sig ? `dot-${sig}` : ""}`}
                style={!sig ? { background: "var(--paper-2)" } : undefined}
              />
              {indexDisplay(s.index)}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: settings.indices.length ? "minmax(0,1fr) 220px" : "1fr",
          gap: 18,
          alignItems: "start",
        }}
        className="cockpit-grid"
      >
        <div className="sketch-box" style={{ padding: 24, minHeight: 480 }}>
          {active.setup ? (
            <SetupView setup={active.setup} onStage={() => navigate(`/stage?index=${active.index}`)} />
          ) : (
            <WatchingView index={active.index} intradayPct={active.intradayPct} />
          )}
        </div>
        {active.setup && <Track2Panel track2={active.setup.track2} />}
        {!active.setup && (
          <Track2Panel
            track2={{ vix: 18.4, fedProximityDays: null, cpiProximityDays: null, earningsRisk: "med", flags: [] }}
          />
        )}
      </div>
    </div>
  );
}

function SetupView({ setup, onStage }: { setup: DailySetup; onStage: () => void }) {
  const meta = INDEX_META[setup.index];
  return (
    <>
      <MonoLabel style={{ letterSpacing: "0.12em" }}>
        {indexDisplay(setup.index)} · {pct(setup.intradayPct)} · snapshot 15:30 ET
      </MonoLabel>
      <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1 }}>
        {indexDisplay(setup.index)}
      </div>
      <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>
        {meta.label} · {meta.etf} · 0DTE
      </div>

      <div style={{ marginTop: 20, marginBottom: 20 }}>
        <VerdictBand
          signal={setup.signal}
          verdict={setup.verdict}
          subhead={subheadFor(setup)}
          caution={cautionFor(setup)}
        />
      </div>

      <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
        <Stat k="win" v={`${Math.round(setup.cohort.winRate * 100)}%`} />
        <Stat k="avg" v={pct(setup.cohort.avgMagnitude, 1)} />
        <Stat k="n" v={setup.cohort.n} />
        <Stat k="last 5" v={setup.cohort.last5} />
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
        {setup.signal === "red" ? (
          <>
            <InkButton onClick={onStage}>skip · log ↗</InkButton>
            <GhostButton>show why</GhostButton>
          </>
        ) : (
          <>
            <InkButton onClick={onStage}>stage 0DTE call →</InkButton>
            <GhostButton>history</GhostButton>
          </>
        )}
      </div>
    </>
  );
}

function WatchingView({ index, intradayPct }: { index: IndexCode; intradayPct: number }) {
  const threshold = TRIGGER_THRESHOLD;
  const gapAbs = Math.abs(threshold - intradayPct).toFixed(2);
  const progress = Math.min(100, Math.max(0, (intradayPct / threshold) * 100));
  return (
    <>
      <MonoLabel style={{ letterSpacing: "0.12em" }}>
        no qualifying signal · watching · snapshot 15:30 ET
      </MonoLabel>
      <div style={{ fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1, color: "var(--ink-soft)" }}>
        {indexDisplay(index)}
      </div>

      {/* neutral dashed verdict */}
      <div
        style={{
          background: "var(--paper-2)",
          border: "2.5px dashed var(--rule)",
          padding: 28,
          marginTop: 20,
        }}
      >
        <MonoLabel style={{ letterSpacing: "0.15em" }}>verdict</MonoLabel>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 0.95, marginTop: 6, letterSpacing: -1.5 }}>
          SIT IT OUT
        </div>
        <div style={{ fontSize: 15, color: "var(--ink)", marginTop: 12, lineHeight: 1.4, opacity: 0.85 }}>
          Nothing qualifies — but {indexDisplay(index)} is {gapAbs}% from the −1.0% threshold.
        </div>
      </div>

      {/* watching stripe */}
      <div
        style={{
          background: "var(--ink)",
          color: "var(--paper)",
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          className="mono"
          style={{
            width: 26,
            height: 26,
            border: "2px solid var(--paper)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 14,
            flexShrink: 0,
          }}
        >
          ◔
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700, opacity: 0.7 }}>
            watching
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
            {pct(intradayPct)} · {gapAbs}% from threshold · alert if it crosses.
          </div>
        </div>
      </div>

      {/* threshold rail */}
      <div style={{ marginTop: 22 }}>
        <MonoLabel style={{ letterSpacing: "0.1em", marginBottom: 6 }}>distance to threshold</MonoLabel>
        <div style={{ position: "relative", height: 18, background: "var(--paper-2)", border: "1.5px solid var(--rule)" }}>
          <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: `${progress}%`, background: "var(--ink)" }} />
          <div style={{ position: "absolute", top: -4, bottom: -4, right: -1, width: 3, background: "var(--green)" }} />
        </div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <span>{pct(intradayPct)}</span>
          <span>{threshold.toFixed(2)}%</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 28, marginTop: 24, flexWrap: "wrap" }}>
        <Stat k="if it crosses" v="signal" />
        <Stat k="auto-stage" v="ON" />
        <Stat k="alert by" v="15:30" />
      </div>
    </>
  );
}

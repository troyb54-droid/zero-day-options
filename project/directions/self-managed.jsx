// Self-managed execution flow.
// User has no broker handoff — app produces a ticket, they place it themselves,
// then app babysits the position with an exit ladder + alerts.
// Three screens: Ticket → Live Position → Self-logged Close.

// ─────────────────────────────────────────────────────────────
// SCREEN 1 — STAGE TICKET
// "Here's the order. Copy it. Place it. Tell me when you're filled."
// ─────────────────────────────────────────────────────────────
function SelfManagedTicket({ signal = "green" }) {
  const sig = signal === "red" ? "yellow" : signal;
  const verdict = sig === "green" ? "TAKE THE TRADE" : "DECENT — SIZE DOWN";
  const winRate = sig === "green" ? 82 : 64;
  const n = sig === "green" ? 57 : 41;
  const strike = sig === "green" ? "21,350" : "21,300";
  const offset = sig === "green" ? "0.8" : "0.6";
  const px = sig === "green" ? "2.24" : "2.18";
  const total = sig === "green" ? 920 : 460;
  const contracts = sig === "green" ? 4 : 2;

  return (
    <div className="wf" style={{ padding: 24 }}>
      {/* breadcrumb */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>← back to cockpit</span>
        <div style={{ fontSize: 20, fontWeight: 700 }}>stage trade · self-managed</div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>tue · 14:08 ET · AH opens 16:00</span>
      </div>

      {/* verdict band carry-forward — same DNA */}
      <div style={{
        background: `var(--${sig}-bg)`,
        border: `2.5px solid var(--${sig})`,
        padding: "14px 18px",
        marginBottom: 16,
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center",
        gap: 18,
      }}>
        <div>
          <div className="mono" style={{ fontSize: 10, color: `var(--${sig})`, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>verdict carried forward</div>
          <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1, color: `var(--${sig})`, letterSpacing: -0.5, marginTop: 4 }}>{verdict}</div>
        </div>
        <div style={{ display: "flex", gap: 18, justifyContent: "center" }}>
          <MiniK k="win" v={`${winRate}%`} />
          <MiniK k="avg" v={sig === "green" ? "+2.3%" : "+1.4%"} />
          <MiniK k="n" v={n} />
        </div>
        <div className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", textAlign: "right", maxWidth: 200, lineHeight: 1.4 }}>
          {sig === "green" ? "47 of 57 prior matches closed higher" : "edges thin · half size · pattern-learning"}
        </div>
      </div>

      {/* MAIN GRID — ticket left, instructions right */}
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 16 }}>
        {/* ─── LEFT · the actual ticket ─── */}
        <div className="stroke-thick" style={{ background: "var(--paper-2)", padding: 0, position: "relative" }}>
          {/* corner stamp */}
          <div className="mono" style={{ position: "absolute", top: -10, right: 14, background: "var(--ink)", color: "var(--paper)", fontSize: 10, padding: "2px 10px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            trade ticket
          </div>

          <div style={{ padding: 22 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em" }}>copy this into your broker</div>

            {/* the ticket — monospaced like a receipt */}
            <div className="mono" style={{
              marginTop: 12,
              padding: "16px 18px",
              background: "var(--paper)",
              border: "1.5px solid var(--ink)",
              fontSize: 14,
              lineHeight: 1.85,
            }}>
              <Row k="symbol"   v="NDX (Nasdaq-100 Index)" />
              <Row k="action"   v="BUY TO OPEN" bold />
              <Row k="contract" v={`CALL · strike ${strike}`} bold />
              <Row k="expiry"   v="2025-XX-XX  ·  0DTE (today)" />
              <Row k="quantity" v={`${contracts} contracts`} bold />
              <Row k="order"    v="LIMIT" />
              <Row k="limit px" v={`$${px}  ·  mid (bid 2.20 / ask 2.28)`} />
              <Row k="duration" v="DAY" />
              <div style={{ borderTop: "1.5px dashed var(--ink-ghost)", margin: "10px 0 6px" }} />
              <Row k="est cost" v={`≈ $${total} debit  ·  ${contracts} × $${px} × 100`} />
            </div>

            {/* copy / paste affordances */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
              <div className="stroke" style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, fontWeight: 600, background: "var(--paper)" }}>
                ⧉ copy ticket
              </div>
              <div className="stroke-dash" style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, color: "var(--ink-soft)" }}>
                share to broker app
              </div>
            </div>

            <div className="rule-dash" style={{ margin: "16px 0" }} />

            {/* fill confirmation — the bridge from "I have a ticket" to "I have a position" */}
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em" }}>
              once you've placed it
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4, lineHeight: 1.45 }}>
              Type the price you actually got filled at — slippage is fine, we just need it to track P/L correctly.
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 8, alignItems: "center", marginTop: 10 }}>
              <span className="mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>filled @</span>
              <div className="stroke" style={{ padding: "8px 12px", background: "var(--paper)", fontFamily: "var(--wf-font-mono, monospace)", fontSize: 16, fontWeight: 700 }}>
                $ <span style={{ borderBottom: "1.5px dashed var(--ink-ghost)", padding: "0 4px" }}>2.28</span>
              </div>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>× {contracts}</span>
            </div>

            <div className="stroke-thick" style={{
              marginTop: 14,
              padding: "12px 16px",
              background: "var(--ink)",
              color: "var(--paper)",
              textAlign: "center",
              fontWeight: 700,
              fontSize: 15,
            }}>
              I placed it · start tracking →
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 6, fontSize: 12 }}>
              <span className="mono" style={{ color: "var(--ink-soft)", flex: 1 }}>· cancel · changed my mind</span>
              <span className="mono" style={{ color: "var(--ink-soft)" }}>· skipped (tell me why)</span>
            </div>
          </div>
        </div>

        {/* ─── RIGHT · sizing source + exit plan + alerts ─── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="sketch-box" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>why these numbers</div>
            <ul style={{ margin: "8px 0 0 0", paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55 }}>
              <li>strike <b>{strike} (OTM +{offset}%)</b> matches the cohort's median magnitude</li>
              <li><b>{contracts} contracts</b> = base size{sig === "yellow" ? " × 0.5 (yellow)" : ""}, ≈ ${total} risk</li>
              <li>limit @ <b>mid</b> — saves slippage if filled, retry +0.02 if not</li>
            </ul>
          </div>

          <div className="sketch-box" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>your exit plan · I'll alert you</div>
            <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }}>
              <Rule2 k="TP1" v={`$${(parseFloat(px) * 1.5).toFixed(2)}`} sub="+50% · sell half" active />
              <Rule2 k="TP2" v={`$${(parseFloat(px) * 2.0).toFixed(2)}`} sub="+100% · sell rest" active />
              <Rule2 k="STOP" v="15:55 ET" sub="exit at close · don't hold" active />
              <Rule2 k="THESIS" v="NDX rolls −0.5%" sub="I'll ping you · consider exit" active />
            </div>
          </div>

          <div className="sketch-box" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>alerts</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              <Pill on>push</Pill>
              <Pill>SMS</Pill>
              <Pill>email</Pill>
              <Pill>just check the app</Pill>
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 8 }}>away-from-screens mode: alerts only · no live view</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCREEN 2 — LIVE POSITION
// The exit-ladder coach. Big P/L, where TP1/TP2/STOP sit, what to do.
// ─────────────────────────────────────────────────────────────
function SelfManagedLive() {
  // simulate mid-trade — entered at 2.28, currently 2.91 (+27.6%)
  const entry = 2.28;
  const cur = 2.91;
  const tp1 = 3.42;
  const tp2 = 4.56;
  const contracts = 4;
  const pnlPx = ((cur - entry) * contracts * 100).toFixed(0);
  const pnlPct = (((cur - entry) / entry) * 100).toFixed(1);
  const progressToTp1 = Math.min(100, ((cur - entry) / (tp1 - entry)) * 100);

  return (
    <div className="wf" style={{ padding: 24 }}>
      {/* breadcrumb */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>← cockpit</span>
        <div style={{ fontSize: 20, fontWeight: 700 }}>live · NDX 21,350c · 0DTE</div>
        <span className="pill mono" style={{ fontSize: 10, padding: "2px 8px", background: "var(--green-bg)", color: "var(--green)", border: "1.5px solid var(--green)", fontWeight: 700, letterSpacing: "0.1em" }}>OPEN</span>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>entered AH 16:04 · now 09:48 ET · 6h 12m to close</span>
      </div>

      {/* HERO P/L band */}
      <div style={{
        background: "var(--green-bg)",
        border: "2.5px solid var(--green)",
        padding: "20px 24px",
        marginBottom: 14,
        display: "grid",
        gridTemplateColumns: "1.2fr 1fr",
        alignItems: "center",
        gap: 18,
      }}>
        <div>
          <div className="mono" style={{ fontSize: 10, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>unrealized · ${contracts} × NDX 21,350c</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 4 }}>
            <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1, color: "var(--green)", letterSpacing: -2 }}>+${pnlPx}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "var(--green)" }}>+{pnlPct}%</div>
          </div>
          <div className="mono" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>entry $2.28 · now <b style={{ color: "var(--ink)" }}>$2.91</b> · last tick 2s ago</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          <MiniK k="entry" v="$2.28" />
          <MiniK k="now" v="$2.91" />
          <MiniK k="best" v="$2.94" />
          <MiniK k="risk" v="$912" />
          <MiniK k="reward" v={`+$${pnlPx}`} green />
          <MiniK k="held" v="17h 44m" />
        </div>
      </div>

      {/* MAIN GRID — exit ladder + chart */}
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 14 }}>
        {/* ─── LEFT · exit ladder ─── */}
        <div className="sketch-box" style={{ padding: 18 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>exit ladder · self-managed</div>
          <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>
            you're <b style={{ color: "var(--ink)" }}>{progressToTp1.toFixed(0)}%</b> of the way to TP1 — ${(tp1 - cur).toFixed(2)} away
          </div>

          {/* the ladder visual — vertical bar with markers */}
          <div style={{ position: "relative", marginTop: 18, height: 280, paddingLeft: 12 }}>
            {/* axis line */}
            <div style={{ position: "absolute", left: 80, top: 0, bottom: 0, width: 3, background: "var(--ink)" }} />

            {/* TP2 marker */}
            <LadderMark pos={5}   k="TP2" px={`$${tp2.toFixed(2)}`} pct="+100%" sub="sell rest" tone="green" dim />
            {/* TP1 marker */}
            <LadderMark pos={32}  k="TP1" px={`$${tp1.toFixed(2)}`} pct="+50%" sub="sell 2" tone="green" />
            {/* CURRENT marker — the moving one */}
            <LadderMark pos={56}  k="NOW" px={`$${cur.toFixed(2)}`} pct={`+${pnlPct}%`} sub="" tone="ink" current />
            {/* ENTRY marker */}
            <LadderMark pos={72}  k="entry" px={`$${entry.toFixed(2)}`} pct="0%" sub="filled 16:04" tone="ink-soft" />
            {/* STOP marker */}
            <LadderMark pos={92}  k="STOP" px="15:55 ET" pct="time" sub="don't hold to expiry" tone="red" dim />
          </div>

          <div className="rule-dash" style={{ margin: "10px 0" }} />

          {/* manual override actions */}
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>or exit now</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
            <div className="stroke-thick" style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, fontWeight: 700 }}>sell half · log fill</div>
            <div className="stroke-thick" style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, fontWeight: 700, background: "var(--ink)", color: "var(--paper)" }}>close all · log fill</div>
          </div>
        </div>

        {/* ─── RIGHT · chart + alerts log ─── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="sketch-box" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>premium · since fill</div>
            <svg viewBox="0 0 400 140" style={{ width: "100%", height: 140, marginTop: 8 }}>
              {/* reference lines */}
              <line x1="0" y1="20" x2="400" y2="20" stroke="var(--green)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
              <text x="6" y="16" fontSize="9" fontFamily="monospace" fill="var(--green)">TP2 $4.56</text>
              <line x1="0" y1="55" x2="400" y2="55" stroke="var(--green)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
              <text x="6" y="51" fontSize="9" fontFamily="monospace" fill="var(--green)">TP1 $3.42</text>
              <line x1="0" y1="120" x2="400" y2="120" stroke="var(--ink-soft)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
              <text x="6" y="116" fontSize="9" fontFamily="monospace" fill="var(--ink-soft)">entry $2.28</text>

              {/* the price line */}
              <path d="M0 120 L 30 118 L 60 110 L 90 105 L 130 95 L 170 85 L 210 92 L 250 80 L 290 75 L 330 78 L 380 70" stroke="var(--ink)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              {/* current dot */}
              <circle cx="380" cy="70" r="5" fill="var(--green)" stroke="var(--ink)" strokeWidth="1.5" />
              <text x="320" y="62" fontSize="10" fontFamily="monospace" fill="var(--ink)" fontWeight="700">$2.91 now</text>
            </svg>
          </div>

          <div className="sketch-box" style={{ padding: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>alert log</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8, fontSize: 12 }}>
              <AlertRow t="16:04" k="filled" v="bought 4 × NDX 21,350c @ $2.28" />
              <AlertRow t="16:31" k="rolling" v="NDX +0.3% AH · thesis intact" />
              <AlertRow t="09:34" k="info" v="opened +$76 · holding through TP1" tone="green" />
              <AlertRow t="09:48" k="now" v="approaching TP1 · 56% there" tone="green" current />
            </div>
            <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 10 }}>next alert: TP1 hit OR thesis break OR 15:30 ET (close warning)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCREEN 3 — CLOSED · SELF-LOGGED
// You exited. Tell the app what you got. It logs + learns.
// ─────────────────────────────────────────────────────────────
function SelfManagedClosed() {
  return (
    <div className="wf" style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>← cockpit</span>
        <div style={{ fontSize: 20, fontWeight: 700 }}>log your exit · NDX 21,350c</div>
        <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: "auto" }}>tap when you've sold in your broker</span>
      </div>

      {/* exit reason chips — tappable */}
      <div className="sketch-box" style={{ padding: 18, marginBottom: 14 }}>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>why are you exiting?</div>
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          <Pill on>TP1 hit · sold half</Pill>
          <Pill>TP2 hit · sold rest</Pill>
          <Pill>stop · time-based</Pill>
          <Pill>thesis broke · early</Pill>
          <Pill>I changed my mind</Pill>
          <Pill>other...</Pill>
        </div>
      </div>

      {/* fill entry — the receipt */}
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 14 }}>
        <div className="stroke-thick" style={{ background: "var(--paper-2)", padding: 22, position: "relative" }}>
          <div className="mono" style={{ position: "absolute", top: -10, right: 14, background: "var(--ink)", color: "var(--paper)", fontSize: 10, padding: "2px 10px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            exit receipt
          </div>

          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em" }}>fill details</div>

          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", rowGap: 12, columnGap: 14, alignItems: "center", marginTop: 14, fontFamily: "var(--wf-font-mono, monospace)" }}>
            <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>action</span>
            <div className="stroke" style={{ padding: "8px 12px", background: "var(--paper)", fontSize: 14, fontWeight: 700 }}>SELL TO CLOSE · 2 of 4 contracts</div>

            <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>filled @</span>
            <div className="stroke" style={{ padding: "8px 12px", background: "var(--paper)", fontSize: 16, fontWeight: 700 }}>
              $ <span style={{ borderBottom: "1.5px dashed var(--ink-ghost)", padding: "0 6px" }}>3.44</span>
              <span style={{ fontSize: 11, color: "var(--ink-soft)", marginLeft: 10, fontWeight: 400 }}>(your broker · target was $3.42)</span>
            </div>

            <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>time</span>
            <div className="stroke" style={{ padding: "8px 12px", background: "var(--paper)", fontSize: 14 }}>09:51 ET <span style={{ color: "var(--ink-soft)", marginLeft: 8 }}>· 17h 47m held</span></div>

            <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>P/L</span>
            <div className="stroke" style={{ padding: "10px 12px", background: "var(--green-bg)", color: "var(--green)", fontSize: 18, fontWeight: 700, border: "2px solid var(--green)" }}>+$232 · +50.9% on this leg</div>
          </div>

          <div className="rule-dash" style={{ margin: "16px 0" }} />

          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.15em" }}>remaining position · 2 contracts open</div>
          <div style={{ fontSize: 13, marginTop: 6, color: "var(--ink-soft)" }}>
            tracking continues for the runners. TP2 at $4.56, time stop at 15:55.
          </div>

          <div className="stroke-thick" style={{
            marginTop: 14,
            padding: "12px 16px",
            background: "var(--ink)",
            color: "var(--paper)",
            textAlign: "center",
            fontWeight: 700,
            fontSize: 15,
          }}>
            log fill · keep tracking the runners →
          </div>
        </div>

        {/* journal capture */}
        <div className="sketch-box" style={{ padding: 18 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>journal · 30s capture</div>
          <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>
            optional · feeds the learning loop. Skipping is fine.
          </div>

          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>did you follow the plan?</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <Pill on>yes · TP1 as planned</Pill>
                <Pill>exited early</Pill>
                <Pill>held past target</Pill>
              </div>
            </div>

            <div>
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>how did it feel?</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <Pill>calm</Pill>
                <Pill on>tense at open</Pill>
                <Pill>greedy</Pill>
                <Pill>surprised</Pill>
              </div>
            </div>

            <div>
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>note · 1 line (optional)</div>
              <div className="stroke" style={{ padding: 10, background: "var(--paper)", fontSize: 13, color: "var(--ink-soft)", fontStyle: "italic", minHeight: 50 }}>
                pre-mkt rolled exactly as cohort suggested · 50% in 18h is the dream case, runners might overcook · …
              </div>
            </div>
          </div>

          <div className="rule-dash" style={{ margin: "14px 0" }} />

          <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>what the app learned</div>
          <ul style={{ margin: "6px 0 0 0", paddingLeft: 18, fontSize: 12, lineHeight: 1.55 }}>
            <li>cohort win-rate updates: <b>82% → 83%</b> (n=58)</li>
            <li>median TP1 hit time: <b>17h 30m → 17h 44m</b></li>
            <li>your exit discipline streak: <b>4 trades following plan</b></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// helpers
// ─────────────────────────────────────────────────────────────
function Row({ k, v, bold }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 12 }}>
      <span style={{ color: "var(--ink-soft)", fontSize: 12 }}>{k}</span>
      <span style={{ fontWeight: bold ? 700 : 500, fontSize: 14 }}>{v}</span>
    </div>
  );
}

function MiniK({ k, v, green }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
      <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2, lineHeight: 1, color: green ? "var(--green)" : "var(--ink)" }}>{v}</div>
    </div>
  );
}

function Rule2({ k, v, sub, active }) {
  return (
    <div className={active ? "stroke" : "stroke-dash"} style={{ padding: "8px 10px", display: "grid", gridTemplateColumns: "60px 1fr auto", gap: 10, alignItems: "center", opacity: active ? 1 : 0.55 }}>
      <span className="mono" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>{k}</span>
      <span style={{ fontWeight: 600, fontSize: 13 }}>{v}</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--ink-soft)", textAlign: "right" }}>{sub}</span>
    </div>
  );
}

function Pill({ children, on }) {
  return (
    <span className={on ? "pill mono" : "stroke-dash mono"} style={{
      fontSize: 11,
      padding: "5px 10px",
      background: on ? "var(--ink)" : "transparent",
      color: on ? "var(--paper)" : "var(--ink-soft)",
      fontWeight: on ? 700 : 400,
      borderRadius: 0,
    }}>{children}</span>
  );
}

function LadderMark({ pos, k, px, pct, sub, tone, current, dim }) {
  // pos = 0..100 as % of the 280px-tall axis
  const color = tone === "green" ? "var(--green)" : tone === "red" ? "var(--red)" : tone === "ink-soft" ? "var(--ink-soft)" : "var(--ink)";
  const bg = tone === "green" ? "var(--green-bg)" : tone === "red" ? "var(--red-bg)" : "var(--paper)";
  return (
    <div style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: `${pos}%`,
      transform: "translateY(-50%)",
      display: "grid",
      gridTemplateColumns: "70px 24px 1fr",
      gap: 8,
      alignItems: "center",
      opacity: dim ? 0.45 : 1,
    }}>
      <div style={{ textAlign: "right" }}>
        <div className="mono" style={{ fontSize: 11, fontWeight: 700, color, textTransform: "uppercase", letterSpacing: "0.05em" }}>{k}</div>
        <div className="mono" style={{ fontSize: 10, color: "var(--ink-soft)" }}>{pct}</div>
      </div>
      {/* tick / arrow on the axis */}
      <div style={{ position: "relative", height: 24 }}>
        {current ? (
          <div style={{
            position: "absolute", left: -2, top: 6, width: 0, height: 0,
            borderTop: "8px solid transparent",
            borderBottom: "8px solid transparent",
            borderLeft: `12px solid ${color}`,
          }} />
        ) : (
          <div style={{
            position: "absolute", left: -8, top: 11, width: 24, height: 3, background: color,
          }} />
        )}
      </div>
      <div className={current ? "stroke-thick" : "stroke"} style={{
        padding: "6px 12px",
        background: current ? color : bg,
        color: current ? "var(--paper)" : "var(--ink)",
        display: "flex",
        alignItems: "baseline",
        gap: 10,
      }}>
        <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>{px}</span>
        {sub && <span className="mono" style={{ fontSize: 10, color: current ? "var(--paper)" : "var(--ink-soft)", opacity: current ? 0.85 : 1 }}>{sub}</span>}
      </div>
    </div>
  );
}

function AlertRow({ t, k, v, tone, current }) {
  const color = tone === "green" ? "var(--green)" : "var(--ink)";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "50px 70px 1fr", gap: 8, alignItems: "baseline", padding: "4px 0", borderBottom: "1px dashed var(--ink-ghost)" }}>
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-soft)" }}>{t}</span>
      <span className="mono" style={{ fontSize: 10, color, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>{k}{current && " ●"}</span>
      <span style={{ fontSize: 12, color: current ? "var(--ink)" : "var(--ink-soft)", fontWeight: current ? 600 : 400 }}>{v}</span>
    </div>
  );
}

Object.assign(window, {
  SelfManagedTicket,
  SelfManagedLive,
  SelfManagedClosed,
});

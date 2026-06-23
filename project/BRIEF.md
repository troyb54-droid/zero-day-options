# Zero Day Index Strategy — Engineering Brief

Companion to `Wireframes.html`. The wireframes carry **visual + interaction intent**. This brief carries **architecture intent**. Read both.

Audience: developer (Claude Code) building a working v1 from this package.

---

## 0. Decisions (locked)

| # | Decision | Value |
|---|---|---|
| 1 | **Track 1 rule** | See §4 — final, not a placeholder |
| 2 | **Indices in v1** | NDX, SPX, RUT, DJI (all four) |
| 3 | **Price/data feed** | Free tier — Yahoo Finance unofficial endpoint preferred (`query1.finance.yahoo.com/v8/finance/chart/...`); fall back to Google Finance scrape if Yahoo blocks. No paid keys in v1. |
| 4 | **Override rules** | Ship with a Settings UI from day one — user-editable. No hard-coded rules. |
| 5 | **Platform** | **PWA.** Installable on iOS/Android/desktop. Service worker for offline shell + push. |
| 6 | **Alerts** | (a) in-app banner, (b) browser/native push via PWA + Web Push, (c) Twilio SMS as a paid upgrade toggle in Settings. Email out of scope for v1. |

---

## 1. What we're building

A solo-trader workbench for a 0DTE index-options strategy. One user, one connected system spanning **desktop / mobile / backtest**.

The user's day:
1. Open the app → see today's verdict (`TAKE THE TRADE` / `SIZE DOWN` / `SKIP`).
2. If green/yellow → stage the trade → get a copy-paste ticket → place it in their broker.
3. App babysits the live position (exit ladder, alerts).
4. User logs the fill on close. App updates the learning loop.

**No auth.** Solo user. Local-first. Don't add login screens, accounts, or multi-tenancy.

---

## 2. v1 scope (must ship)

In priority order — build top-down, stop when out of time:

1. **Cockpit (desktop + mobile)** — today's verdict band, Track 1 stats, Track 2 supporting layer.
2. **Stage Ticket (self-managed)** — copy-paste trade ticket + "I placed it · filled @ $___" confirm.
3. **Live Position** — P/L hero, vertical exit ladder (TP1 / TP2 / NOW / entry / STOP), alert log.
4. **Closed + journal** — log exit fill, exit reason, 30-second journal.
5. **History ledger** — list of past trades with outcome + verdict-at-entry.

**Not v1:** broker handoff (the "send to broker →" flow), Weather Station direction, all alternate hero variants (A2/A3, V1–V5, W2–W5), onboarding flow, multiple history directions. They're explored in the wireframes for review only.

---

## 3. Core data model

Everything in the app reduces to these four entities. Type these strictly — the wireframes already implicitly assume this shape.

```ts
type Signal = "green" | "yellow" | "red";

interface DailySetup {
  date: string;            // ISO date, ET timezone
  index: "NDX" | "SPX" | "RUT";
  signal: Signal;
  verdict: string;         // user-facing copy, derived from signal
  cohort: {
    n: number;             // # of historical priors matched
    winRate: number;       // 0..1
    avgMagnitude: number;  // % move on winning days
    last5: string;         // e.g. "4W / 1L"
  };
  track2: {
    vix: number;
    fedProximityDays: number | null;  // null if no upcoming Fed
    cpiProximityDays: number | null;
    earningsRisk: "low" | "med" | "high";
    flags: string[];        // e.g. ["FED chair speaks 22m", "CPI tomorrow"]
  };
  recommendation: {
    strike: number;         // OTM offset baked in
    otmPct: number;
    contracts: number;
    sizeMultiplier: 0.5 | 1.0;  // half-size on yellow
    estDebit: number;
    tp1Pct: number;         // +50% default
    tp2Pct: number;         // +100% default
  } | null;                 // null on red
}

interface Trade {
  id: string;
  setupDate: string;        // FK to DailySetup
  status: "staged" | "open" | "closed";
  legs: Fill[];             // entry fill + exit fills (TP1, TP2, etc.)
  thesis: string;           // verdict at entry
  closedPnl?: number;
}

interface Fill {
  kind: "entry" | "exit";
  reason?: "TP1" | "TP2" | "STOP" | "THESIS_BREAK" | "DISCRETIONARY";
  price: number;            // user-typed, post-broker fill
  contracts: number;
  timestamp: string;        // ISO
}

interface JournalEntry {
  tradeId: string;
  followedPlan: "yes" | "early" | "held_past";
  feeling: ("calm" | "tense" | "greedy" | "surprised")[];
  note: string;             // 1 line, optional
}
```

---

## 4. Track 1 (the brain) — final rule

### Trigger
**30 minutes prior to the close** of today's session (i.e. **15:30 ET**), check each watched index. If the index is **down more than 1.0% on the day** at that snapshot, action is triggered for that index.

### Cohort
Pull every prior trading day **since 2010** where the same condition held — index was **down >1.0% at the 15:30 ET snapshot**. Same-index only (NDX setups match against NDX history, etc.).

### Metric
For each cohort day, look at the **next-day close**. Compute **hit rate** = (count of cohort days where next-day close was higher than that day's close) / n.

### Verdict thresholds
| hit rate | verdict |
|---|---|
| **> 80%** | 🟢 GREEN — `TAKE THE TRADE` |
| **60–80%** | 🟡 YELLOW — `DECENT — SIZE DOWN` (half size) |
| **< 60%** | 🔴 RED — `SKIP IT` |

If the trigger condition is **not** met (index down ≤1.0% at 15:30), the cockpit stays in **watching** state — no setup today.

### Engine interface

```ts
interface SignalEngine {
  // Called at 15:30 ET (and on demand for backfill / live-preview).
  // Returns null if the trigger threshold isn't met for that index.
  computeSetup(date: string, index: IndexCode): Promise<DailySetup | null>;
}

class RuleEngine implements SignalEngine {
  // 1. fetch today's intraday up to 15:30 ET
  // 2. compute today's pct change; bail out (return null) if > -1.0%
  // 3. query historical snapshots; build cohort
  // 4. compute hit rate against next-day closes
  // 5. map to signal via thresholds, derive recommendation
}
```

The cockpit always reflects the latest computed setup; the trigger fires automatically at 15:30 ET via a scheduled task in the service worker, but the user can also pull-to-refresh at any time and the engine will recompute against the most recent intraday snapshot.

### Recommendation derivation (deterministic, no ML)
- **Strike:** OTM by `cohort.avgMagnitude / 2`% (rounded to nearest listed strike). On yellow, push 0.2% closer to ATM.
- **Contracts:** base size from Settings (default: contracts that risk ≤1% of account equity). Multiply by 0.5 on yellow, 1.0 on green.
- **TP1 / TP2:** +50% / +100% premium. Hardcoded for v1; expose in Settings later.
- **Stop:** time-based — **15:55 ET** of expiry day. Don't hold to expiry.

---

## 5. Track 2 (info layer)

Inputs the wireframes reference:
- VIX (from Yahoo or any free quote API)
- Fed calendar (FOMC dates — hardcode the 8/year, doesn't need an API)
- CPI calendar (BLS release schedule — also hardcodable)
- Earnings risk (heuristic: index-weighted top 10 names reporting this week)

For v1, all of these can be **hand-maintained JSON files** in `/data/`. Don't wire FRED or news APIs yet. Just expose the shape so the cockpit can read it.

---

## 6. Real-time behavior

The Live Position screen looks tick-by-tick but doesn't need to be.

- **Polling, every 10s**, of an option-quote endpoint (Yahoo, Tradier sandbox, or whatever's cheapest).
- One open position at a time → trivially fits in memory.
- Connection lost → show last-known price + a stale indicator. No reconnect dance.
- No websockets in v1.

---

## 7. Persistence

**PWA → IndexedDB via Dexie.** (Decision locked in §0.)

Schema mirrors §3 — four object stores: `setups`, `trades`, `fills`, `journal`. Plus a `settings` store (single row) for user preferences and override rules. Add Dexie migrations from day one — schema **will** evolve.

Service worker requirements:
- Offline shell (cache the app, render last-known cockpit state when offline)
- Background sync for the 15:30 ET trigger
- Web Push subscription for native notifications (see §6 / §10)

---

## 8. Stack recommendation

- **React + TypeScript + Vite** (matches the wireframe components, fastest to a working build)
- **Tailwind** for styling (the wireframes use ad-hoc inline styles + CSS vars; Tailwind is the closest production analogue)
- **TanStack Query** for the polling / cache layer
- **Dexie** for IndexedDB
- **Vitest** for tests around the signal engine and P/L math (these are the only parts that *must* be correct)

Keep the wireframe `.jsx` files as **design reference**, not code to import. Rebuild the components fresh in TS — they're sketchy on purpose.

---

## 9. Visual system to preserve

The wireframes lean hard on a specific look — preserve it in the build:
- B&W base (`--paper`, `--ink`, `--ink-soft`) + signal accents only (`--green`, `--yellow`, `--red`, plus `-bg` variants)
- Hand-drawn feel from `Kalam` (sans) + `JetBrains Mono` (mono). Tweaks panel offers IBM Plex / system / serif as alternatives — pick one for production, probably **IBM Plex Sans + Plex Mono** for legibility.
- Verdict band = the design DNA. Carry it across cockpit → stage → live → closed.
- Sketch-box borders (`stroke`, `stroke-thick`, `stroke-dash`) — keep them, they're load-bearing for the aesthetic.
- Dark mode is a real requirement, not a nice-to-have.

See `styles/wireframe.css` for the source of truth on tokens.

---

## 10. Settings UI (v1)

Because override rules ship user-editable from day one (decision §0.4), v1 needs a Settings screen. **Now wireframed** — see the "Settings · overrides" section in `Wireframes.html`. Required sections:

- **Indices watched** — checkboxes for NDX / SPX / RUT / DJI
- **Override rules** — list of `if {index} drops {>X.X%} by {time}, then {action}` rules. Plain CRUD UI. Examples to seed: *"if NDX < −1.5% by 15:30, prefer SPX (less drift)"*, *"if VIX > 30, half-size all greens"*.
- **Sizing** — % of equity to risk per trade (default 1%), max contracts cap
- **Alerts** — toggles for (a) in-app, (b) browser/native push (request permission inline), (c) SMS via Twilio (requires user-supplied API credentials + phone number)
- **Quiet hours** — suppress non-critical alerts outside a window (e.g. 22:00–07:00)

Match the verdict-band visual DNA — this is the same product, not an afterthought screen.

---

## 11. Stretch / out of v1

Wireframed but explicitly deferred:
- Weather Station direction (alt visualization)
- Alternate cockpit hero variants (A2/A3, V1/V3/V4/V5, W2–W5)
- Onboarding/calibration flow (use a default config for v1; add onboarding once the core loop is real)
- Multiple history directions (ship H1 v2 only)
- Backtest cohort filters screen
- Broker handoff path (the "send to broker →" flow — self-managed only in v1)

---

**TL;DR for hand-off:** the wireframes show what the app feels like. This brief locks the data shapes, the v1 scope, the Track 1 brain, and every architectural fork. There are no remaining unknowns — start building.

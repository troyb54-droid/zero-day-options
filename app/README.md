# Zero Day Index — v1

A solo-trader workbench for a 0DTE index-options strategy, implemented from the
`../project/Wireframes.html` design bundle and its companion `../project/BRIEF.md`.

Built to the **BRIEF v1 scope** with the **BRIEF stack**: React + TypeScript +
Vite + Tailwind, Dexie (IndexedDB), TanStack Query, installable PWA.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build + service worker
npm test           # unit + render tests (vitest)
```

## What's here (v1 scope — BRIEF §2)

| Screen | Route | Notes |
|---|---|---|
| **Cockpit** (desktop + mobile) | `/` | Today's verdict band — 4 states: green / yellow / red / watching. Per-index selector, Track 2 context sidebar, C1 caution stripe when Track 2 is hot. Responsive to phone width. |
| **Stage Ticket** (self-managed) | `/stage` | Verdict carried forward, copy-paste trade ticket, "filled @ $___" → starts tracking. Red verdicts route to a skip-log. |
| **Live Position** | `/live` | P/L hero, vertical exit ladder (TP2 / TP1 / NOW / entry / STOP), premium chart, alert log. Polls the quote every 10s (BRIEF §6). |
| **Closed + journal** | `/closed` | Logs the exit fill + reason, 30-second journal (followed-plan / feeling / note), books realized P/L, feeds the learning loop. |
| **History ledger** | `/history` | H1 v2 — filter pills, click-to-expand rows, cohort sidebar that recomputes per filter. Built from real Trade + JournalEntry records. |
| **Settings** | `/settings` | Indices watched · sizing · override rules · alerts · quiet hours · live-feed toggle. Fully editable, persisted to IndexedDB. |

Dark mode (header toggle) is a first-class requirement and themes the whole app.

## Architecture

- **`src/engine/`** — Track 1, the brain (BRIEF §4). `RuleEngine.computeSetup`:
  15:30 ET snapshot → trigger if down >1.0% → cohort of same-condition days since
  2010 → hit-rate of next-day closes → verdict (`>80%` green / `60–80%` yellow /
  `<60%` red) → deterministic recommendation (strike / contracts / TP ladder).
  Fully unit-tested.
- **`src/engine/dataSource.ts`** — swappable market-data adapter. `YahooDataSource`
  is the real unofficial-endpoint implementation (BRIEF §0.3); `FixtureDataSource`
  is a deterministic offline stand-in. Toggle in Settings → "data feed".
- **`src/track2/`** — Track 2 info layer: hardcoded FOMC/CPI calendars + VIX /
  earnings heuristics (BRIEF §5).
- **`src/lib/pnl.ts`** — position / P/L math (BRIEF §8 "must be correct"). Tested.
- **`src/db/`** — Dexie schema mirroring the §3 data model (`setups`, `trades`,
  `journal`, `settings`) + first-run seed.
- **`src/components/VerdictBand.tsx`** — the design DNA (W1 tinted panel + C1
  stripe), reused across cockpit → stage → live → closed.
- **`src/index.css`** — design tokens ported verbatim from `styles/wireframe.css`
  (b&w + signal accents, sketch-box, strokes), wired into Tailwind.

## ⚠️ Data feed in this environment

The brief specifies the free Yahoo Finance endpoint
(`query1.finance.yahoo.com`). **This host is blocked by the current environment's
network egress policy**, so the app ships with `useLiveFeed: false` and runs on a
deterministic historical **fixture** dataset that reproduces the wireframe's
representative verdicts (NDX → green, SPX → yellow, RUT → red, DJI → watching).

The real `YahooDataSource` is implemented and wired — flip **Settings → data feed →
Yahoo Finance live feed** (or set it as default) in any environment where egress to
`query1.finance.yahoo.com` is allowed, and the same engine runs against live data.
The cohort-building, hit-rate and P/L logic are source-agnostic and identical
either way.

## Tests

`npm test` runs 27 tests: signal-engine thresholds + cohort logic, recommendation
sizing, P/L math, Dexie persistence/seed/exit booking (fake-indexeddb), and a
render smoke test that mounts Cockpit / History / Settings.

## Deferred (BRIEF §11, not in v1)

Weather Station, alternate hero/history variants, onboarding flow, broker handoff,
backtest cohort-filter screen. Explored in the wireframes for review only.

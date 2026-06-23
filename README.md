# zero-day-options

Investing strategy after a market selloff — a solo-trader **0DTE index-options
workbench**, built as an installable PWA.

When an index sells off >1% intraday, the app checks how every similar day since
2010 resolved the next session, turns that hit-rate into a plain-language verdict
(**take the trade / size down / skip**), and then helps stage, track, and journal
the position.

## Repository layout

| Path | What it is |
|---|---|
| [`app/`](app/) | **The application.** React + TypeScript + Vite + Tailwind, Dexie (IndexedDB), TanStack Query, PWA. See [`app/README.md`](app/README.md) for the full architecture and run instructions. |
| `project/` | The original Claude Design handoff bundle — HTML/CSS prototypes the app was implemented from. |
| `chats/` | Design conversation transcripts (intent / decisions). |

## Quick start

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm test         # 27 unit + render tests
npm run build    # production build + service worker
```

## Status

v1 scope is implemented and tested: cockpit verdict band (green / yellow / red /
watching), self-managed stage ticket, live position with 10s polling, closed +
journal, history ledger, and settings. The rule engine runs against bundled
historical fixtures by default and against the live Yahoo Finance feed wherever
network egress allows (toggle in Settings → data feed).

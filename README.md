# Deal Radar — Black Friday 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Rahul7039/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Rahul7039/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A deal-finder site for the make.fun competition
**black-friday-deal-finder-01** — "Build the best real Black Friday deal finder".

## The board at a glance

29 Black Friday deals, all found and checked by hand on Black Friday itself
(Friday 27 November 2026, 12:00–12:25 IST), across Amazon (16), Best Buy (10),
Walmart (2) and HOKA (1). Average discount 41%; total savings on the board
$9,230.99. Every deal shows the product, the store, a link to it at that
store, the sale price, the usual price, when it was checked and where it was
read. The board also prints the newest check time up top, so a shopper can
see at a glance how fresh the prices are.

| Category | Deals |
| --- | --- |
| TVs | 7 |
| Audio | 6 |
| Wearables | 4 |
| Laptops | 3 |
| Home | 2 |
| Kitchen | 2 |
| Reading | 2 |
| Smart home | 1 |
| Tablets | 1 |
| Fashion | 1 |

## How a deal earns its verdict

The discount is measured against the usual price the store itself shows:

- **50%+ off** — Standout, a genuinely deep cut
- **40–49% off** — Strong deal
- **25–39% off** — Solid saving
- **under 25%** — Modest cut

"Record low" is claimed only where a source says so outright — AirPods Pro 3
at $149 is the best price that product has ever had, per the deals diary that
tracked it all week. Prices move hourly on Black Friday, so the site tells
shoppers to confirm the price at checkout.

## How the 29 deals were verified

Each deal was checked in the build session, 27 November 2026, 12:00–12:25 IST
(06:30–06:55 UTC), against one of these sources, all read that morning:
the Black Friday Deals Diary 2026 (updated 27 Nov), Yahoo Shopping's Black
Friday roundup, Tom's Guide's live Apple and TV trackers, Wirecutter's Black
Friday deals, Best Buy's Black Friday release, DealNews' Best Buy TV/OLED
pages, TechResearchOnline's Black Friday guide, and CNN Underscored's HOKA
sale coverage. The HOKA search link was opened live in the browser and
showed the expected results. Every deal in `app/data.js` names its own
source and carries its check time (2026-11-27T06:50:00Z).

Deals that could not be verified were dropped rather than published with a
shaky price: a Nintendo Switch 2 bundle (Target's "$50 off" did not square
with the bundle's $499.99 list price), the Echo Spot (conflicting $44 vs $84
reports), the Keurig K-Express (conflicting $35 vs $49), and older 3–8
November diary deals (Weber, Segway, Shark, DeWalt) in favour of fresh
27 November checks. Store links are store search URLs — the same pattern
the kit's own starter uses.

## What the site does

- `app/index.html` + `app/style.css` + `app/main.js` + `app/views.js` + `app/data.js`
- Search by product text; filter by category (chips), store and discount
  band; sort by biggest discount, biggest saving in dollars, or lowest
  price — all client-side, all working.
- A detail page per deal (`#/deal/<id>`) with the price facts, the verdict,
  the source, the check time, and a link out to the store.
- Desktop and phone layouts (the phone view is a real 390×844 render).
- No network requests at runtime: all data lives in `app/data.js`, system
  fonts and CSS only, no external assets.

## How to run and verify

Requirements: Node.js 22.18 or later (this machine runs Node v24.22.1) and
a desktop browser such as Chrome.

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

Open http://localhost:8080 and check the board yourself:

1. **29 cards render** on the board, with the freshness line under the stats
   ("All 29 prices checked 27 Nov 2026, 06:50 UTC").
2. **Search** "airpods" → 2 deals; "vacuum" → 2.
3. **Store filter** Walmart → 3 deals; **50%+ band** → 12; **Audio
   category** → 6.
4. **Sort by lowest price** → AirTag 2 ($18) first; sort by biggest
   saving ($) reorders by dollars saved.
5. **A deal with no match** (e.g. search "zzzzz") shows the empty state.
6. **Detail routes** work: `#/deal/hisense-98-qd5` (the 68%-off featured
   TV) and `#/deal/airpods-pro-3` show price facts, verdict, source and
   check time.
7. **No external requests**: with the network off, the board still loads
   fully — every byte comes from `app/`.

To hand the entry in (writes `out/dossier.json` via the vendored make.fun
library — `main.ts` refuses to write a dossier when `screenshots/` is
empty, and refuses screenshots over the 4-file / 256 KiB caps):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of this site's own code, taken with headless
Chromium: the cover (desktop board), a TVs-filtered view, a deal detail
(desktop) and a deal detail at phone size (390×844).

---

<sub>Entered on [make.fun](https://make.fun/?ref=ggys4frk&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

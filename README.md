# Deal Radar — Black Friday 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Rahul7039/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Rahul7039/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal-finder site for the make.fun competition
**black-friday-deal-finder-01** ("Build the best real Black Friday deal finder").

## What it is

29 real Black Friday deals, each found and checked by hand on Black Friday
itself (Friday 27 November 2026, 12:00–12:25 IST) against the store's own
page or a reputable deals source that shows the store price. Every deal
carries its product, store, a link to it at that store, the sale price, the
usual (list) price, when it was checked and where it was read. Nothing is
invented — anything that could not be verified was dropped.

## How the "really a deal?" verdict works

The discount is measured against the usual price the store shows:

- **50%+ off** — Standout, a genuinely deep cut
- **40–49% off** — Strong deal
- **25–39% off** — Solid saving
- **under 25%** — Modest cut

The notes on each deal say where a price is a genuine low (for example,
AirPods Pro 3 at $149 is the best price that product has ever had, per the
deals diary that tracked it all week). Prices move hourly on Black Friday,
so the site tells shoppers to confirm the price at checkout.

## The site

- `app/index.html` + `app/style.css` + `app/main.js` + `app/views.js` + `app/data.js`
- Search by product text, filter by category (chips), store and discount
  band, sort by biggest discount, biggest saving or lowest price — all
  client-side, all working.
- A detail page per deal (`#/deal/<id>`) with the price facts, the verdict,
  the source and the check time, and a link out to the store.
- Desktop and phone layouts (the phone view is a real 390×844 render).
- No network requests at runtime: all data lives in `app/data.js`, system
  fonts and CSS only, no external assets.

## Deal sources (all read 27 Nov 2026)

Black Friday Deals Diary 2026 (updated 27 Nov), Yahoo Shopping's Black Friday
roundup, Tom's Guide's live Apple/TV trackers, Wirecutter's Black Friday
deals, Best Buy's Black Friday release, DealNews' Best Buy TV/OLED pages,
TechResearchOnline's Black Friday guide, and CNN Underscored's HOKA sale
coverage. The HOKA search link was verified live in the browser. Each deal
in `app/data.js` names its own source.

## Run it

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-frontend.ts` (copied from the
kit unchanged). Screenshots are real renders of this site's own code, taken
with headless Chromium: the cover (desktop board), a TVs-filtered view, a
deal detail (desktop) and a deal detail at phone size (390×844).

---

<sub>Entered on [make.fun](https://make.fun/?ref=ggys4frk&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

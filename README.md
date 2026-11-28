# True Tag — a Black Friday deal finder that shows its work

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/anggadwy11/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/anggadwy11/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

True Tag is a static deal finder holding **90 Black Friday deals that were
actually read on the web on Friday 27 November 2026** — every card names its
product, its store, a link to the product at that store, the sale price, the
usual price, the time the price was checked (27 Nov 2026, 17:30 UTC) and the
deals source the price was read from. Nothing is placeholder and nothing was
invented: where two roundups disagreed, the deal carries the price both
could support, and where a discount is weak the card says so.

## The verdict is the point

Every deal carries an honest signal, with the evidence written on the card:

- **REAL DEAL** — half price or better, or a reported all-time low
  (Rubbermaid 26-piece set $8, was $44.43; Beats Studio Pro $99 at Walmart).
- **STRONG** — 30–49% off (HP OmniBook 5 OLED laptop $449.99, was $799.99).
- **ROUTINE** — 15–29% off: a real cut of the kind the product sees often
  (DualSense controller $54 — Sony's own promotion, matched everywhere).
- **THIN** — under 15%: the sale label is doing the work (MacBook Neo at
  7% off; the Switch 2 bundle at 9% — thin, but the only console deal that
  exists in a year when Sony and Microsoft discount nothing).

Products sold at several stores are compared across them: AirPods Pro 3 at
Amazon ($149) vs Target ($149.99), Beats Studio Pro at Walmart ($99) vs
Target ($149.99 — the card tells you to buy it at Walmart), and the Dyson V9
at Target ($269.99) vs Amazon ($269.95). Each deal's own page shows the
cross-store table and the full reasoning behind its verdict.

## Audit trail

Every deal's page carries a **Source evidence** box: the roundup it was read
from, the publisher's domain, the roundup's permalink and publication line,
the price line as listed, and that deal's own check time. Check times are
per deal, not one global stamp — the first batch was verified on **Friday,
Nov 27, 2026** (Black Friday itself), the second on Saturday, Nov 28, 2026 —
and each page states the freshness rule: a price is trusted for the Black
Friday weekend it was checked in, never carried over from an earlier sale.
The board names all 19 stores and all 12 categories one by one.

## What works

- **Search** across product, store and category.
- **Filters** by category (Audio, TVs, Computers, Smart home, Kitchen,
  Home, Gaming, Toys, Fashion, Beauty, Sports, Tools), by store (19 sellers), by minimum discount
  (30% / 50% / 60% off) and by verdict.
- **Sorting** by biggest % off, biggest $ saved, lowest or highest price.
- A stats strip computed from the same data: deals checked, REAL DEAL
  count, stores covered, combined savings, deepest cut.
- Every figure on every card is computed from the one dataset in
  `app/data.js`, so the discount, the savings and the totals cannot
  disagree with each other.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network
requests, no framework. It works at a desktop width and at a phone's.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`,
unchanged from the kit.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qb61njnt&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

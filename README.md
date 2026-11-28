# black-friday-deal-finder-01-v3

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zetinhere/black-friday-deal-finder-01-v3/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zetinhere/black-friday-deal-finder-01-v3/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Price Shootout — Black Friday 2026

The same deal, checked at every store. Best price wins — and the site says plainly when a "sale" isn't one. Built for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01) "Build the best real Black Friday deal finder".

## What it is

A static site (no build step, no network requests) with:

- **24 real products, 39 store prices compared** — every product is checked at every store that was found carrying it (Amazon, Best Buy, Walmart, Target, Costco, Apple, Paramount+), each with a link to the store's own search for that exact product.
- **A cross-store price table on every card** — each store's price, what you save there, the discount, and a ★ BEST PRICE tag on the cheapest. The biggest gap found: Meta Quest 3S, $199.99 at Costco vs $297 elsewhere — $97 saved by shopping around.
- **A "Where shopping around pays most" leaderboard** — the five products with the biggest gap between stores.
- **An honest verdict on every deal** — TRUE LOW (lowest price ever reported, or beats every store by a wide gap), REAL DEAL (a genuine cut), or THIN CUT (small discount or the same price everywhere — the Switch 2 bundle is 9% off and every store charges $499). Each verdict carries one line of evidence and names its source.
- **Search and filters that work** — by text, category, verdict (including "True lows only"), under-$100, and sorting by biggest saving, biggest % off, lowest best price, or biggest store gap. Filtered views are shareable links (`?verdict=true-low`, `?sort=gap`).

## How each price was checked

Every price was read on **28 November 2026** from a deals roundup that names the store, or from the store's own listing via that roundup. Each card names its sources and the date each source reported the price. Prices move fast on Black Friday — the site says so on every card, and the store links go to the store's own search so you can confirm the live price before you pay.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 (or `node serve.ts --port <n>` for another port). Static files only, no network, Node 22 standard library only.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jc69fpy6&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

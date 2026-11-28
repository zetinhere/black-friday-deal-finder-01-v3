// render.js — turns the deals into the page: stats strip, gap leaderboard
// and one card per product with its full cross-store price table.

import { CHECKED_ON, DEALS } from "./data.js";
import {
  VERDICTS,
  bestPrice,
  biggestGaps,
  countByVerdict,
  discountPct,
  money,
  saving,
  storeDiscountPct,
  storeGap,
  storeSaving,
  totalBestSaving,
} from "./calc.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderStats() {
  const el = document.getElementById("stats");
  const prices = DEALS.reduce((n, d) => n + d.prices.length, 0);
  el.innerHTML =
    stat(DEALS.length, "products checked") +
    stat(prices, "store prices compared") +
    stat(countByVerdict(DEALS, "true-low"), "true lows") +
    stat(money(totalBestSaving(DEALS)), "saved at best prices");
  function stat(value, label) {
    return `<div class="stat"><strong>${value}</strong><span>${label}</span></div>`;
  }
}

export function renderGapBoard() {
  const el = document.getElementById("gap-board");
  const gaps = biggestGaps(DEALS, 5);
  el.innerHTML = gaps
    .map((d, i) => {
      const best = bestPrice(d);
      return `<li>
        <span class="gap-rank">${i + 1}</span>
        <span class="gap-name">${esc(d.name)}</span>
        <span class="gap-detail">best ${money(best.price)} at ${esc(best.store)} — <strong>save ${money(storeGap(d))} vs priciest store</strong></span>
      </li>`;
    })
    .join("");
}

function priceRow(deal, p) {
  const best = bestPrice(deal);
  const isBest = p.store === best.store && p.price === best.price;
  const cls = isBest ? ' class="best-row"' : "";
  const tag = isBest ? `<span class="best-tag">★ BEST PRICE</span>` : "";
  return `<tr${cls}>
    <td>${esc(p.store)} ${tag}</td>
    <td class="num">${money(p.price)}${deal.unit ? " <span class='unit'>" + esc(deal.unit) + "</span>" : ""}</td>
    <td class="num save">−${money(storeSaving(deal, p))}</td>
    <td class="num pct">−${storeDiscountPct(deal, p)}%</td>
    <td><a class="store-link" href="${esc(p.link)}" target="_blank" rel="noopener">View at ${esc(p.store)} ↗</a></td>
  </tr>`;
}

export function dealCard(deal) {
  const v = VERDICTS[deal.verdict];
  const best = bestPrice(deal);
  const gap = storeGap(deal);
  const sources = [...new Set(deal.prices.map((p) => `${p.source}, ${p.sourceDate}`))].join(" · ");
  const gapLine =
    gap > 0
      ? `<p class="gap-line">Shopping around saves <strong>${money(gap)}</strong> on this one — ${esc(best.store)} beats the priciest store found.</p>`
      : deal.prices.length === 1
        ? `<p class="gap-line">Only one store was found carrying this price — confirm it at the link before you pay.</p>`
        : `<p class="gap-line">Every store found charges the same — pick the store you trust.</p>`;
  return `<article class="card verdict-${deal.verdict}" data-id="${esc(deal.id)}">
    <header>
      <div>
        <p class="category">${esc(deal.category)}</p>
        <h2>${esc(deal.name)}</h2>
        <p class="blurb">${esc(deal.blurb)}</p>
      </div>
      <div class="verdict-box">
        <span class="verdict-badge">${v.label}</span>
        <span class="verdict-hint">${v.hint}</span>
        <span class="big-save">Save ${money(saving(deal))}</span>
        <span class="big-pct">${discountPct(deal)}% off usual ${money(deal.usual)}</span>
      </div>
    </header>
    <table class="prices">
      <thead><tr><th>Store</th><th>Price</th><th>You save</th><th>Off</th><th>Link</th></tr></thead>
      <tbody>${deal.prices.map((p) => priceRow(deal, p)).join("")}</tbody>
    </table>
    ${gapLine}
    <p class="evidence">${esc(deal.evidence)}</p>
    <footer>Checked ${CHECKED_ON} · Sources: ${esc(sources)} · Prices move fast — confirm at checkout.</footer>
  </article>`;
}

export function renderDeals(list) {
  const el = document.getElementById("deals");
  const count = document.getElementById("result-count");
  el.innerHTML = list.map(dealCard).join("");
  count.textContent =
    list.length === DEALS.length
      ? `${list.length} products`
      : `${list.length} of ${DEALS.length} products`;
  document.getElementById("empty").hidden = list.length !== 0;
}

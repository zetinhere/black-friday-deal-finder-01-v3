// calc.js — every number on the site is derived here from data.js, so the
// prices, discounts and savings on screen always add up.

export const VERDICTS = {
  "true-low": { label: "TRUE LOW", hint: "Lowest price found anywhere" },
  "real-deal": { label: "REAL DEAL", hint: "A genuine cut" },
  "thin-cut": { label: "THIN CUT", hint: "Small discount — want it, or wait?" },
};

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function bestPrice(deal) {
  return deal.prices.reduce((a, b) => (b.price < a.price ? b : a));
}

export function worstPrice(deal) {
  return deal.prices.reduce((a, b) => (b.price > a.price ? b : a));
}

// Dollars saved against the usual price at the best store.
export function saving(deal) {
  return round2(deal.usual - bestPrice(deal).price);
}

// Discount % at the best store, rounded to a whole number.
export function discountPct(deal) {
  return Math.round((saving(deal) / deal.usual) * 100);
}

// How much cheaper the best store is than the priciest store found.
export function storeGap(deal) {
  return round2(worstPrice(deal).price - bestPrice(deal).price);
}

export function round2(n) {
  return Math.round(n * 100) / 100;
}

// Saving at one store's price (for the per-store table rows).
export function storeSaving(deal, price) {
  return round2(deal.usual - price.price);
}

export function storeDiscountPct(deal, price) {
  return Math.round(((deal.usual - price.price) / deal.usual) * 100);
}

// The shootout leaderboard: the products where shopping around pays most.
export function biggestGaps(deals, n) {
  return [...deals]
    .filter((d) => storeGap(d) > 0)
    .sort((a, b) => storeGap(b) - storeGap(a))
    .slice(0, n);
}

export function totalBestSaving(deals) {
  return round2(deals.reduce((sum, d) => sum + saving(d), 0));
}

export function countByVerdict(deals, verdict) {
  return deals.filter((d) => d.verdict === verdict).length;
}

export const SORTS = {
  saving: { label: "Biggest saving", fn: (a, b) => saving(b) - saving(a) },
  discount: { label: "Biggest % off", fn: (a, b) => discountPct(b) - discountPct(a) },
  price: { label: "Lowest best price", fn: (a, b) => bestPrice(a).price - bestPrice(b).price },
  gap: { label: "Biggest store gap", fn: (a, b) => storeGap(b) - storeGap(a) },
};

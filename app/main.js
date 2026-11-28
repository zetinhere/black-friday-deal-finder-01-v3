// main.js — boot the shootout: read the filters from the URL, wire the
// controls, and re-render the list on every change.

import { CATEGORIES, DEALS } from "./data.js";
import { SORTS, bestPrice, discountPct, saving, storeGap } from "./calc.js";
import { renderDeals, renderGapBoard, renderStats } from "./render.js";

const $ = (id) => document.getElementById(id);

const state = {
  q: "",
  category: "all",
  verdict: "all",
  under100: false,
  sort: "saving",
};

function readUrl() {
  const p = new URLSearchParams(location.search);
  if (p.get("q")) state.q = p.get("q");
  if (p.get("category")) state.category = p.get("category");
  if (p.get("verdict")) state.verdict = p.get("verdict");
  if (p.get("sort") && SORTS[p.get("sort")]) state.sort = p.get("sort");
  if (p.get("under100") === "1") state.under100 = true;
}

function writeUrl() {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.category !== "all") p.set("category", state.category);
  if (state.verdict !== "all") p.set("verdict", state.verdict);
  if (state.under100) p.set("under100", "1");
  if (state.sort !== "saving") p.set("sort", state.sort);
  const qs = p.toString();
  history.replaceState(null, "", qs ? "?" + qs : location.pathname);
}

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
    if (state.under100 && bestPrice(d).price >= 100) return false;
    if (q && !(d.name + " " + d.category + " " + d.blurb).toLowerCase().includes(q)) return false;
    return true;
  });
  list = [...list].sort(SORTS[state.sort].fn);
  renderDeals(list);
  writeUrl();
}

function fillControls() {
  const cat = $("filter-category");
  for (const c of CATEGORIES) {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    cat.appendChild(o);
  }
  const sort = $("sort-by");
  for (const [key, s] of Object.entries(SORTS)) {
    const o = document.createElement("option");
    o.value = key;
    o.textContent = s.label;
    sort.appendChild(o);
  }
  $("search").value = state.q;
  cat.value = state.category;
  sort.value = state.sort;
  document.querySelectorAll("[data-verdict]").forEach((b) => {
    b.classList.toggle("active", b.dataset.verdict === state.verdict);
  });
  $("under100").checked = state.under100;
}

function wire() {
  $("search").addEventListener("input", (e) => {
    state.q = e.target.value;
    applyFilters();
  });
  $("filter-category").addEventListener("change", (e) => {
    state.category = e.target.value;
    applyFilters();
  });
  $("sort-by").addEventListener("change", (e) => {
    state.sort = e.target.value;
    applyFilters();
  });
  $("under100").addEventListener("change", (e) => {
    state.under100 = e.target.checked;
    applyFilters();
  });
  document.querySelectorAll("[data-verdict]").forEach((b) => {
    b.addEventListener("click", () => {
      state.verdict = b.dataset.verdict;
      document.querySelectorAll("[data-verdict]").forEach((x) =>
        x.classList.toggle("active", x === b),
      );
      applyFilters();
    });
  });
}

readUrl();
renderStats();
renderGapBoard();
fillControls();
wire();
applyFilters();

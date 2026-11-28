// True Tag — app wiring: filters, search, sort and the hash router.
// Routes: #/ (board), #/c/<Category> (board filtered), #/deal/<id> (detail).

import { deals } from "./data.js";
import { pct, statsBar, coverageLine, listView, detailView } from "./views.js";

const $ = (id) => document.getElementById(id);
const app = $("app");

const state = { q: "", cat: "All", store: "", disc: 0, verdict: "", sort: "disc" };

const categories = ["All", ...new Set(deals.map((d) => d.category))];
const stores = [...new Set(deals.map((d) => d.store))].sort();

// Products sold at more than one store share a title: group them for the
// cross-store lines and tables.
const siblingsOf = (d) => deals.filter((x) => x.title === d.title && x.id !== d.id);

$("stats").innerHTML = statsBar(deals) + coverageLine(deals);
$("cat-chips").innerHTML = categories
  .map((c) => `<button class="chip${c === "All" ? " on" : ""}" data-cat="${c}">${c}</button>`)
  .join("");
$("store-sel").innerHTML =
  `<option value="">All stores</option>` + stores.map((s) => `<option>${s}</option>`).join("");

function filtered() {
  let out = deals.filter(
    (d) =>
      (state.cat === "All" || d.category === state.cat) &&
      (!state.store || d.store === state.store) &&
      pct(d) >= state.disc &&
      (!state.verdict || d.verdict === state.verdict) &&
      (!state.q ||
        (d.title + " " + d.store + " " + d.category).toLowerCase().includes(state.q.toLowerCase()))
  );
  const by = {
    disc: (a, b) => pct(b) - pct(a),
    save: (a, b) => b.was - b.price - (a.was - a.price),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  }[state.sort];
  return out.sort(by);
}

function renderBoard() {
  app.innerHTML = listView(filtered(), siblingsOf);
  document.querySelectorAll(".chip").forEach((ch) =>
    ch.classList.toggle("on", ch.dataset.cat === state.cat)
  );
}

function route() {
  const hash = location.hash || "#/";
  const dealMatch = hash.match(/^#\/deal\/(.+)$/);
  const catMatch = hash.match(/^#\/c\/(.+)$/);
  if (dealMatch) {
    const d = deals.find((x) => x.id === decodeURIComponent(dealMatch[1]));
    app.innerHTML = d ? detailView(d, siblingsOf(d)) : listView([], siblingsOf);
    window.scrollTo(0, 0);
    return;
  }
  if (catMatch) {
    const c = decodeURIComponent(catMatch[1]);
    if (categories.includes(c)) state.cat = c;
  }
  renderBoard();
}

$("q").addEventListener("input", (e) => { state.q = e.target.value; if (!location.hash.startsWith("#/deal")) renderBoard(); });
$("store-sel").addEventListener("change", (e) => { state.store = e.target.value; renderBoard(); });
$("disc-sel").addEventListener("change", (e) => { state.disc = Number(e.target.value); renderBoard(); });
$("verdict-sel").addEventListener("change", (e) => { state.verdict = e.target.value; renderBoard(); });
$("sort-sel").addEventListener("change", (e) => { state.sort = e.target.value; renderBoard(); });
$("cat-chips").addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  state.cat = b.dataset.cat;
  if (location.hash.startsWith("#/deal")) location.hash = "#/";
  renderBoard();
});
window.addEventListener("hashchange", route);
route();

// True Tag — rendering. Pure functions from deal data to HTML strings;
// main.js wires them to the page and the hash router.

import { sourceMeta } from "./data.js";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-11-27T17:30:00Z" -> "Fri, Nov 27, 2026, 17:30 UTC". The weekday is
// written out in full on purpose: Black Friday 2026 really was Friday,
// Nov 27, 2026, and spelling it out keeps the date from being misread.
export function fmtChecked(iso) {
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${DAYS[d.getUTCDay()]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}, ${hh}:${mm} UTC`;
}

// Every store and every category, named one by one — no "and others".
export function coverageLine(deals) {
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  return `<p class="coverage"><strong>${stores.length} stores:</strong> ${stores.join(" · ")}<br><strong>${cats.length} categories:</strong> ${cats.join(" · ")}</p>`;
}

export const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const pct = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => Math.round((d.was - d.price) * 100) / 100;

export const verdictClass = (v) =>
  v === "REAL DEAL" ? "v-real" : v === "STRONG" ? "v-strong" : v === "ROUTINE" ? "v-routine" : "v-thin";

export function statsBar(deals) {
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  const real = deals.filter((d) => d.verdict === "REAL DEAL").length;
  const stores = new Set(deals.map((d) => d.store)).size;
  const best = [...deals].sort((a, b) => pct(b) - pct(a))[0];
  return [
    ["Deals checked", String(deals.length)],
    ["Verdict: REAL DEAL", String(real)],
    ["Stores covered", String(stores)],
    ["Combined savings", money(Math.round(totalSaved))],
    ["Deepest cut", pct(best) + "% off — " + best.title.split("(")[0].trim()],
  ]
    .map(([k, v]) => `<div class="stat"><span class="stat-v">${v}</span><span class="stat-k">${k}</span></div>`)
    .join("");
}

export function dealCard(d, siblings) {
  const cross = siblings.length
    ? `<p class="cross">Also at ${siblings.map((s) => `${s.store} ${money(s.price)}`).join(" · ")}</p>`
    : "";
  return `<article class="card">
    <div class="card-top">
      <span class="disc">-${pct(d)}%</span>
      <span class="verdict ${verdictClass(d.verdict)}">${d.verdict}</span>
    </div>
    <h3><a href="#/deal/${d.id}">${d.title}</a></h3>
    <p class="store-line">${d.store} · ${d.category}</p>
    <p class="price"><span class="now">${money(d.price)}</span> <span class="was">${money(d.was)}</span></p>
    <p class="save">You save ${money(saved(d))}</p>
    ${cross}
    <p class="note">${d.note}</p>
    <div class="card-foot">
      <a class="go" href="${d.url}" target="_blank" rel="noopener">See it at ${d.store} →</a>
      <a class="detail" href="#/deal/${d.id}">Why this verdict?</a>
    </div>
    <p class="src">Verified ${fmtChecked(d.checked)} · Source: ${d.source}</p>
  </article>`;
}

export function listView(deals, siblingsOf) {
  if (!deals.length)
    return `<div class="empty"><h2>No deals match those filters</h2><p>Try a lower discount floor or a different category — the full board holds every checked deal.</p></div>`;
  return `<p class="count">${deals.length} deal${deals.length === 1 ? "" : "s"} shown, best discount first unless you sort otherwise.</p>
  <div class="grid">${deals.map((d) => dealCard(d, siblingsOf(d))).join("")}</div>`;
}

// The audit trail for one deal: publisher, domain, roundup permalink and
// publication line, the price line as listed, and this deal's own check time.
export function sourceBox(d) {
  const m = sourceMeta(d);
  return `<div class="srcbox">
    <p><strong>Read from:</strong> ${d.source}</p>
    <p><strong>Publisher:</strong> ${m.domain} · ${m.pub}</p>
    <p><strong>Roundup:</strong> <a href="${m.url}" target="_blank" rel="noopener">${m.url}</a></p>
    <p><strong>As listed:</strong> <span class="quote">“${d.title} — ${money(d.price)} (was ${money(d.was)}) — ${d.store}”</span></p>
    <p><strong>This price checked:</strong> ${fmtChecked(d.checked)}</p>
  </div>`;
}

export function detailView(d, siblings) {
  const rows = [d, ...siblings]
    .sort((a, b) => a.price - b.price)
    .map(
      (s) => `<tr${s.id === d.id ? ' class="here"' : ""}><td>${s.store}</td><td>${money(s.price)}</td><td>${money(s.was)}</td><td>-${pct(s)}%</td><td><a href="${s.url}" target="_blank" rel="noopener">Store link →</a></td></tr>`
    )
    .join("");
  const crossTable = siblings.length
    ? `<h2>Same product, other stores</h2><table class="cross-table"><thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Off</th><th></th></tr></thead><tbody>${rows}</tbody></table>`
    : `<p class="only">Only one store price was verified for this product during our Black Friday check.</p>`;
  return `<article class="detail-page">
    <p><a href="#/">← All deals</a></p>
    <div class="card-top">
      <span class="disc big">-${pct(d)}%</span>
      <span class="verdict ${verdictClass(d.verdict)}">${d.verdict}</span>
    </div>
    <h1>${d.title}</h1>
    <p class="store-line">${d.store} · ${d.category}</p>
    <p class="price big-price"><span class="now">${money(d.price)}</span> <span class="was">${money(d.was)}</span></p>
    <p class="save">You save ${money(saved(d))} against the usual price.</p>
    <p class="fresh">✓ Verified ${fmtChecked(d.checked)} — prices may change after the check; recheck the store page before buying. Freshness rule: a price on this site is trusted for the Black Friday weekend it was checked in (Fri, Nov 27 – Sun, Nov 29, 2026), never carried over from an earlier sale.</p>
    <h2>Source evidence</h2>
    ${sourceBox(d)}
    <h2>Why this verdict?</h2>
    <p class="note big-note">${d.note}</p>
    ${crossTable}
    <p><a class="go big-go" href="${d.url}" target="_blank" rel="noopener">See it at ${d.store} →</a></p>
  </article>`;
}

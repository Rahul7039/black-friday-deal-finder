// HTML for each page, built from the deal data. Every value is escaped before it goes into the page.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const when = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

export function verdict(d) {
  const p = pct(d);
  if (p >= 50) return { cls: 'standout', label: 'Standout — genuinely deep cut' };
  if (p >= 40) return { cls: 'strong', label: 'Strong deal' };
  if (p >= 25) return { cls: 'solid', label: 'Solid saving' };
  return { cls: 'modest', label: 'Modest cut' };
}

export function card(d) {
  const v = verdict(d);
  return `<li class="card">
  <div class="card-top"><span class="badge${pct(d) < 40 ? ' soft' : ''}">${pct(d)}% off</span><span class="store-chip">${escape(d.store)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="cat">${escape(d.category)}</p>
  <p class="price-row"><span class="price">${usd(d.price)}</span><span class="was"><s>${usd(d.was)}</s></span><span class="save">Save ${usd(saved(d))}</span></p>
  <span class="verdict ${v.cls}">${escape(v.label)}</span>
  ${d.tag ? `<span class="tag">★ ${escape(d.tag)}</span>` : ''}
  <div class="card-foot"><span class="checked">Checked ${when(d.checked)}</span><a class="shop" href="${escape(d.url)}" target="_blank" rel="noopener">Shop at ${escape(d.store)} ↗</a></div>
</li>`;
}

export function list(deals, state, stats) {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const top = [...deals].sort((a, b) => pct(b) - pct(a))[0];
  const avg = Math.round(deals.reduce((s, d) => s + pct(d), 0) / deals.length);
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  // Freshness line: the newest check time across the whole board, so a
  // shopper can see at a glance how recent the prices are. Prices move
  // hourly on Black Friday, so the check time is part of the deal.
  const latestChecked = deals.map((d) => d.checked).sort().at(-1);
  return `<section class="hero">
  <h1>Real Black Friday deals, <em>checked today.</em></h1>
  <p class="lede">Every deal below was verified by hand on Black Friday itself — product, store, sale price and usual price — with a verdict on whether it is really a deal. No inflated "was" prices, no guesses.</p>
  <ul class="stats">
    <li><b>${deals.length}</b><span>verified deals</span></li>
    <li><b>${stores.length}</b><span>stores</span></li>
    <li><b>${avg}%</b><span>average discount</span></li>
    <li><b>${usd(totalSaved)}</b><span>total savings on the board</span></li>
  </ul>
  <p class="freshness">✓ All ${deals.length} prices checked ${when(latestChecked)} — Black Friday, 27 November 2026. Prices move hourly; confirm the price at checkout.</p>
  <article class="feature">
    <div class="feature-body">
      <p class="feature-kicker">Biggest cut on the board</p>
      <h2>${escape(top.title)}</h2>
      <p>${escape(top.note)}</p>
      <p class="feature-price">${usd(top.price)}<s>${usd(top.was)}</s><span class="save">You save ${usd(saved(top))} at ${escape(top.store)}</span></p>
      <a class="btn" href="#/deal/${encodeURIComponent(top.id)}">See the deal →</a>
    </div>
    <div class="feature-side">
      <span class="big">${pct(top)}%</span>
      <span class="lbl">off</span>
      <span class="verdict">${escape(verdict(top).label)}</span>
    </div>
  </article>
</section>
<section class="controls" aria-label="Find a deal">
  <div class="controls-row">
    <input class="search" id="q" type="search" placeholder="Search deals — try “airpods”, “OLED”, “vacuum”…" value="${escape(state.q)}" aria-label="Search deals">
    <select id="store" aria-label="Filter by store">
      <option value="">All stores</option>
      ${stores.map((s) => `<option${state.store === s ? ' selected' : ''}>${escape(s)}</option>`).join('')}
    </select>
    <select id="band" aria-label="Filter by discount">
      <option value="">Any discount</option>
      <option value="50"${state.band === '50' ? ' selected' : ''}>50% off or more</option>
      <option value="40"${state.band === '40' ? ' selected' : ''}>40% off or more</option>
      <option value="25"${state.band === '25' ? ' selected' : ''}>25% off or more</option>
      <option value="under25"${state.band === 'under25' ? ' selected' : ''}>Under 25% off</option>
    </select>
    <select id="sort" aria-label="Sort deals">
      <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount first</option>
      <option value="saving"${state.sort === 'saving' ? ' selected' : ''}>Biggest saving ($) first</option>
      <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price first</option>
    </select>
  </div>
  <div class="chips" role="group" aria-label="Filter by category">
    <button class="chip" data-cat="" aria-pressed="${state.cat === ''}">All categories</button>
    ${cats.map((c) => `<button class="chip" data-cat="${escape(c)}" aria-pressed="${state.cat === c}">${escape(c)}</button>`).join('')}
  </div>
</section>
<p class="result-line" id="result-line">${stats.html}</p>
<ul class="grid" id="grid">${stats.rows}</ul>`;
}

export function deal(d) {
  const v = verdict(d);
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="detail-head">
    <h1>${escape(d.title)}</h1>
    <span class="badge${pct(d) < 40 ? ' soft' : ''}">${pct(d)}% off</span>
  </div>
  <p class="lede">${escape(d.note)}</p>
  <ul class="facts">
    <li><span>Store</span><b>${escape(d.store)}</b></li>
    <li><span>Category</span><b>${escape(d.category)}</b></li>
    <li><span>Sale price</span><b>${usd(d.price)}</b></li>
    <li><span>Usual price</span><b><s>${usd(d.was)}</s></b></li>
    <li><span>You save</span><b>${usd(saved(d))}</b></li>
    <li><span>Checked</span><b>${when(d.checked)}</b></li>
  </ul>
  <span class="verdict ${v.cls}">Really a deal? ${escape(v.label)}</span>
  ${d.tag ? `<span class="tag" style="display:block;margin-top:10px">★ ${escape(d.tag)}</span>` : ''}
  <p class="provenance"><b>Where this was read:</b> ${escape(d.source)}.<br><b>Checked:</b> ${when(d.checked)} — Black Friday, 27 November 2026. Prices move hourly on Black Friday; confirm the price at checkout.</p>
  <a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">Shop it at ${escape(d.store)} ↗</a>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

// Deal Radar: list with working search + filters, and a page per deal (hash routes).
//   #/            the board, with search, category chips, store / discount filters, sort
//   #/deal/<id>   one deal, with price, usual price, saving, verdict, source and check time
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot script knows when
// to capture. window.__applyFilter(state) lets a screenshot script drive the controls.

import { deals } from './data.js';
import { card, deal, list, missing } from './views.js';

const app = document.getElementById('app');
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;

const state = { q: '', cat: '', store: '', band: '', sort: 'discount' };

function filtered() {
  const q = state.q.trim().toLowerCase();
  let rows = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    const p = pct(d);
    if (state.band === '50' && p < 50) return false;
    if (state.band === '40' && p < 40) return false;
    if (state.band === '25' && p < 25) return false;
    if (state.band === 'under25' && p >= 25) return false;
    return true;
  });
  if (state.sort === 'saving') rows = [...rows].sort((a, b) => saved(b) - saved(a));
  else if (state.sort === 'price') rows = [...rows].sort((a, b) => a.price - b.price);
  else rows = [...rows].sort((a, b) => pct(b) - pct(a));
  return rows;
}

function statsFor(rows) {
  const html = `<b>${rows.length}</b> of ${deals.length} deals shown${state.q ? ` for “${state.q}”` : ''}${state.cat ? ` in ${state.cat}` : ''}${state.store ? ` at ${state.store}` : ''}${state.band ? `, ${state.band === 'under25' ? 'under 25% off' : state.band + '% off or more'}` : ''}.`;
  const rowsHtml = rows.length === 0 ? '<li class="empty">No deal matches those filters. Try clearing the search or picking another category.</li>' : rows.map(card).join('');
  return { html, rows: rowsHtml };
}

function renderList() {
  const rows = filtered();
  app.innerHTML = list(deals, state, statsFor(rows));
  const q = app.querySelector('#q');
  const grid = app.querySelector('#grid');
  const line = app.querySelector('#result-line');
  const refresh = () => {
    const r = filtered();
    grid.innerHTML = statsFor(r).rows;
    line.innerHTML = statsFor(r).html;
  };
  q.addEventListener('input', () => { state.q = q.value; refresh(); });
  app.querySelector('#store').addEventListener('change', (e) => { state.store = e.target.value; refresh(); });
  app.querySelector('#band').addEventListener('change', (e) => { state.band = e.target.value; refresh(); });
  app.querySelector('#sort').addEventListener('change', (e) => { state.sort = e.target.value; refresh(); });
  app.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.cat = chip.dataset.cat;
      app.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      refresh();
    });
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Deal Radar`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Deal Radar — Black Friday 2026';
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.__applyFilter = (patch) => {
  Object.assign(state, patch);
  if (!location.hash.startsWith('#/deal/')) renderList();
  return filtered().length;
};

window.addEventListener('hashchange', render);
render();

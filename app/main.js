// Indonesia in Numbers: the router and the state. Hash routes, one page per
// section; the state lives in memory only, and every control re-renders the
// page it belongs to. Nothing here touches the network.
//
//   #/                dashboard
//   #/population      population
//   #/economy         economy
//   #/regions         regions (search, filter, sort, compare, detail)
//   #/people          people
//   #/environment     environment
//   #/sources         sources (CSV download)
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { HEADLINE, YEARS, SERIES } from './data.js';
import { NAV, dashboard, population, economy, regions, people, environment, sources, notFound } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

const state = {
  route: '/',
  range: 'all',
  search: '',
  region: 'All',
  sort: 'pop',
  compare: new Set(),
  detail: null,
};

const PAGES = {
  '/': { fn: dashboard, title: 'Indonesia in Numbers' },
  '/population': { fn: population, title: 'Population | Indonesia in Numbers' },
  '/economy': { fn: economy, title: 'Economy | Indonesia in Numbers' },
  '/regions': { fn: regions, title: 'Regions | Indonesia in Numbers' },
  '/people': { fn: people, title: 'People | Indonesia in Numbers' },
  '/environment': { fn: environment, title: 'Environment | Indonesia in Numbers' },
  '/sources': { fn: sources, title: 'Sources & methods | Indonesia in Numbers' },
};

function renderNav() {
  nav.innerHTML = NAV.map(([path, label]) =>
    `<a href="#${path}" class="${state.route === path ? 'on' : ''}" ${state.route === path ? 'aria-current="page"' : ''}>${label}</a>`).join('');
}

function render() {
  window.__shotReady = false;
  const hash = location.hash.replace(/^#/, '') || '/';
  state.route = PAGES[hash] ? hash : '/missing';
  const page = PAGES[state.route];
  renderNav();
  if (!page) {
    document.title = 'Not found | Indonesia in Numbers';
    app.innerHTML = notFound();
  } else {
    document.title = page.title;
    app.innerHTML = page.fn(state);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function downloadCsv() {
  const lines = ['indicator,value,unit,source,year'];
  for (const item of HEADLINE) {
    lines.push([`"${item.label}"`, item.value, `"${item.unit}"`, `"${item.source.split(', ')[0]}"`, item.source.split(', ')[1] || ''].join(','));
  }
  lines.push('', 'series,year,value,unit,source');
  for (const key of Object.keys(SERIES)) {
    SERIES[key].forEach((v, i) => lines.push([key, YEARS[i], v, '', ''].join(',')));
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'indonesia-headline-indicators.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  const note = document.getElementById('csv-note');
  if (note) note.textContent = 'Downloaded indonesia-headline-indicators.csv — ' + (lines.length - 1) + ' rows, made in your browser.';
}

// One delegated listener for every control on the site.
app.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'range') {
    state.range = el.dataset.key;
    render();
  } else if (action === 'detail') {
    event.preventDefault();
    state.detail = state.detail === el.dataset.name ? null : el.dataset.name;
    render();
  } else if (action === 'compare') {
    // The checkbox toggles itself; sync the set after the click lands.
    setTimeout(() => {
      if (el.checked) {
        if (state.compare.size >= 3) { el.checked = false; return; }
        state.compare.add(el.dataset.name);
      } else {
        state.compare.delete(el.dataset.name);
      }
      render();
    }, 0);
  } else if (action === 'clear-compare') {
    state.compare.clear();
    render();
  } else if (action === 'download-csv') {
    downloadCsv();
  }
});

app.addEventListener('input', (event) => {
  const el = event.target.closest('[data-action="search"]');
  if (!el) return;
  state.search = el.value;
  render();
  // Keep the caret in the search box after the re-render.
  const box = app.querySelector('[data-action="search"]');
  if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
});

app.addEventListener('change', (event) => {
  const el = event.target.closest('[data-action="region"], [data-action="sort"]');
  if (!el) return;
  if (el.dataset.action === 'region') state.region = el.value;
  if (el.dataset.action === 'sort') state.sort = el.value;
  render();
});

window.addEventListener('hashchange', () => {
  state.range = 'all';
  render();
});

render();

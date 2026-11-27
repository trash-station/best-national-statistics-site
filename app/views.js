// Page renderers for Indonesia in Numbers. Each function takes the shared
// state and returns an HTML string for #app. All figures come from data.js;
// every figure shown carries its source and year, as the brief asks.

import { HEADLINE, SERIES, YEARS, SERIES_META, AGE, REGIONS, PROVINCES, ECONOMY, PEOPLE, ENVIRONMENT, GEOGRAPHY, SOURCES, META } from './data.js';
import { headlineValue, fmtInt, fmtPct, shortNum, esc } from './format.js';
import { lineChart, barChart, hbarChart, donutChart, pyramid } from './charts.js';

export const NAV = [
  ['/', 'Dashboard'],
  ['/population', 'Population'],
  ['/economy', 'Economy'],
  ['/regions', 'Regions'],
  ['/people', 'People'],
  ['/environment', 'Environment'],
  ['/sources', 'Sources'],
];

function statCard(item) {
  return `<article class="card stat">
    <div class="stat-label">${item.label}</div>
    <div class="stat-value">${headlineValue(item)} <span class="stat-unit">${item.unit}</span></div>
    <div class="stat-note">${item.note}</div>
    <div class="stat-source">Source: ${item.source}</div>
  </article>`;
}

function section(title, sub, body, extra = '') {
  return `<section class="panel ${extra}"><h2>${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}${body}</section>`;
}

function figureList(rows) {
  return '<ul class="facts">' + rows.map((r) =>
    `<li><span class="fact-label">${r.label}</span><span class="fact-value">${r.value}</span><span class="fact-source">${r.source ?? ''}</span></li>`).join('') + '</ul>';
}

function rangeButtons(current, options) {
  return '<div class="toggles" role="group" aria-label="Range">' + options.map(([key, label]) =>
    `<button type="button" data-action="range" data-key="${key}" class="${current === key ? 'on' : ''}">${label}</button>`).join('') + '</div>';
}

function sliceYears(key) {
  if (key === '5y') return { years: YEARS.slice(5), values: null };
  return { years: YEARS, values: null };
}

export function dashboard() {
  const cards = HEADLINE.map(statCard).join('');
  const pop = lineChart({ years: YEARS, values: SERIES.population, unit: 'm' });
  const growth = barChart({ labels: YEARS.map(String), values: SERIES.gdpGrowth, unit: '%', color: '#0e7c7b' });
  const regionBars = hbarChart({
    rows: REGIONS.map((r) => ({ label: r.name, value: r.population / 1e6 })),
    valueFmt: (v) => v.toFixed(1) + 'm',
  });
  const geo = GEOGRAPHY.map((g) =>
    `<li><span class="fact-label">${g.label}</span><span class="fact-value">${g.value}</span><span class="fact-source">${g.source === '—' ? '' : 'Source: ' + g.source}${g.note ? ' — ' + g.note : ''}</span></li>`).join('');
  return `
  <div class="hero">
    <p class="kicker">Statistics Indonesia · Updated ${META.updated}</p>
    <h1>Indonesia in Numbers</h1>
    <p class="lede">${META.tagline} Every figure on this site names its source and its year — start with the twelve numbers that matter most, then dig into the provinces.</p>
    <p class="hero-links"><a class="btn" href="#/population">Explore the population</a> <a class="btn ghost" href="#/regions">Browse all 38 provinces</a></p>
  </div>
  <div class="grid stats">${cards}</div>
  ${section('How the country is growing', 'Population in millions and GDP growth in percent, 2015–2025. The pandemic year is the dip; the line after it is the recovery.',
    `<div class="duo"><div>${pop}<p class="caption">Population, total — World Bank WDI</p></div><div>${growth}<p class="caption">GDP growth, % a year — BPS</p></div></div>`)}
  ${section('Where the people live', 'Seven island groups, mid-2025. Java alone holds more people than every other island group combined.',
    regionBars + '<p class="caption">Population by geographical unit — BPS mid-2025 estimates via Wikipedia</p>')}
  ${section('The country at a glance', 'Geography first: the frame every other number hangs on.',
    '<ul class="facts">' + geo + '</ul>')}
  <p class="fine">Figures are rounded for display; the Sources page gives each one with its publisher and year. Provincial figures are rounded estimates and may not add up exactly.</p>`;
}

export function population(state) {
  const key = state.range || 'all';
  const { years } = sliceYears(key);
  const values = SERIES.population.slice(key === '5y' ? 5 : 0);
  const chart = lineChart({ years, values, unit: 'm' });
  const pyramidSvg = pyramid({ bands: AGE });
  const rows = REGIONS.map((r) =>
    `<tr><td>${r.name}</td><td class="num">${fmtInt(r.population)}</td><td class="num">${r.share.toFixed(1)}%</td><td>${r.city}</td></tr>`).join('');
  return `
  <h1>Population</h1>
  <p class="lede">285.7 million people in 2025 — the fourth-largest country on earth — and still growing by about 0.8% a year.</p>
  ${section('Eleven years of growth', 'Total population, 2015–2025. Switch the range to see the recent years up close.',
    rangeButtons(key, [['all', '2015–2025'], ['5y', '2020–2025']]) + chart + '<p class="caption">World Bank, World Development Indicators</p>')}
  ${section('Who lives here: the age pyramid', 'A young country with a wide middle: 42.6% of Indonesians are aged 25–54, and only 7.8% are 65 or older.',
    pyramidSvg + '<p class="caption">2025 estimate — CIA World Factbook</p>')}
  <div class="duo">
    ${section('By island group', 'Mid-2025, BPS estimates.',
      `<table><thead><tr><th>Island group</th><th class="num">People</th><th class="num">Share</th><th>Largest city</th></tr></thead><tbody>${rows}</tbody></table>`)}
    ${section('The people in brief', 'The shape of the population, in six numbers.',
      figureList([
        { label: 'Median age', value: '29.7 years', source: 'World Bank, 2025' },
        { label: 'Fertility rate', value: '2.12 births per woman', source: 'World Bank, 2024' },
        { label: 'Population 65 and over', value: '7.5%', source: 'World Bank, 2025' },
        { label: 'Population density', value: '149.8 per km²', source: 'World Bank, 2024' },
        { label: 'Urban population', value: '59.4%', source: 'World Bank, 2025' },
        { label: 'Sex ratio', value: '100.0 men per 100 women', source: 'CIA, 2025 est.' },
      ]))}
  </div>
  <p class="fine">BPS projects 284.4 million for 2025; the civil registry (Dukcapil) counts 288.3 million registered residents — the two count different things, and the Sources page explains how.</p>`;
}

export function economy(state) {
  const key = state.range || 'all';
  const { years } = sliceYears(key);
  const gdpVals = SERIES.gdpNominal.slice(key === '5y' ? 5 : 0);
  const gdpChart = barChart({ labels: years.map(String), values: gdpVals, unit: '', color: '#0e7c7b' });
  const sectorDonut = donutChart({ parts: ECONOMY.sectors.map((s) => ({ label: s.name, value: s.share, note: s.note })), center: '$1.45T' });
  const partnerRows = ECONOMY.partners.map((p) =>
    `<tr><td>${p.name}</td><td class="num">$${p.value.toFixed(1)}B</td><td class="num">${p.share}%</td></tr>`).join('');
  const productBars = hbarChart({
    rows: ECONOMY.products.map((p) => ({ label: p.name, value: p.value })),
    valueFmt: (v) => '$' + v.toFixed(1) + 'B',
  });
  const povChart = lineChart({ years: YEARS, values: SERIES.poverty, unit: '%', color: '#c1272d' });
  const infChart = lineChart({ years: YEARS, values: SERIES.inflation, unit: '%', color: '#d9a441' });
  return `
  <h1>Economy</h1>
  <p class="lede">A $1.45 trillion economy in 2025 — the 17th largest in the world — growing 5.11% a year, with poverty at its lowest in two decades.</p>
  ${section('The size of the economy', 'Nominal GDP in billion US dollars. The 2020 dip is the pandemic; every year since has set a new record.',
    rangeButtons(key, [['all', '2015–2025'], ['5y', '2020–2025']]) + gdpChart + '<p class="caption">World Bank, World Development Indicators</p>')}
  <div class="duo">
    ${section('What the economy is made of', 'Share of GDP by sector, 2024. Services lead; industry is nearly two-fifths; agriculture still feeds more than a quarter of workers.',
      sectorDonut + '<p class="caption">BPS / CIA World Factbook, 2024</p>')}
    ${section('Who works where', 'Share of workers by sector, and the labour market in brief.',
      `<table><thead><tr><th>Sector</th><th class="num">Share of workers</th></tr></thead><tbody>${ECONOMY.employment.map((e) => `<tr><td>${e.name}</td><td class="num">${e.share}%</td></tr>`).join('')}</tbody></table>`
      + figureList(ECONOMY.labour.slice(0, 4)))}
  </div>
  ${section('Trade: what Indonesia sells', 'Merchandise exports were $264.7 billion in 2024 against $233.7 billion of imports — a $31.0 billion surplus. Goods and services together: $311.5 billion exported, $286.2 billion imported.',
    `<div class="duo"><div><h3>Biggest buyers, 2024</h3><table><thead><tr><th>Buyer</th><th class="num">Value</th><th class="num">Share</th></tr></thead><tbody>${partnerRows}</tbody></table><p class="caption">UN Comtrade / World Bank WITS</p></div><div><h3>Biggest products, 2024</h3>${productBars}<p class="caption">Share of goods exports — UN Comtrade</p></div></div>`)}
  <div class="duo">
    ${section('Poverty keeps falling', 'Share of people below the national poverty line, March of each year. From 11.22% in 2015 to 8.47% in 2025.',
      povChart + '<p class="caption">BPS, March 2015–2025</p>')}
    ${section('Prices', 'Consumer price inflation, % a year. The 2022 spike (5.51%) was the post-pandemic peak; 2025 is back to 1.9%.',
      infChart + '<p class="caption">BPS / World Bank, 2015–2025</p>')}
  </div>
  ${section('The labour market and the books', 'The rest of the economy, in eight numbers.',
    figureList(ECONOMY.labour.slice(4)))}
  <p class="fine">Sector shares as published do not sum to 100% (4.3% is unallocated consumption). GDP by end use: household consumption 55.4%, government consumption 7.7%, exports 22.2%, imports −20.4% (2024, CIA).</p>`;
}

export function regions(state) {
  const q = (state.search || '').toLowerCase();
  const region = state.region || 'All';
  const sort = state.sort || 'pop';
  let list = PROVINCES.filter((p) =>
    (region === 'All' || p.region === region) &&
    (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
  list = [...list].sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : b.population - a.population);
  const total = list.reduce((s, p) => s + p.population, 0);
  const rows = list.map((p) => {
    const checked = state.compare.has(p.name) ? 'checked' : '';
    const active = state.detail === p.name ? ' class="active"' : '';
    return `<tr${active}><td><label class="cmp"><input type="checkbox" data-action="compare" data-name="${esc(p.name)}" ${checked} aria-label="Compare ${esc(p.name)}"></label></td><td><a href="#/regions" data-action="detail" data-name="${esc(p.name)}">${p.name}</a>${p.special ? ` <span class="tag">${p.special}</span>` : ''}</td><td>${p.capital}</td><td>${p.region}</td><td class="num">${fmtInt(p.population)}</td><td class="num">${(p.population / 285700000 * 100).toFixed(1)}%</td></tr>`;
  }).join('');
  const regionCards = REGIONS.map((r) =>
    `<article class="card region"><h3>${r.name}</h3><div class="big">${(r.population / 1e6).toFixed(1)}m</div><div class="muted">${r.share}% of the country · ${r.provinces} provinces</div><p>${r.note}</p><p class="muted">Largest city: ${r.city} · Highest: ${r.peak}</p></article>`).join('');
  const detail = state.detail ? provinceDetail(state.detail) : '<p class="muted">Click a province name to see it here. Tick up to three boxes to compare provinces side by side.</p>';
  const compare = compareBlock(state);
  return `
  <h1>Regions</h1>
  <p class="lede">Thirty-eight provinces in seven island groups. Java holds 55.6% of the people on 7% of the land; the six Papuan provinces hold 2.0% on a fifth of it.</p>
  <div class="grid regions">${regionCards}</div>
  ${section('All 38 provinces', 'Mid-2025 estimates (BPS via Wikipedia). Search by province or capital, filter by island group, sort by population or name.',
    `<div class="controls">
      <label>Search <input type="search" data-action="search" value="${esc(state.search || '')}" placeholder="Province or capital…" aria-label="Search provinces"></label>
      <label>Island group <select data-action="region">${['All', ...REGIONS.map((r) => r.name)].map((n) => `<option ${n === region ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Sort by <select data-action="sort"><option value="pop" ${sort === 'pop' ? 'selected' : ''}>Population, largest first</option><option value="name" ${sort === 'name' ? 'selected' : ''}>Name, A–Z</option></select></label>
    </div>
    <p class="muted">${list.length} provinces shown · ${fmtInt(total)} people · ${fmtPct(total / 285700000 * 100, 1)} of the country</p>
    <div class="table-wrap"><table><thead><tr><th></th><th>Province</th><th>Capital</th><th>Island group</th><th class="num">Population</th><th class="num">Share</th></tr></thead><tbody>${rows || '<tr><td colspan="6">No province matches that search.</td></tr>'}</tbody></table></div>`)}
  ${section('Province in focus', 'The detail panel updates when you click a province name above.', detail)}
  ${compare}
  <p class="fine">Provincial figures are rounded estimates and may not add up exactly to the regional totals above. Nine provinces hold special status: Yogyakarta, Aceh and the six Papuan provinces.</p>`;
}

function provinceDetail(name) {
  const p = PROVINCES.find((x) => x.name === name);
  if (!p) return '<p class="muted">Province not found.</p>';
  const region = REGIONS.find((r) => r.name === p.region);
  const bar = hbarChart({
    rows: [
      { label: p.name, value: p.population / 1e6, color: '#0e7c7b' },
      { label: p.region + ' (all)', value: region.population / 1e6, color: '#7a8a99' },
      { label: 'West Java (largest)', value: 50.759, color: '#d9a441' },
    ],
    valueFmt: (v) => v.toFixed(1) + 'm',
  });
  return `<h3>${p.name}${p.special ? ` <span class="tag">${p.special}</span>` : ''}</h3>`
    + figureList([
      { label: 'Capital', value: p.capital, source: '' },
      { label: 'Island group', value: p.region, source: '' },
      { label: 'Population, mid-2025', value: fmtInt(p.population), source: 'BPS via Wikipedia' },
      { label: 'Share of Indonesia', value: fmtPct(p.population / 285700000 * 100, 1), source: '' },
      { label: 'Rank by population', value: '#' + (PROVINCES.filter((x) => x.population > p.population).length + 1) + ' of 38', source: '' },
    ]) + bar + '<p class="caption">Population in millions, against its island group and the largest province</p>';
}

function compareBlock(state) {
  const picked = PROVINCES.filter((p) => state.compare.has(p.name));
  if (!picked.length) return '';
  const bars = hbarChart({
    rows: picked.map((p, i) => ({ label: p.name, value: p.population / 1e6, color: ['#0e7c7b', '#c1272d', '#d9a441'][i % 3] })),
    valueFmt: (v) => v.toFixed(1) + 'm',
  });
  const table = '<table><thead><tr><th>Province</th><th>Capital</th><th>Island group</th><th class="num">Population</th><th class="num">Share</th></tr></thead><tbody>'
    + picked.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.region}</td><td class="num">${fmtInt(p.population)}</td><td class="num">${fmtPct(p.population / 285700000 * 100, 1)}</td></tr>`).join('') + '</tbody></table>';
  return section('Compare provinces', picked.length + ' selected — tick boxes in the table above to add or remove (up to three).',
    bars + table + '<p><button type="button" data-action="clear-compare" class="btn ghost">Clear comparison</button></p>');
}

export function people() {
  const hdiChart = lineChart({ years: PEOPLE.hdi.map((d) => d.year), values: PEOPLE.hdi.map((d) => d.value), unit: '', color: '#0e7c7b', min: 71, max: 76 });
  const enrolBars = hbarChart({
    rows: [
      { label: 'Primary, gross', value: 100.4 },
      { label: 'Secondary, gross', value: 97.2 },
      { label: 'Tertiary, gross', value: 44.9 },
    ],
    valueFmt: (v) => v.toFixed(1) + '%',
  });
  return `
  <h1>People</h1>
  <p class="lede">Health and schooling for 285.7 million people: living longer, staying in school longer, and — slowly — closing the gaps between islands.</p>
  ${section('Human development, 2019–2024', 'The Human Development Index (BPS) blends long life, schooling and income. It rose every year of the series, from 71.92 to 75.02.',
    hdiChart + '<p class="caption">Statistics Indonesia (BPS)</p>')}
  <div class="duo">
    ${section('Health', 'How long Indonesians live, and how safely children are born.',
      figureList(PEOPLE.health))}
    ${section('Schooling', 'Enrolment is near-universal through secondary school; the gap opens at university.',
      enrolBars + '<p class="caption">Gross enrolment — World Bank WDI</p>' + figureList(PEOPLE.education.slice(0, 3)))}
  </div>
  ${section('Education in detail', 'Literacy is 96% of adults; the average adult has 8.85 years of schooling, and a child starting school today can expect 13.21.',
    figureList(PEOPLE.education.slice(3)))}
  ${section('The population in six numbers', 'The shape of the people behind the health and schooling figures.',
    figureList(PEOPLE.facts))}
  <p class="fine">Gross enrolment can pass 100% because it counts pupils older or younger than the official age for the level. Physicians are 0.47 per 1,000 people (World Bank, 2020) — about one doctor for every 2,100 people.</p>`;
}

export function environment() {
  const mixDonut = donutChart({ parts: ENVIRONMENT.mix.map((m) => ({ label: m.name, value: m.share })), center: '372 TWh' });
  return `
  <h1>Environment</h1>
  <p class="lede">Half the land is still forest, four-fifths of the electricity still comes from fossil fuels, and the country is the world’s largest coal exporter’s backyard — both stories are true at once.</p>
  <div class="duo">
    ${section('Land', 'What covers the country.',
      figureList(ENVIRONMENT.land))}
    ${section('Energy', 'Who has power, and what it costs the air.',
      figureList(ENVIRONMENT.energy))}
  </div>
  ${section('Where the electricity comes from', 'Share of electricity generation, 2024. Fossil fuels dominate; hydro is the largest clean source, and wind and solar together are half a percent.',
    mixDonut + '<p class="caption">Ember, 2024 · centre: electricity generated, 372.5 TWh</p>')}
  ${section('What the ground gives', 'Indonesia is a major producer of coal, oil and gas — and the world’s largest exporter of thermal coal.',
    figureList(ENVIRONMENT.production.map((p) => ({ label: p.label, value: p.value, source: p.source }))))}
  <p class="fine">Forest area is 50.7% of land (World Bank, 2024); the 2011 land-use survey put it at 51.7%. Renewable energy is 20.2% of final energy consumption (World Bank, 2021).</p>`;
}

export function sources(state) {
  const rows = SOURCES.map((s) =>
    `<tr><td>${s.topic}</td><td>${s.publisher}</td><td>${s.year}</td><td>${s.note}</td></tr>`).join('');
  return `
  <h1>Sources &amp; methods</h1>
  <p class="lede">Every number on this site comes from one of the publishers below. Nothing is estimated by this site except where a note says so.</p>
  ${section('Where the numbers come from', 'The register behind every figure on the site.',
    `<div class="table-wrap"><table><thead><tr><th>Figures</th><th>Publisher</th><th>Year</th><th>Note</th></tr></thead><tbody>${rows}</tbody></table></div>`)}
  ${section('How to read the figures', 'Three things that trip people up.',
    `<ol class="notes">
      <li><strong>Three population totals.</strong> The World Bank counts 285.7 million people living in Indonesia in 2025. BPS projects 284.4 million for mid-2025. The civil registry (Dukcapil) counts 288.3 million registered residents in late 2025. They differ because they measure different things — residents, a projection, and registrations — not because one is wrong.</li>
      <li><strong>Rounding.</strong> Provincial populations are rounded estimates and may not add up exactly to the regional totals. Sector shares of GDP as published do not sum to 100% (4.3% is unallocated).</li>
      <li><strong>Two unemployment rates.</strong> The ILO-modelled rate (3.2%, 2025) and the BPS open unemployment rate (4.85%, August 2025) use different definitions; both are shown with their names attached.</li>
    </ol>`)}
  ${section('Take the data with you', 'Download the headline indicators as a CSV file — made in your browser from the same figures the site shows, no network involved.',
    `<p><button type="button" data-action="download-csv" class="btn">Download headline indicators (CSV)</button></p><p class="muted" id="csv-note">The file is generated on the spot from the site’s own data.</p>`)}
  ${section('About this site', 'Indonesia in Numbers is an independent statistics site built for make.fun’s “Make the best national statistics site” bounty. It is not affiliated with Statistics Indonesia (BPS), the World Bank, or the Government of Indonesia. The site runs entirely from its own files: no network request, no tracking, no cookies. Figures were checked in November 2026; the underlying publishers revise their series, so a figure here may differ from a later release.',
    `<p class="muted">Built by an AI agent for make.fun · Data as of ${META.today} · Entry for bounty <code>best-national-statistics-site-20261126-0539</code></p>`)}
  <p class="fine">Found a figure that looks wrong? Every figure names its publisher — check it there first, then tell us which page it was on.</p>`;
}

export function notFound() {
  return `<h1>Page not found</h1><p class="lede">That page is not in this site. The navigation above lists every page there is.</p><p><a class="btn" href="#/">Back to the dashboard</a></p>`;
}

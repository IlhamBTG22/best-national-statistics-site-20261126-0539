// HTML for each page of the atlas, built from data.js. Every figure is
// printed with its source and year; charts come from charts.js.

import {
  ageStructure,
  connectivityStats,
  country,
  economyStats,
  educationStats,
  employmentByIndustry,
  enrolment,
  environmentStats,
  ethnicGroups,
  gdpBySector,
  gdpSeries,
  geographyStats,
  growthSeries,
  headlineStats,
  healthStats,
  labourStats,
  landUse,
  literacy,
  methodNotes,
  neighbours,
  peopleStats,
  populationForecast,
  populationSeries,
  povertyStats,
  provinces,
  regionalPeaks,
  religions,
  sources,
  tradeStats,
} from './data.js';
import { PALETTE, barChart, donut, hBars, lineChart, stackedBar } from './charts.js';
import { esc, fmtCompact, fmtInt, fmtNum, sharePct } from './format.js';

// --- shared pieces ----------------------------------------------------------

function sourceLine(s) {
  const bits = [s.source, s.year].filter(Boolean).join(' · ');
  return bits ? `<span class="src">${esc(bits)}</span>` : '';
}

function statCard(s) {
  return `<div class="stat-card">
  <span class="stat-label">${esc(s.label)}</span>
  <span class="stat-value">${esc(s.value)}</span>
  ${s.note ? `<span class="stat-note">${esc(s.note)}</span>` : ''}
  ${sourceLine(s)}
</div>`;
}

function statGrid(stats) {
  return `<div class="stat-grid">${stats.map(statCard).join('')}</div>`;
}

// A definition-list style table of labelled figures with sources.
function statTable(stats) {
  const rows = stats
    .map(
      (s) => `<tr>
  <th scope="row">${esc(s.label)}${s.note ? `<span class="row-note">${esc(s.note)}</span>` : ''}</th>
  <td class="num">${esc(s.value)}</td>
  <td class="src-cell">${esc([s.source, s.year].filter(Boolean).join(' · '))}</td>
</tr>`,
    )
    .join('');
  return `<div class="table-scroll"><table class="data-table stat-table"><tbody>${rows}</tbody></table></div>`;
}

function figure({ title, body, caption }) {
  return `<figure class="chart-figure">
  <figcaption class="chart-title">${esc(title)}</figcaption>
  ${body}
  ${caption ? `<figcaption class="chart-caption">${caption}</figcaption>` : ''}
</figure>`;
}

function legend(slices) {
  const items = slices
    .map(
      (s, i) =>
        `<li><span class="swatch" style="background:${s.color ?? PALETTE[i % PALETTE.length]}"></span>${esc(s.label)} <strong>${esc(s.display)}</strong></li>`,
    )
    .join('');
  return `<ul class="legend">${items}</ul>`;
}

function pageHead(title, intro) {
  return `<div class="page-head"><h1>${esc(title)}</h1><p>${intro}</p></div>`;
}

// --- Overview ---------------------------------------------------------------

const sections = [
  { href: '#/people', title: 'People', blurb: '285.7 million people: growth since 1960, age structure, religions, ethnic groups and 700+ languages.' },
  { href: '#/economy', title: 'Economy', blurb: 'A US$1.40 trillion economy: GDP since 2015, the industries that produce it, jobs, trade and poverty.' },
  { href: '#/geography', title: 'Geography', blurb: '17,380 islands on the equator: land use, volcanoes, forests and the highest peak of every region.' },
  { href: '#/health-education', title: 'Health & Education', blurb: 'Life expectancy 71.3 years, literacy 95.7%, enrolment from primary school to university.' },
  { href: '#/connectivity', title: 'Connectivity', blurb: '72.8% of people online and 122 mobile subscriptions per 100 people.' },
  { href: '#/provinces', title: 'Provinces', blurb: 'All 38 provinces in one searchable table: capitals, areas, populations and densities.' },
  { href: '#/compare', title: 'Compare', blurb: 'Indonesia beside Malaysia, Thailand, Vietnam, the Philippines and Singapore.' },
  { href: '#/sources', title: 'Sources', blurb: 'Where every number comes from, and the method notes behind the tricky ones.' },
];

export function overviewView() {
  const popChart = lineChart({
    points: populationSeries,
    yFormat: (v) => fmtCompact(v),
    labelEvery: 2,
  });
  const cards = sections
    .map(
      (s) => `<a class="section-card" href="${s.href}">
  <span class="section-card-title">${esc(s.title)} <span aria-hidden="true">→</span></span>
  <span class="section-card-blurb">${esc(s.blurb)}</span>
</a>`,
    )
    .join('');
  return `
<section class="hero">
  <p class="hero-kicker">A national statistics atlas</p>
  <h1>Indonesia in Numbers</h1>
  <p class="hero-lede">The world's largest archipelago nation, measured: <strong>285.7 million people</strong> across <strong>17,380 islands</strong>, a <strong>US$1.40 trillion</strong> economy, and <strong>38 provinces</strong> from Aceh to Papua. Every figure on this site carries its source and year — start with the headlines, then dig into each section.</p>
</section>
${statGrid(headlineStats)}
${figure({
  title: 'Population, 1960–2025',
  body: popChart,
  caption: 'Mid-year population. The UN medium variant reaches 295.9 million in 2030 and 320.7 million in 2050. Source: UN World Population Prospects 2024.',
})}
<h2 class="section-title">Explore the atlas</h2>
<div class="section-grid">${cards}</div>
<section class="fact-box">
  <h2 class="section-title">Country facts</h2>
  ${statTable([
    { label: 'Official name', value: country.officialName },
    { label: 'Capital', value: country.capital },
    { label: 'Currency', value: country.currency },
    { label: 'Official language', value: country.language },
    { label: 'Government', value: country.government },
    { label: 'Independence', value: country.independence },
  ])}
</section>`;
}

// --- People -----------------------------------------------------------------

export function peopleView() {
  const religionSlices = religions.map((r, i) => ({
    ...r,
    color: PALETTE[i % PALETTE.length],
    display: `${fmtNum(r.value, 2)}%`,
  }));
  const ethnicRows = ethnicGroups.map((g) => ({ label: g.label, value: g.value, display: `${fmtNum(g.value, 1)}%` }));
  const forecastRows = populationForecast
    .map((f) => `<tr><th scope="row">${esc(f.label)}</th><td class="num">${esc(f.value)}</td></tr>`)
    .join('');
  return `
${pageHead('People', 'Indonesia is the fourth most populous country on Earth and the most populous Muslim-majority country. Its population has more than tripled since 1960, but growth is slowing as fertility falls toward replacement level.')}
${figure({
  title: 'Population, 1960–2025',
  body: lineChart({ points: populationSeries, yFormat: (v) => fmtCompact(v), labelEvery: 2 }),
  caption: 'Mid-year population, millions. Source: UN World Population Prospects 2024.',
})}
<div class="two-col">
  <div>
    <h2 class="section-title">Age structure, 2024</h2>
    ${stackedBar({ segments: ageStructure.map((a, i) => ({ ...a, color: PALETTE[i] })) })}
    <ul class="legend">${ageStructure.map((a, i) => `<li><span class="swatch" style="background:${PALETTE[i]}"></span>${esc(a.label)} <strong>${esc(a.display)}</strong></li>`).join('')}</ul>
    <p class="note">About two-thirds of Indonesians are of working age. The 15–64 share is the remainder to 100%. Source: UN World Population Prospects 2024.</p>
  </div>
  <div>
    <h2 class="section-title">Where the population is heading</h2>
    <div class="table-scroll"><table class="data-table"><tbody>${forecastRows}</tbody></table></div>
    <p class="note">UN medium-variant projections. Source: UN World Population Prospects 2024.</p>
  </div>
</div>
<h2 class="section-title">Key indicators</h2>
${statTable(peopleStats)}
<div class="two-col">
  <div>
    <h2 class="section-title">Religions, 2024</h2>
    <div class="donut-row">${donut({ slices: religionSlices })}${legend(religionSlices)}</div>
    <p class="note">Share of the population by religion recorded in the population administration system. Source: Kemendagri, 2024.</p>
  </div>
  <div>
    <h2 class="section-title">Largest ethnic groups, 2010 census</h2>
    ${hBars({ rows: ethnicRows, max: 42, labelWidth: 210 })}
    <p class="note">The 2010 census recorded 1,340 ethnic groups; the five largest are shown, with the rest combined. Source: BPS, Population Census 2010.</p>
  </div>
</div>`;
}

// --- Economy ----------------------------------------------------------------

export function economyView() {
  const sectorSlices = [
    ...gdpBySector.slice(0, 8).map((s) => ({ label: s.label, value: s.share, display: `${fmtNum(s.share, 1)}%` })),
    {
      label: 'All other sectors & taxes (computed remainder)',
      value: round1(100 - gdpBySector.slice(0, 8).reduce((a, s) => a + s.share, 0)),
      display: `${fmtNum(round1(100 - gdpBySector.slice(0, 8).reduce((a, s) => a + s.share, 0)), 1)}%`,
    },
  ].map((s, i) => ({ ...s, color: PALETTE[i % PALETTE.length] }));
  const sectorRows = gdpBySector
    .map(
      (s) => `<tr><th scope="row">${esc(s.label)}</th><td class="num">${fmtNum(s.trillion, 1)}</td><td class="num">${fmtNum(s.share, 1)}%</td></tr>`,
    )
    .join('');
  const employmentRows = employmentByIndustry.map((e) => ({
    label: e.label,
    value: e.value,
    display: `${fmtNum(e.value, 2)}%`,
  }));
  return `
${pageHead('Economy', 'Indonesia has Southeast Asia\'s largest economy — US$1.40 trillion in 2024 — built on manufacturing, trade, farming and construction. Growth has held near 5% a year since the pandemic shock of 2020.')}
${figure({
  title: 'GDP, 2015–2024 (current US$ billions)',
  body: lineChart({ points: gdpSeries, yFormat: (v) => fmtInt(v), labelEvery: 1 }),
  caption: 'GDP in current US dollars; the 2020 dip is the COVID-19 pandemic. Source: World Bank, World Development Indicators.',
})}
${figure({
  title: 'Real GDP growth (% year on year)',
  body: barChart({ bars: growthSeries, yFormat: (v) => `${fmtNum(v, 0)}%`, valueFormat: (v) => `${fmtNum(v, 1)}%` }),
  caption: 'Constant-price growth. 2024 growth was 5.03%. Source: BPS national accounts.',
})}
<h2 class="section-title">Headline indicators</h2>
${statGrid(economyStats)}
<div class="two-col">
  <div>
    <h2 class="section-title">GDP by industry, 2024</h2>
    <div class="donut-row">${donut({ slices: sectorSlices })}${legend(sectorSlices)}</div>
    <p class="note">Share of GDP at current prices; total GDP Rp22,139.0 trillion. Source: BPS national accounts, 2024.</p>
  </div>
  <div>
    <h2 class="section-title">Employment by industry, Feb 2025</h2>
    ${hBars({ rows: employmentRows, max: 30, labelWidth: 200 })}
    <p class="note">Share of all employed people. Farming still employs more people than any other industry, even though it produces 12.6% of GDP. Source: BPS Sakernas, February 2025.</p>
  </div>
</div>
<h2 class="section-title">GDP by industry in full (Rp trillion, 2024)</h2>
<div class="table-scroll"><table class="data-table">
  <thead><tr><th scope="col">Industry</th><th scope="col" class="num">Rp trillion</th><th scope="col" class="num">Share of GDP</th></tr></thead>
  <tbody>${sectorRows}</tbody>
  <tfoot><tr><th scope="row">Gross domestic product</th><td class="num">22,139.0</td><td class="num">100%</td></tr></tfoot>
</table></div>
<p class="note">Shares may not sum to 100% because of rounding. Source: BPS national accounts, 2024.</p>
<h2 class="section-title">Work and trade</h2>
${statTable([...labourStats, ...tradeStats])}
<h2 class="section-title">Poverty</h2>
${statTable(povertyStats)}`;
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

// --- Geography --------------------------------------------------------------

export function geographyView() {
  const regionTotals = regionPopulation();
  const regionRows = regionTotals.map((r) => ({
    label: r.region,
    value: r.pop,
    display: fmtCompact(r.pop),
  }));
  const landSlices = landUse.map((l, i) => ({ ...l, color: PALETTE[i % PALETTE.length], display: `${fmtNum(l.value, 1)}%` }));
  const peakRows = regionalPeaks
    .map((p) => `<tr><th scope="row">${esc(p.region)}</th><td>${esc(p.peak)}</td><td class="num">${fmtInt(p.metres)} m</td></tr>`)
    .join('');
  return `
${pageHead('Geography', 'An equatorial archipelago straddling the Ring of Fire: 17,380 islands, 127 active volcanoes, and rainforest covering half the land. More than half the population lives on Java, one of the most densely settled large islands in the world.')}
${statGrid(geographyStats)}
${figure({
  title: 'Population by region, mid-2025',
  body: hBars({ rows: regionRows, labelWidth: 170 }),
  caption: 'Computed on this site by summing the BPS mid-2025 provincial estimates on the Provinces page. Java holds 55.6% of the total.',
})}
<div class="two-col">
  <div>
    <h2 class="section-title">Land use, 2023</h2>
    <div class="donut-row">${donut({ slices: landSlices })}${legend(landSlices)}</div>
    <p class="note">Share of land area. Source: CIA World Factbook estimates, 2023.</p>
  </div>
  <div>
    <h2 class="section-title">Highest peak of each region</h2>
    <div class="table-scroll"><table class="data-table">
      <thead><tr><th scope="col">Region</th><th scope="col">Peak</th><th scope="col" class="num">Height</th></tr></thead>
      <tbody>${peakRows}</tbody>
    </table></div>
    <p class="note">Source: BIG / BPS.</p>
  </div>
</div>
<h2 class="section-title">Environment</h2>
${statTable(environmentStats)}`;
}

// Population per geographical region, summed from the province table.
export function regionPopulation() {
  const order = ['Java', 'Sumatra', 'Sulawesi', 'Kalimantan', 'Lesser Sunda Islands', 'Papua', 'Maluku Islands'];
  const totals = new Map();
  for (const p of provinces) totals.set(p.region, (totals.get(p.region) ?? 0) + p.pop);
  return order.map((region) => ({ region, pop: totals.get(region) ?? 0 }));
}

// --- Health & education -----------------------------------------------------

export function healthEducationView() {
  const literacyRows = literacy.map((l) => ({ label: l.label, value: l.value, display: `${fmtNum(l.value, 1)}%` }));
  const enrolRows = enrolment.map((e) => ({ label: `${e.label} (${e.year})`, value: e.value, display: `${fmtNum(e.value, 1)}%` }));
  return `
${pageHead('Health & Education', 'Life expectancy has reached 71.3 years and almost every child now starts primary school. The gaps that remain are in clean water, doctor density and the jump from secondary school to university.')}
<h2 class="section-title">Health</h2>
${statTable(healthStats)}
<h2 class="section-title">Education</h2>
<div class="two-col">
  <div>
    <h3 class="sub-title">Adult literacy, 2020</h3>
    ${hBars({ rows: literacyRows, max: 100, labelWidth: 110 })}
    <p class="note">Share of people aged 15 and over who can read and write. Source: CIA World Factbook, 2020 estimates.</p>
  </div>
  <div>
    <h3 class="sub-title">Gross enrolment ratio</h3>
    ${hBars({ rows: enrolRows, max: 105, labelWidth: 150 })}
    <p class="note">Enrolled pupils as a share of the official age group; ratios can pass 100% when pupils are over- or under-age. Source: UNESCO via World Bank.</p>
  </div>
</div>
${statTable(educationStats)}`;
}

// --- Connectivity -----------------------------------------------------------

export function connectivityView() {
  const rows = [
    { label: 'Internet users (% of population)', value: 72.8, display: '72.8%' },
    { label: 'Mobile subscriptions (per 100 people)', value: 122.5, display: '122.5' },
    { label: 'Fixed broadband (per 100 people)', value: 4.9, display: '4.9' },
    { label: 'Access to electricity (% of population)', value: 99.9, display: '99.9%' },
  ];
  return `
${pageHead('Connectivity', 'Indonesia skipped the landline era: most people meet the internet first on a phone. There are more mobile subscriptions than people, while fixed broadband is still rare outside the big cities.')}
${figure({
  title: 'Connected, 2024',
  body: hBars({ rows, max: 125, labelWidth: 260 }),
  caption: 'Mobile subscriptions count SIM cards, not people — many Indonesians carry two. Source: World Bank (ITU data), 2024.',
})}
${statTable(connectivityStats)}
<p class="note">With 72.8% of 285.7 million people online, Indonesia has roughly 208 million internet users (computed from the figures above).</p>`;
}

// --- Provinces --------------------------------------------------------------

export const provinceRegions = ['All regions', ...new Set(provinces.map((p) => p.region))];

export function provincesView() {
  const regionOptions = provinceRegions
    .map((r) => `<option value="${esc(r)}">${esc(r)}</option>`)
    .join('');
  return `
${pageHead('Provinces', 'Indonesia is divided into 38 provinces, and below them 416 regencies and 98 cities. Search by name or capital, filter by region, or sort any column. Populations are BPS mid-2025 estimates; density and national share are computed here.')}
<div class="controls" role="search">
  <label class="control">
    <span>Search province or capital</span>
    <input id="province-search" type="search" placeholder="e.g. Bandung, Papua, Bali…" autocomplete="off">
  </label>
  <label class="control">
    <span>Region</span>
    <select id="province-region">${regionOptions}</select>
  </label>
</div>
<div id="province-table"></div>
<p class="note">Source: BPS mid-2025 population estimates and official areas. The 38 estimates sum to 284,438,600 people and 1,890,200 km². The UN\'s national figure for 2025 is 285,721,236 — see the method notes on the <a href="#/sources">Sources</a> page.</p>`;
}

const provinceColumns = [
  { key: 'name', label: 'Province', numeric: false },
  { key: 'capital', label: 'Capital', numeric: false },
  { key: 'region', label: 'Region', numeric: false },
  { key: 'area', label: 'Area (km²)', numeric: true },
  { key: 'pop', label: 'Population (mid-2025)', numeric: true },
  { key: 'density', label: 'People per km²', numeric: true },
  { key: 'share', label: 'Share of Indonesia', numeric: true },
  { key: 'divisions', label: 'Cities + regencies', numeric: true },
];

export function filterProvinces({ query = '', region = 'All regions', sortKey = 'pop', sortDir = -1 } = {}) {
  const totalPop = provinces.reduce((a, p) => a + p.pop, 0);
  const q = query.trim().toLowerCase();
  const rows = provinces
    .filter((p) => region === 'All regions' || p.region === region)
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q))
    .map((p) => ({
      ...p,
      density: p.pop / p.area,
      share: (p.pop / totalPop) * 100,
      divisions: p.cities + p.regencies,
    }));
  rows.sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv;
    return cmp * sortDir;
  });
  return rows;
}

export function provinceTableHtml(state) {
  const rows = filterProvinces(state);
  const totalPop = provinces.reduce((a, p) => a + p.pop, 0);
  const shownPop = rows.reduce((a, p) => a + p.pop, 0);
  const shownArea = rows.reduce((a, p) => a + p.area, 0);
  const head = provinceColumns
    .map((c) => {
      const active = state.sortKey === c.key;
      const arrow = active ? (state.sortDir === 1 ? ' ▲' : ' ▼') : '';
      return `<th scope="col" class="${c.numeric ? 'num' : ''}"><button type="button" class="sort-btn${active ? ' active' : ''}" data-sort="${c.key}" aria-label="Sort by ${esc(c.label)}">${esc(c.label)}${arrow}</button></th>`;
    })
    .join('');
  const body = rows
    .map(
      (p) => `<tr>
  <th scope="row">${esc(p.name)}</th>
  <td>${esc(p.capital)}</td>
  <td>${esc(p.region)}</td>
  <td class="num">${fmtInt(p.area)}</td>
  <td class="num">${fmtInt(p.pop)}</td>
  <td class="num">${fmtInt(p.density)}</td>
  <td class="num">${fmtNum(p.share, 1)}%</td>
  <td class="num">${p.cities} + ${p.regencies}</td>
</tr>`,
    )
    .join('');
  const empty = rows.length === 0 ? `<tr><td colspan="8" class="empty-row">No province matches that search. Try a shorter name, or clear the region filter.</td></tr>` : '';
  return `<p class="table-summary" role="status">Showing <strong>${rows.length}</strong> of 38 provinces · <strong>${fmtInt(shownPop)}</strong> people (${sharePct(shownPop, totalPop)} of Indonesia) · <strong>${fmtInt(shownArea)} km²</strong></p>
<div class="table-scroll"><table class="data-table province-table">
  <thead><tr>${head}</tr></thead>
  <tbody>${body}${empty}</tbody>
</table></div>`;
}

// --- Compare ----------------------------------------------------------------

export function compareView() {
  const gdpRows = [...neighbours]
    .sort((a, b) => b.gdpPerCapita - a.gdpPerCapita)
    .map((n) => ({
      label: n.country,
      value: n.gdpPerCapita,
      display: `US$${fmtInt(n.gdpPerCapita)}`,
      color: n.home ? PALETTE[1] : PALETTE[0],
    }));
  const lifeRows = [...neighbours]
    .sort((a, b) => b.lifeExpectancy - a.lifeExpectancy)
    .map((n) => ({
      label: n.country,
      value: n.lifeExpectancy,
      display: `${fmtNum(n.lifeExpectancy, 1)} yrs`,
      color: n.home ? PALETTE[1] : PALETTE[0],
    }));
  const rows = neighbours
    .map(
      (n) => `<tr${n.home ? ' class="home-row"' : ''}>
  <th scope="row">${esc(n.country)}${n.home ? ' <span class="home-tag">this atlas</span>' : ''}</th>
  <td class="num">${fmtInt(n.pop)}</td>
  <td class="num">US$${fmtInt(n.gdpPerCapita)}</td>
  <td class="num">${fmtNum(n.lifeExpectancy, 1)}</td>
  <td class="num">${fmtNum(n.internet, 1)}%</td>
</tr>`,
    )
    .join('');
  return `
${pageHead('Compare', 'Indonesia beside its five largest ASEAN neighbours. It is by far the most populous of the six; on income per person it sits in the middle of the group, above Vietnam and the Philippines, below Thailand and Malaysia.')}
<div class="table-scroll"><table class="data-table">
  <thead><tr><th scope="col">Country</th><th scope="col" class="num">Population</th><th scope="col" class="num">GDP per capita (US$)</th><th scope="col" class="num">Life expectancy (years)</th><th scope="col" class="num">Internet users</th></tr></thead>
  <tbody>${rows}</tbody>
</table></div>
<p class="note">GDP per capita and life expectancy are for 2024; population and internet use are the latest available year (2024–2025). Source: World Bank, World Development Indicators.</p>
<div class="two-col">
  <div>
    <h2 class="section-title">GDP per capita, 2024</h2>
    ${hBars({ rows: gdpRows, labelWidth: 110 })}
    <p class="note">Singapore (US$94,897) is a city-state financial centre and sets the scale; Indonesia is highlighted in amber. Source: World Bank.</p>
  </div>
  <div>
    <h2 class="section-title">Life expectancy, 2024</h2>
    ${hBars({ rows: lifeRows, max: 85, labelWidth: 110 })}
    <p class="note">Years at birth. Source: World Bank.</p>
  </div>
</div>`;
}

// --- Sources ----------------------------------------------------------------

export function sourcesView() {
  const sourceRows = sources
    .map((s) => `<tr><th scope="row">${esc(s.name)}</th><td>${esc(s.detail)}</td></tr>`)
    .join('');
  const notes = methodNotes.map((n) => `<li>${esc(n)}</li>`).join('');
  return `
${pageHead('Sources', 'Every figure in this atlas was taken from one of the publishers below, researched in November 2026. Each statistic on the site names its source and reference year next to the number.')}
<div class="table-scroll"><table class="data-table">
  <thead><tr><th scope="col">Publisher</th><th scope="col">What it supplied</th></tr></thead>
  <tbody>${sourceRows}</tbody>
</table></div>
<h2 class="section-title">Method notes</h2>
<ul class="notes-list">${notes}</ul>
<p class="note">Publishers revise their series over time, so a figure here may differ slightly from the same indicator looked up later. Where two official sources disagree, this site shows both and says why.</p>`;
}

export function notFoundView() {
  return `${pageHead('Page not found', 'There is no page at this address. <a href="#/">Return to the overview</a>, or pick a section from the menu above.')}`;
}

// Archipelago Atlas — Indonesia in Numbers.
//
// A hash-routed static site; every page is rendered from data.js by views.js
// and charted by charts.js, so the site needs no network:
//
//   #/                  overview
//   #/people            population, age, religions, ethnic groups
//   #/economy           GDP, industries, jobs, trade, poverty
//   #/geography         land, regions, peaks, environment
//   #/health-education  health indicators, literacy, enrolment
//   #/connectivity      internet, mobile, electricity
//   #/provinces         searchable table of all 38 provinces
//   #/compare           Indonesia beside five ASEAN neighbours
//   #/sources           publishers and method notes
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  compareView,
  connectivityView,
  economyView,
  geographyView,
  healthEducationView,
  notFoundView,
  overviewView,
  peopleView,
  provinceTableHtml,
  provincesView,
  sourcesView,
} from './views.js';

const app = document.getElementById('app');

const routes = {
  '': { title: 'Indonesia in Numbers', view: overviewView, nav: 'overview' },
  people: { title: 'People', view: peopleView, nav: 'people' },
  economy: { title: 'Economy', view: economyView, nav: 'economy' },
  geography: { title: 'Geography', view: geographyView, nav: 'geography' },
  'health-education': { title: 'Health & Education', view: healthEducationView, nav: 'health-education' },
  connectivity: { title: 'Connectivity', view: connectivityView, nav: 'connectivity' },
  provinces: { title: 'Provinces', view: provincesView, nav: 'provinces' },
  compare: { title: 'Compare', view: compareView, nav: 'compare' },
  sources: { title: 'Sources', view: sourcesView, nav: 'sources' },
};

// Province table state: search text, region filter, sort column/direction.
const provinceState = { query: '', region: 'All regions', sortKey: 'pop', sortDir: -1 };

function renderProvinceTable() {
  const holder = document.getElementById('province-table');
  if (!holder) return;
  holder.innerHTML = provinceTableHtml(provinceState);
}

function wireProvinces() {
  const search = document.getElementById('province-search');
  const region = document.getElementById('province-region');
  const holder = document.getElementById('province-table');
  if (!search || !region || !holder) return;
  search.addEventListener('input', () => {
    provinceState.query = search.value;
    renderProvinceTable();
  });
  region.addEventListener('change', () => {
    provinceState.region = region.value;
    renderProvinceTable();
  });
  holder.addEventListener('click', (event) => {
    const button = event.target.closest('[data-sort]');
    if (!button) return;
    const key = button.getAttribute('data-sort');
    if (provinceState.sortKey === key) {
      provinceState.sortDir = -provinceState.sortDir;
    } else {
      provinceState.sortKey = key;
      provinceState.sortDir = key === 'name' || key === 'capital' || key === 'region' ? 1 : -1;
    }
    renderProvinceTable();
  });
  renderProvinceTable();
}

// The route slug in the address bar: "#/economy" -> "economy", "#/" -> "".
function routeSlug() {
  return location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
}

function render() {
  window.__shotReady = false;
  const route = routes[routeSlug()];
  if (route) {
    document.title = `${route.title} | Archipelago Atlas`;
    app.innerHTML = route.view();
    if (route.nav === 'provinces') wireProvinces();
  } else {
    document.title = 'Not found | Archipelago Atlas';
    app.innerHTML = notFoundView();
  }
  for (const link of document.querySelectorAll('[data-nav]')) {
    const active = route && link.getAttribute('data-nav') === route.nav;
    link.classList.toggle('active', Boolean(active));
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

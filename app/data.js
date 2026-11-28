// Every statistic shown on the site, with its source and reference year.
// Researched in November 2026 from BPS (Statistics Indonesia), the World
// Bank's World Development Indicators, the UN World Population Prospects
// 2024, the CIA World Factbook, Kemendagri (Ministry of Home Affairs), BIG
// (Geospatial Information Agency), PVMBG (volcano monitoring) and UNDP.
// Where a value is derived on the site (a remainder, a density, a share),
// the caption next to it says "computed".

export const country = {
  name: 'Indonesia',
  officialName: 'Republic of Indonesia',
  capital: 'Jakarta',
  currency: 'Indonesian rupiah (IDR)',
  language: 'Indonesian (Bahasa Indonesia), official; 700+ living local languages',
  government: 'Unitary presidential republic; 38 provinces',
  independence: '17 August 1945 (proclaimed); sovereignty transferred 27 December 1949',
};

// Headline figures for the overview page. `source`/`year` print under each.
export const headlineStats = [
  { label: 'Population', value: '285,721,236', note: '4th most populous country in the world', source: 'UN World Population Prospects 2024', year: '2025 est.' },
  { label: 'Land area', value: '1,904,569 km²', note: '14th largest country by land area', source: 'World Bank', year: '2024' },
  { label: 'GDP', value: 'US$1.40 trillion', note: 'Largest economy in Southeast Asia', source: 'World Bank', year: '2024' },
  { label: 'GDP per capita', value: 'US$4,925', note: 'Upper-middle-income economy', source: 'World Bank', year: '2024' },
  { label: 'Life expectancy', value: '71.3 years', note: 'At birth, both sexes', source: 'World Bank', year: '2024' },
  { label: 'Median age', value: '30.1 years', note: 'Half the population is younger than this', source: 'UN World Population Prospects 2024', year: '2024' },
  { label: 'Internet users', value: '72.8%', note: 'Share of the population online', source: 'World Bank (ITU)', year: '2024' },
  { label: 'Islands', value: '17,380', note: 'Named islands in the archipelago', source: 'BIG (Geospatial Information Agency)', year: '2024' },
];

// --- People -----------------------------------------------------------------

// UN World Population Prospects 2024, mid-year population.
export const populationSeries = [
  { x: 1960, y: 88296070 },
  { x: 1965, y: 101365130 },
  { x: 1970, y: 115657495 },
  { x: 1975, y: 131843848 },
  { x: 1980, y: 148950540 },
  { x: 1985, y: 166776185 },
  { x: 1990, y: 183501098 },
  { x: 1995, y: 199888057 },
  { x: 2000, y: 216077790 },
  { x: 2005, y: 230871650 },
  { x: 2010, y: 246305322 },
  { x: 2015, y: 261799249 },
  { x: 2020, y: 274814866 },
  { x: 2025, y: 285721236 },
];

export const populationForecast = [
  { label: '2030 (UN medium variant)', value: '295,876,648' },
  { label: '2050 (UN medium variant)', value: '320,712,949' },
];

export const peopleStats = [
  { label: 'Population growth', value: '0.81% a year', source: 'UN WPP 2024', year: '2024' },
  { label: 'Fertility rate', value: '2.12 births per woman', source: 'UN WPP 2024', year: '2024' },
  { label: 'Urban population', value: '58.8%', source: 'World Bank', year: '2024' },
  { label: 'Population density', value: '150 people per km²', source: 'World Bank', year: '2024' },
  { label: '2020 census count', value: '270,203,917 people', source: 'BPS, Population Census 2020', year: '2020' },
  { label: 'Ethnic groups recorded', value: '1,340', source: 'BPS, Population Census 2010 classification', year: '2010' },
  { label: 'Living languages', value: '700+', source: 'Ethnologue', year: '2024' },
];

// UN WPP 2024 age shares; the 15–64 share is the remainder to 100.
export const ageStructure = [
  { label: 'Aged 0–14', value: 24.6, display: '24.6%' },
  { label: 'Aged 15–64 (computed remainder)', value: 68.1, display: '68.1%' },
  { label: 'Aged 65 and over', value: 7.3, display: '7.3%' },
];

// Kemendagri population administration data, 2024 (share of population, %).
export const religions = [
  { label: 'Islam', value: 87.09 },
  { label: 'Protestant Christian', value: 7.38 },
  { label: 'Catholic Christian', value: 3.07 },
  { label: 'Hindu', value: 1.67 },
  { label: 'Buddhist', value: 0.71 },
  { label: 'Confucian', value: 0.03 },
  { label: 'Folk and other beliefs', value: 0.04 },
];

// BPS Population Census 2010 (share of population, %); remainder computed.
export const ethnicGroups = [
  { label: 'Javanese', value: 40.2 },
  { label: 'Sundanese', value: 15.5 },
  { label: 'Malay', value: 3.7 },
  { label: 'Batak', value: 3.0 },
  { label: 'Madurese', value: 3.0 },
  { label: 'All other groups (computed remainder)', value: 34.6 },
];

// --- Economy ----------------------------------------------------------------

// World Bank, GDP in current US$ billions.
export const gdpSeries = [
  { x: 2015, y: 860.9 },
  { x: 2016, y: 931.9 },
  { x: 2017, y: 1015.6 },
  { x: 2018, y: 1042.3 },
  { x: 2019, y: 1119.1 },
  { x: 2020, y: 1059.1 },
  { x: 2021, y: 1186.5 },
  { x: 2022, y: 1319.1 },
  { x: 2023, y: 1371.2 },
  { x: 2024, y: 1396.3 },
];

// BPS, real GDP growth, % year on year.
export const growthSeries = [
  { label: '2015', value: 4.9 },
  { label: '2016', value: 5.0 },
  { label: '2017', value: 5.1 },
  { label: '2018', value: 5.2 },
  { label: '2019', value: 5.0 },
  { label: '2020', value: -2.1 },
  { label: '2021', value: 3.7 },
  { label: '2022', value: 5.3 },
  { label: '2023', value: 5.0 },
  { label: '2024', value: 5.03 },
];

export const economyStats = [
  { label: 'GDP per capita', value: 'US$4,925', source: 'World Bank', year: '2024' },
  { label: 'GNI per capita (Atlas)', value: 'US$4,910', source: 'World Bank', year: '2024' },
  { label: 'GDP at purchasing power parity', value: 'US$4.66 trillion', source: 'World Bank', year: '2024' },
  { label: 'Inflation', value: '2.18%', source: 'World Bank / BPS', year: '2024' },
  { label: 'Exchange rate', value: '15,855 IDR per US$', note: 'annual average', source: 'World Bank', year: '2024' },
  { label: 'Government debt', value: '40.8% of GDP', source: 'IMF', year: '2025' },
  { label: 'Current account', value: '−0.6% of GDP', source: 'World Bank', year: '2024' },
  { label: 'Gini index', value: '34.4', note: '0 = equal, 100 = unequal', source: 'World Bank', year: '2025' },
];

// BPS national accounts 2024: value added by industry, Rp trillion and share
// of GDP. Total GDP Rp22,139.0 trillion; shares may not sum to 100 (rounding).
export const gdpBySector = [
  { label: 'Manufacturing', trillion: 4202.9, share: 19.0 },
  { label: 'Wholesale & retail trade; vehicle repair', trillion: 2893.3, share: 13.1 },
  { label: 'Agriculture, forestry & fisheries', trillion: 2791.7, share: 12.6 },
  { label: 'Construction', trillion: 2233.5, share: 10.1 },
  { label: 'Mining & quarrying', trillion: 2026.6, share: 9.2 },
  { label: 'Transportation & warehousing', trillion: 1358.1, share: 6.1 },
  { label: 'Information & communication', trillion: 960.0, share: 4.3 },
  { label: 'Financial services & insurance', trillion: 922.8, share: 4.2 },
  { label: 'Government administration, defence & social security', trillion: 673.5, share: 3.0 },
  { label: 'Education services', trillion: 621.4, share: 2.8 },
  { label: 'Accommodation & food services', trillion: 583.9, share: 2.6 },
  { label: 'Real estate', trillion: 520.7, share: 2.4 },
  { label: 'Other services', trillion: 454.3, share: 2.1 },
  { label: 'Business services', trillion: 424.2, share: 1.9 },
  { label: 'Health & social services', trillion: 278.2, share: 1.3 },
  { label: 'Electricity & gas', trillion: 227.5, share: 1.0 },
  { label: 'Water supply, waste & recycling', trillion: 14.3, share: 0.1 },
  { label: 'Taxes less subsidies on products', trillion: 952.2, share: 4.3 },
];

// BPS Sakernas (National Labour Force Survey), February 2025: share of all
// employed people by industry. "All other industries" is the remainder.
export const employmentByIndustry = [
  { label: 'Agriculture, forestry & fishing', value: 28.54 },
  { label: 'Wholesale & retail trade; vehicle repair', value: 19.26 },
  { label: 'Manufacturing', value: 13.45 },
  { label: 'Accommodation & food services', value: 7.87 },
  { label: 'Construction', value: 5.97 },
  { label: 'All other industries (computed remainder)', value: 24.91 },
];

export const labourStats = [
  { label: 'Labour force', value: '153.05 million', source: 'BPS Sakernas', year: 'Feb 2025' },
  { label: 'Employed', value: '145.77 million', source: 'BPS Sakernas', year: 'Feb 2025' },
  { label: 'Open unemployment rate (TPT)', value: '4.76%', source: 'BPS Sakernas', year: 'Feb 2025' },
  { label: 'Unemployment, ILO modelled', value: '3.2%', note: 'different definition; see Sources', source: 'ILO via World Bank', year: '2025' },
  { label: 'Informal employment', value: '59.40% of workers', source: 'BPS Sakernas', year: 'Feb 2025' },
  { label: 'Average employee wage', value: 'Rp3.09 million / month', source: 'BPS Sakernas', year: 'Feb 2025' },
];

export const tradeStats = [
  { label: 'Goods exports (FOB)', value: 'US$264.7 billion', source: 'BPS customs data', year: '2024' },
  { label: 'Goods imports (CIF)', value: 'US$233.7 billion', source: 'BPS customs data', year: '2024' },
  { label: 'Goods trade balance', value: 'US$31.0 billion surplus', source: 'BPS customs data', year: '2024' },
  { label: 'Exports of goods & services', value: '22.2% of GDP', source: 'World Bank', year: '2024' },
  { label: 'Imports of goods & services', value: '20.4% of GDP', source: 'World Bank', year: '2024' },
];

export const povertyStats = [
  { label: 'Poverty rate', value: '8.47%', note: '23.85 million people', source: 'BPS', year: 'Mar 2025' },
  { label: 'Poverty rate (previous)', value: '8.57%', note: '24.06 million people; poverty line Rp595,242 per person per month', source: 'BPS', year: 'Sep 2024' },
  { label: 'Extreme poverty rate', value: '0.85%', source: 'BPS', year: 'Mar 2025' },
];

// --- Geography --------------------------------------------------------------

export const geographyStats = [
  { label: 'Land area', value: '1,904,569 km²', source: 'World Bank', year: '2024' },
  { label: 'Total area incl. inland water', value: '1,910,931 km²', source: 'CIA World Factbook', year: '2024' },
  { label: 'Coastline', value: '54,716 km', source: 'CIA World Factbook', year: '2024' },
  { label: 'Named islands', value: '17,380', source: 'BIG', year: '2024' },
  { label: 'Active volcanoes', value: '127', source: 'PVMBG', year: '2024' },
  { label: 'Highest point', value: 'Puncak Jaya, 4,884 m', note: 'in Highland Papua', source: 'BIG / BPS', year: '2024' },
  { label: 'Provinces', value: '38', note: 'plus 416 regencies and 98 cities below them', source: 'Kemendagri / BPS', year: '2025' },
];

// CIA World Factbook land-use estimates, 2023 (share of land, %).
export const landUse = [
  { label: 'Forest', value: 50.6 },
  { label: 'Permanent crops', value: 13.9 },
  { label: 'Arable land', value: 9.4 },
  { label: 'Permanent pasture', value: 5.8 },
  { label: 'Other', value: 20.3 },
];

export const environmentStats = [
  { label: 'Forest area', value: '50.7% of land area', source: 'World Bank', year: '2024' },
  { label: 'CO₂ emissions per person', value: '2.87 tonnes', note: 'excluding land use', source: 'World Bank', year: '2024' },
  { label: 'Total CO₂ emissions', value: '812 million tonnes', source: 'World Bank', year: '2024' },
  { label: 'Renewable energy', value: '20.2% of final energy use', source: 'World Bank', year: '2021' },
  { label: 'Fine particle pollution (PM2.5)', value: '17.7 µg/m³ annual mean', source: 'World Bank / WHO', year: '2024' },
];

// Highest point of each geographical region (BIG/BPS).
export const regionalPeaks = [
  { region: 'Sumatra', peak: 'Mount Kerinci', metres: 3805 },
  { region: 'Java', peak: 'Mount Semeru', metres: 3678 },
  { region: 'Kalimantan', peak: 'Mount Bukit Raya', metres: 2278 },
  { region: 'Lesser Sunda Islands', peak: 'Mount Rinjani', metres: 3726 },
  { region: 'Sulawesi', peak: 'Latimojong', metres: 3478 },
  { region: 'Maluku Islands', peak: 'Mount Binaiya', metres: 3027 },
  { region: 'Papua', peak: 'Puncak Jaya', metres: 4884 },
];

// --- Health & education -----------------------------------------------------

export const healthStats = [
  { label: 'Life expectancy at birth', value: '71.3 years', source: 'World Bank', year: '2024' },
  { label: 'Infant mortality', value: '15.2 per 1,000 live births', source: 'UN IGME via World Bank', year: '2024' },
  { label: 'Maternal mortality', value: '140 per 100,000 live births', source: 'WHO / UN', year: '2023' },
  { label: 'Physicians', value: '0.52 per 1,000 people', source: 'WHO via World Bank', year: '2023' },
  { label: 'Health spending', value: '2.7% of GDP', source: 'World Bank', year: '2023' },
  { label: 'Basic drinking water', value: '89.0% of population', source: 'World Bank', year: '2024' },
  { label: 'Basic sanitation', value: '88.2% of population', source: 'World Bank', year: '2024' },
];

// CIA World Factbook literacy estimates, 2020 (% of people aged 15+).
export const literacy = [
  { label: 'All adults', value: 95.7 },
  { label: 'Men', value: 97.3 },
  { label: 'Women', value: 94.0 },
];

// UNESCO via World Bank, gross enrolment ratio (%). Gross ratios can pass
// 100 because pupils may be older or younger than the official age.
export const enrolment = [
  { label: 'Primary', value: 100.4, year: '2025' },
  { label: 'Secondary', value: 97.2, year: '2025' },
  { label: 'Tertiary', value: 44.9, year: '2023' },
];

export const educationStats = [
  { label: 'Mean years of schooling', value: '8.7 years', source: 'UNDP', year: '2023' },
  { label: 'Human Development Index', value: '0.728 (high)', source: 'UNDP', year: '2023' },
  { label: 'Adult literacy', value: '95.7%', source: 'CIA World Factbook', year: '2020 est.' },
];

// --- Connectivity -----------------------------------------------------------

export const connectivityStats = [
  { label: 'Internet users', value: '72.8% of population', source: 'World Bank (ITU)', year: '2024' },
  { label: 'Mobile subscriptions', value: '122.5 per 100 people', note: 'about 347 million subscriptions; many people hold two SIMs', source: 'World Bank (ITU)', year: '2024' },
  { label: 'Fixed broadband subscriptions', value: '4.9 per 100 people', source: 'World Bank (ITU)', year: '2024' },
  { label: 'Access to electricity', value: '99.9% of population', source: 'World Bank', year: '2024' },
];

// --- Provinces --------------------------------------------------------------

// BPS mid-2025 population estimates and official areas. Density and share of
// the national total are computed on the site. The 38 estimates sum to
// 284,438,600; the UN's 2025 figure for the whole country is 285,721,236
// (different method — see Sources).
export const provinces = [
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', area: 56835.02, pop: 5626000, cities: 5, regencies: 18 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', area: 72437.76, pop: 15785800, cities: 8, regencies: 25 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', area: 42107.67, pop: 5914300, cities: 7, regencies: 12 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', area: 89900.78, pop: 6811200, cities: 2, regencies: 10 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', area: 49023.04, pop: 3768500, cities: 2, regencies: 9 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', area: 86771.92, pop: 8928500, cities: 4, regencies: 13 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', area: 20122.21, pop: 2138000, cities: 1, regencies: 9 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', area: 33570.76, pop: 9522900, cities: 2, regencies: 13 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', region: 'Sumatra', area: 16690.23, pop: 1550800, cities: 1, regencies: 6 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', area: 8170.38, pop: 2213500, cities: 2, regencies: 5 },
  { name: 'Jakarta', capital: 'Central Jakarta', region: 'Java', area: 661.53, pop: 10678000, cities: 5, regencies: 1 },
  { name: 'West Java', capital: 'Bandung', region: 'Java', area: 37053.33, pop: 50759000, cities: 9, regencies: 18 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', area: 34347.43, pop: 38233900, cities: 6, regencies: 29 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', area: 3170.36, pop: 3781500, cities: 1, regencies: 4 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', area: 48055.88, pop: 42089300, cities: 9, regencies: 29 },
  { name: 'Banten', capital: 'Serang', region: 'Java', area: 9355.88, pop: 12537400, cities: 4, regencies: 4 },
  { name: 'Bali', capital: 'Denpasar', region: 'Lesser Sunda Islands', area: 5582.83, pop: 4461300, cities: 1, regencies: 8 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Lesser Sunda Islands', area: 19631.99, pop: 5731100, cities: 2, regencies: 8 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Lesser Sunda Islands', area: 46378.11, pop: 5742600, cities: 1, regencies: 21 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', area: 147018.06, pop: 5766000, cities: 2, regencies: 12 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', area: 153430.36, pop: 2845000, cities: 1, regencies: 13 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', region: 'Kalimantan', area: 37125.43, pop: 4323300, cities: 2, regencies: 11 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', area: 126951.76, pop: 4267600, cities: 3, regencies: 7 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', area: 69900.89, pop: 749400, cities: 1, regencies: 4 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', area: 14488.43, pop: 2721400, cities: 4, regencies: 11 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', area: 61496.98, pop: 3156100, cities: 1, regencies: 12 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', area: 45323.98, pop: 9563100, cities: 3, regencies: 21 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', area: 36139.3, pop: 2836700, cities: 2, regencies: 15 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', area: 12024.98, pop: 1242200, cities: 1, regencies: 5 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', area: 16590.67, pop: 1525300, cities: 0, regencies: 6 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku Islands', area: 46133.83, pop: 1970600, cities: 2, regencies: 9 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku Islands', area: 31465.98, pop: 1373800, cities: 2, regencies: 8 },
  { name: 'Papua', capital: 'Jayapura', region: 'Papua', area: 81383.32, pop: 1073600, cities: 1, regencies: 8 },
  { name: 'West Papua', capital: 'Manokwari', region: 'Papua', area: 60308.59, pop: 587600, cities: 0, regencies: 7 },
  { name: 'South Papua', capital: 'Merauke', region: 'Papua', area: 117858.97, pop: 549700, cities: 0, regencies: 4 },
  { name: 'Central Papua', capital: 'Nabire', region: 'Papua', area: 61079.59, pop: 1492300, cities: 0, regencies: 8 },
  { name: 'Highland Papua', capital: 'Jayawijaya', region: 'Papua', area: 52508.66, pop: 1484900, cities: 0, regencies: 8 },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Papua', area: 39103.06, pop: 636400, cities: 1, regencies: 5 },
];

// --- Comparison with ASEAN neighbours ---------------------------------------

// World Bank World Development Indicators: GDP per capita and life
// expectancy for 2024; population and internet use are the latest available
// year (2024–2025). Indonesia's population here is the UN 2025 estimate.
export const neighbours = [
  { country: 'Indonesia', pop: 285721236, gdpPerCapita: 4925, lifeExpectancy: 71.3, internet: 72.8, home: true },
  { country: 'Malaysia', pop: 35977838, gdpPerCapita: 11874, lifeExpectancy: 76.8, internet: 98.0 },
  { country: 'Thailand', pop: 71619863, gdpPerCapita: 7387, lifeExpectancy: 76.6, internet: 90.9 },
  { country: 'Vietnam', pop: 101598527, gdpPerCapita: 4536, lifeExpectancy: 74.7, internet: 84.2 },
  { country: 'Philippines', pop: 116786962, gdpPerCapita: 3985, lifeExpectancy: 69.9, internet: 67.3 },
  { country: 'Singapore', pop: 6111175, gdpPerCapita: 94897, lifeExpectancy: 83.3, internet: 94.4 },
];

// --- Sources ----------------------------------------------------------------

export const sources = [
  { name: 'BPS — Statistics Indonesia (Badan Pusat Statistik)', detail: 'Population Census 2020 and 2010; national accounts (GDP by industry, growth); Sakernas labour-force survey (February 2025); customs trade totals; poverty releases (September 2024, March 2025); provincial mid-2025 population estimates and areas.' },
  { name: 'World Bank — World Development Indicators', detail: 'GDP, GDP per capita, GNI per capita, GDP (PPP), inflation, exchange rate, current account, Gini index, land area and density, urban share, life expectancy, health spending, forest area, CO₂ emissions, internet and mobile subscriptions (ITU data), electricity access, water and sanitation.' },
  { name: 'UN — World Population Prospects 2024', detail: 'Population 1960–2025 and the 2030/2050 medium-variant projections, fertility, median age, population growth and age structure.' },
  { name: 'CIA — World Factbook', detail: 'Total area, coastline, land-use shares, literacy by sex (2020 estimates).' },
  { name: 'Kemendagri — Ministry of Home Affairs', detail: 'Religious affiliation shares (2024 population administration data); number of provinces, regencies and cities.' },
  { name: 'BIG — Geospatial Information Agency', detail: 'Count of named islands (2024) and regional highest points.' },
  { name: 'PVMBG — Centre for Volcanology and Geological Hazard Mitigation', detail: 'Count of active volcanoes (127).' },
  { name: 'UNDP — Human Development Reports', detail: 'Human Development Index 0.728 and mean years of schooling 8.7 (2023).' },
  { name: 'UNESCO via World Bank', detail: 'Gross enrolment ratios for primary, secondary and tertiary education.' },
  { name: 'WHO / UN IGME', detail: 'Maternal mortality (2023), infant mortality (2024), physician density (2023).' },
  { name: 'IMF', detail: 'General government gross debt, 40.8% of GDP (2025).' },
  { name: 'Ethnologue', detail: 'More than 700 living languages spoken in Indonesia.' },
];

export const methodNotes = [
  'Two population totals appear on this site: the UN puts Indonesia at 285,721,236 in 2025, while the 38 BPS provincial estimates for mid-2025 sum to 284,438,600. Both are shown with their source; the difference is method (the UN models births, deaths and migration nationally; BPS projects each province from the 2020 census).',
  'Gross enrolment ratios can exceed 100% because pupils may be older or younger than the official age for their level; primary enrolment of 100.4% does not mean every child is in school.',
  'Indonesia has two unemployment figures: BPS\'s open unemployment rate (TPT, 4.76% in February 2025) counts people actively looking for work in the Sakernas survey, while the ILO modelled estimate (3.2%) applies a harmonised international definition. They are not interchangeable.',
  'Mobile subscriptions (122.5 per 100 people) exceed the population because many people hold more than one SIM card; the figure counts subscriptions, not people.',
  'Province areas are the official BPS figures and sum to 1,890,200 km², slightly below the World Bank land-area figure of 1,904,569 km²; the gap reflects how inland water and coastlines are treated.',
  'Densities and shares on the Provinces page are computed on this site from the BPS area and population figures shown in the same table.',
];

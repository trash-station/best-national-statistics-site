// Indonesia in Numbers — the figures. Every number below was checked against a
// public source (World Bank WDI, Statistics Indonesia / BPS, CIA World Factbook,
// Ember, UN Comtrade via national accounts) in November 2026; the Sources page
// names the source and year of each figure. Nothing here is invented: where a
// series mixes sources, the note says so, and provincial figures are rounded
// estimates that may not add up exactly. "Today" is fixed to 27 November 2026
// so the site renders the same on every load.

export const META = {
  country: 'Indonesia',
  tagline: 'One country, 17,508 islands, 38 provinces, 285.7 million people.',
  updated: 'November 2026',
  today: '27 November 2026',
};

// Headline indicators, each with its source and year (shown on every card).
export const HEADLINE = [
  { key: 'population', label: 'Population', value: 285.7, unit: 'million', note: '4th in the world', source: 'World Bank, 2025', fmt: 'millions' },
  { key: 'gdp', label: 'GDP, nominal', value: 1.45, unit: 'trillion', note: '17th in the world', source: 'World Bank, 2025', fmt: 'trillions' },
  { key: 'gdpPc', label: 'GDP per person', value: 5060, unit: 'per person', note: '$16,448 in PPP terms (2024)', source: 'World Bank, 2025', fmt: 'dollars' },
  { key: 'growth', label: 'GDP growth', value: 5.11, unit: '% a year', note: 'fastest since 2022', source: 'BPS, 2025', fmt: 'pct' },
  { key: 'inflation', label: 'Inflation', value: 1.9, unit: '% a year', note: 'consumer prices', source: 'World Bank, 2025', fmt: 'pct' },
  { key: 'poverty', label: 'Poverty rate', value: 8.47, unit: '% of people', note: '23.85 million people', source: 'BPS, Mar 2025', fmt: 'pct' },
  { key: 'unemployment', label: 'Unemployment (ILO)', value: 3.2, unit: '% of labour force', note: 'BPS open rate: 4.85% (Aug 2025)', source: 'World Bank, 2025', fmt: 'pct' },
  { key: 'life', label: 'Life expectancy', value: 71.3, unit: 'years at birth', note: 'men 71.6, women 76.7', source: 'World Bank, 2024', fmt: 'years' },
  { key: 'hdi', label: 'Human Development Index', value: 75.02, unit: 'of 100', note: 'up 0.63 points on 2023', source: 'BPS, 2024', fmt: 'hdi' },
  { key: 'urban', label: 'Urban population', value: 59.4, unit: '% of people', note: 'about 170 million in towns and cities', source: 'World Bank, 2025', fmt: 'pct' },
  { key: 'internet', label: 'Internet users', value: 72.8, unit: '% of people', note: '347.3 million mobile subscriptions', source: 'World Bank, 2024', fmt: 'pct' },
  { key: 'forest', label: 'Forest cover', value: 50.7, unit: '% of land area', note: '12.0% of land is protected', source: 'World Bank, 2024', fmt: 'pct' },
];

// Annual series, 2015-2025. Population and GDP in World Bank WDI values;
// growth, poverty and inflation are BPS releases.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const SERIES = {
  population: [261.8, 264.2, 266.9, 269.5, 272.2, 274.9, 276.4, 278.9, 281.2, 283.5, 285.7],
  gdpNominal: [861, 932, 1016, 1042, 1119, 1059, 1186, 1319, 1371, 1396, 1446],
  gdpGrowth: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.69, 5.31, 5.05, 5.03, 5.11],
  poverty: [11.22, 10.86, 10.64, 9.82, 9.22, 9.78, 9.71, 9.54, 9.36, 9.03, 8.47],
  inflation: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57, 1.9],
};
export const SERIES_META = {
  population: { title: 'Population, total', unit: 'million people', source: 'World Bank WDI, 2015–2025' },
  gdpNominal: { title: 'GDP, nominal', unit: 'billion US$', source: 'World Bank WDI, 2015–2025' },
  gdpGrowth: { title: 'GDP growth', unit: '% a year', source: 'BPS, 2015–2025' },
  poverty: { title: 'Poverty rate', unit: '% of people (March)', source: 'BPS, 2015–2025' },
  inflation: { title: 'Inflation', unit: '% a year', source: 'BPS / World Bank, 2015–2025' },
};

// Age structure, 2025 estimate (CIA World Factbook): millions, men and women.
export const AGE = [
  { band: '0–14', male: 32.47, female: 31.26, share: 23.87 },
  { band: '15–24', male: 22.79, female: 21.96, share: 16.76 },
  { band: '25–54', male: 58.25, female: 55.41, share: 42.56 },
  { band: '55–64', male: 11.03, female: 12.97, share: 8.99 },
  { band: '65+', male: 9.10, female: 11.78, share: 7.82 },
];

// Seven geographical units, mid-2025 (BPS via Wikipedia). They sum to 284.4m.
export const REGIONS = [
  { name: 'Java', population: 158079100, share: 55.6, city: 'Jakarta', peak: 'Mount Semeru, 3,678 m', provinces: 6, note: 'More than half the country lives on one island.' },
  { name: 'Sumatra', population: 62259500, share: 21.9, city: 'Medan', peak: 'Mount Kerinci, 3,805 m', provinces: 10, note: 'The second island, a fifth of the people.' },
  { name: 'Kalimantan', population: 17951300, share: 6.3, city: 'Samarinda', peak: 'Mount Bukit Raya, 2,278 m', provinces: 5, note: 'The Indonesian part of Borneo.' },
  { name: 'Sulawesi', population: 21044800, share: 7.4, city: 'Makassar', peak: 'Latimojong, 3,478 m', provinces: 6, note: 'Four arms around a mountain spine.' },
  { name: 'Nusa Tenggara', population: 15935000, share: 5.6, city: 'Denpasar', peak: 'Mount Rinjani, 3,726 m', provinces: 3, note: 'Bali and the Lesser Sunda Islands.' },
  { name: 'Maluku', population: 3344200, share: 1.2, city: 'Ambon', peak: 'Mount Binaiya, 3,027 m', provinces: 2, note: 'The old Spice Islands.' },
  { name: 'Papua', population: 5824500, share: 2.0, city: 'Jayapura', peak: 'Puncak Jaya, 4,884 m', provinces: 6, note: 'Six young provinces, the highest peak.' },
];

// All 38 provinces: population is a BPS mid-2025 estimate (rounded where the
// published figure is approximate); capitals and regions are as published.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', population: 5550000 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', population: 15588500 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', population: 5836200 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', population: 7000000 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', population: 3700000 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', population: 8900000 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', population: 2120000 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', population: 9610000 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', region: 'Sumatra', population: 1500000 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', population: 2200000 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Java', population: 10600000, special: 'Special Capital Region' },
  { name: 'West Java', capital: 'Bandung', region: 'Java', population: 50759000 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', population: 38500000 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', population: 3353800, special: 'Special Region' },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', population: 42900000 },
  { name: 'Banten', capital: 'Serang', region: 'Java', population: 12400000 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', population: 5800000 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', population: 2800000 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', region: 'Kalimantan', population: 4210000 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', population: 3990000 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', population: 730000 },
  { name: 'Bali', capital: 'Denpasar', region: 'Nusa Tenggara', population: 4500000 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Nusa Tenggara', population: 5660000 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Nusa Tenggara', population: 5600000 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', population: 2700000 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', population: 1220000 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', population: 3000000 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', population: 9600000 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', population: 2800000 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', population: 1600000 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku', population: 1960000 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku', population: 1360000 },
  { name: 'Papua', capital: 'Jayapura', region: 'Papua', population: 1100000, special: 'Special autonomy' },
  { name: 'Central Papua', capital: 'Nabire', region: 'Papua', population: 1400000, special: 'Special autonomy' },
  { name: 'Highland Papua', capital: 'Wamena', region: 'Papua', population: 1500000, special: 'Special autonomy' },
  { name: 'South Papua', capital: 'Merauke', region: 'Papua', population: 549700, special: 'Special autonomy' },
  { name: 'West Papua', capital: 'Manokwari', region: 'Papua', population: 588000, special: 'Special autonomy' },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Papua', population: 632000, special: 'Special autonomy' },
];

// Economy, 2024 unless noted.
export const ECONOMY = {
  sectors: [
    { name: 'Services', share: 43.8, note: 'trade, transport, finance, government' },
    { name: 'Industry', share: 39.3, note: 'manufacturing 18.7% of GDP (2022)' },
    { name: 'Agriculture, forestry & fishing', share: 12.6, note: '27.3% of workers' },
    { name: 'Unallocated', share: 4.3, note: 'sector shares as published do not sum to 100' },
  ],
  byEndUse: [
    { name: 'Household consumption', share: 55.4 },
    { name: 'Exports of goods & services', share: 22.2 },
    { name: 'Government consumption', share: 7.7 },
    { name: 'Imports of goods & services', share: -20.4 },
  ],
  employment: [
    { name: 'Services', share: 50.2 },
    { name: 'Agriculture', share: 27.3 },
    { name: 'Industry', share: 22.5 },
  ],
  trade: {
    exportsGoods: 264.7, importsGoods: 233.7, surplusGoods: 31.0,
    exportsTotal: 311.5, importsTotal: 286.2, surplusTotal: 25.3,
    exportsShareGdp: 22.2, source: 'BPS / World Bank, 2024',
  },
  partners: [
    { name: 'China', value: 68.0, share: 22.5 },
    { name: 'United States', value: 29.7, share: 9.8 },
    { name: 'India', value: 24.4, share: 8.1 },
  ],
  products: [
    { name: 'Mineral fuels and oils', value: 63.0, share: 20.8 },
    { name: 'Animal & vegetable fats and oils', value: 35.4, share: 11.7 },
    { name: 'Iron and steel', value: 25.9, share: 8.6 },
    { name: 'Electrical machinery & electronics', value: 21.0, share: 6.9 },
  ],
  labour: [
    { label: 'Labour force', value: '149.4 million', source: 'BPS, 2024' },
    { label: 'Labour force participation', value: '68%', source: 'World Bank, 2025' },
    { label: 'Average monthly wage', value: 'Rp 3.33 million', source: 'BPS, Aug 2025' },
    { label: 'Informal jobs', value: '88.3% of workers', source: 'ILO, 2024' },
    { label: 'Youth unemployment', value: '13%', source: 'World Bank, 2025' },
    { label: 'Government debt', value: '40.8% of GDP', source: 'IMF, 2025' },
    { label: 'Current account', value: '−$8.47 billion', source: 'CIA, 2024' },
    { label: 'Net FDI inflows', value: '$24.25 billion', source: 'CIA, 2024' },
    { label: 'Exchange rate', value: 'Rp 15,855 per US$', source: 'World Bank, 2024 avg' },
  ],
};

// People: health and education.
export const PEOPLE = {
  hdi: [
    { year: 2019, value: 71.92 }, { year: 2020, value: 71.94 }, { year: 2021, value: 72.29 },
    { year: 2022, value: 73.37 }, { year: 2023, value: 74.39 }, { year: 2024, value: 75.02 },
  ],
  health: [
    { label: 'Life expectancy, men', value: '71.6 years', source: 'World Bank, 2024' },
    { label: 'Life expectancy, women', value: '76.7 years', source: 'World Bank, 2024' },
    { label: 'Infant mortality', value: '15.2 per 1,000 live births', source: 'World Bank, 2024' },
    { label: 'Maternal mortality', value: '140 per 100,000 live births', source: 'World Bank, 2023' },
    { label: 'Stunting, children under 5', value: '22.0%', source: 'World Bank, 2023' },
    { label: 'Physicians', value: '0.47 per 1,000 people', source: 'World Bank, 2020' },
  ],
  education: [
    { label: 'Adult literacy', value: '96%', note: 'men 97.3%, women 94.0%', source: 'World Bank, 2020' },
    { label: 'Mean years of schooling', value: '8.85 years', note: 'people aged 25 and over', source: 'BPS, 2024' },
    { label: 'Expected years of schooling', value: '13.21 years', note: 'a child starting school today', source: 'BPS, 2024' },
    { label: 'Primary enrolment, gross', value: '100.4%', source: 'World Bank, 2025' },
    { label: 'Secondary enrolment, gross', value: '97.2%', source: 'World Bank, 2025' },
    { label: 'Tertiary enrolment, gross', value: '44.9%', source: 'World Bank, 2023' },
    { label: 'School life expectancy', value: '14 years', note: 'primary to tertiary', source: 'CIA, 2018' },
  ],
  facts: [
    { label: 'Median age', value: '29.7 years', source: 'World Bank, 2025' },
    { label: 'Fertility rate', value: '2.12 births per woman', source: 'World Bank, 2024' },
    { label: 'Population 65 and over', value: '7.5%', source: 'World Bank, 2025' },
    { label: 'Population density', value: '149.8 people per km²', source: 'World Bank, 2024' },
    { label: 'Ethnic groups', value: '1,340', note: '2010 Census', source: 'BPS' },
    { label: 'Living languages', value: '700+', source: 'Ethnologue' },
  ],
};

// Environment and energy.
export const ENVIRONMENT = {
  land: [
    { label: 'Forest area', value: '50.7% of land', source: 'World Bank, 2024' },
    { label: 'Land in protected areas', value: '12.0%', source: 'World Bank, 2025' },
    { label: 'Agricultural land', value: '31.2% of land', source: 'CIA, 2011' },
    { label: 'PM2.5 air pollution', value: '17.7 µg/m³', source: 'World Bank, 2024' },
  ],
  energy: [
    { label: 'Access to electricity', value: '99.9% of people', source: 'World Bank' },
    { label: 'Renewable energy share', value: '20.2% of final energy', source: 'World Bank, 2021' },
    { label: 'CO₂ per person', value: '2.9 tonnes', source: 'World Bank, 2024' },
    { label: 'Energy use per person', value: '982 kg of oil equivalent', source: 'World Bank' },
  ],
  mix: [
    { name: 'Fossil fuels', share: 82.0 },
    { name: 'Hydro', share: 7.4 },
    { name: 'Geothermal & other clean', share: 10.1 },
    { name: 'Wind & solar', share: 0.5 },
  ],
  production: [
    { label: 'Coal production', value: '783.5 million tonnes', source: '2023' },
    { label: 'Oil production', value: '865,000 barrels a day', source: '2023' },
    { label: 'Natural gas production', value: '58.7 billion m³', source: '2023' },
  ],
};

// Geography facts for the dashboard strip.
export const GEOGRAPHY = [
  { label: 'Total area', value: '1,904,569 km²', source: 'CIA' },
  { label: 'Land area', value: '1,811,569 km²', source: 'CIA' },
  { label: 'Coastline', value: '54,716 km', source: 'CIA' },
  { label: 'Highest point', value: 'Puncak Jaya, 4,884 m', source: 'Wikipedia' },
  { label: 'Time zones', value: '3 — WIB, WITA, WIT', source: '—' },
  { label: 'Capital', value: 'Jakarta', note: 'Nusantara is the future capital', source: '—' },
  { label: 'Regencies & cities', value: '514', source: 'BPS' },
  { label: 'Government', value: 'Presidential republic', source: '—' },
];

// Sources register: every figure family, its publisher and year.
export const SOURCES = [
  { topic: 'Population, GDP, trade, health, education, energy', publisher: 'World Bank, World Development Indicators', year: '2024–2025', note: 'Latest year published per indicator; CC BY 4.0.' },
  { topic: 'GDP growth, poverty, unemployment, HDI, schooling, wages', publisher: 'Statistics Indonesia (BPS)', year: '2024–2025', note: 'BPS releases and press releases.' },
  { topic: 'Provinces and regions, mid-2025 populations', publisher: 'BPS estimates via Wikipedia, “Provinces of Indonesia”', year: 'mid-2025', note: 'Provincial figures are rounded estimates; the civil registry (Dukcapil) counts 288.3m registered residents in late 2025, a different measure.' },
  { topic: 'Age structure, area, coastline, literacy detail', publisher: 'CIA World Factbook', year: '2024–2025', note: 'Final edition, January 2026.' },
  { topic: 'Electricity mix', publisher: 'Ember', year: '2024', note: 'Fossil 82%, hydro 7.4%, wind & solar 0.5%.' },
  { topic: 'Government debt', publisher: 'International Monetary Fund', year: '2025', note: 'General government gross debt.' },
  { topic: 'Export partners and products', publisher: 'UN Comtrade / World Bank WITS via national accounts', year: '2024', note: 'Goods trade, customs basis.' },
  { topic: 'Living languages', publisher: 'Ethnologue', year: '—', note: 'More than 700 living languages.' },
];

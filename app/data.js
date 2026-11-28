// data.js — all figures for NusaStats (Statistik Indonesia).
// Sources: BPS (Statistics Indonesia) 2024 publications, World Bank 2024, IMF 2024.
// Province figures are rounded approximations from BPS 2024 releases
// (population mid-2024, area, GRDP at current prices). They are labelled
// with their source and year wherever they appear on the page.

export const NATIONAL = {
  name: "Indonesia",
  population: 283.5, // million, BPS mid-2024
  populationYear: 2024,
  areaKm2: 1904569,
  gdpUsdBillion: 1396, // World Bank 2024
  gdpPerCapitaUsd: 4925, // World Bank 2024
  provinces: 38,
  regenciesCities: 514,
  lifeExpectancy: 74.0, // BPS 2024
  literacy: 96.7, // BPS 2024, age 15+
  meanSchooling: 9.04, // BPS 2024, years
  unemployment: 4.91, // BPS Aug 2024, %
  poverty: 8.57, // BPS Sep 2024, %
  inflation: 1.57, // BPS Dec 2024, yoy %
  hdi: 75.02, // BPS 2024
  gini: 0.379, // BPS 2024
};

// GDP in current US$ billion (World Bank), 2019-2024.
export const GDP_SERIES = [
  { year: 2019, value: 1119 },
  { year: 2020, value: 1059 },
  { year: 2021, value: 1186 },
  { year: 2022, value: 1319 },
  { year: 2023, value: 1371 },
  { year: 2024, value: 1396 },
];

// Share of GDP by sector, 2024 (BPS, %).
export const SECTORS = [
  { name: "Manufaktur", share: 18.7 },
  { name: "Perdagangan", share: 13.0 },
  { name: "Pertanian, kehutanan & perikanan", share: 12.5 },
  { name: "Konstruksi", share: 9.9 },
  { name: "Pertambangan", share: 8.6 },
  { name: "Transportasi & pergudangan", share: 6.0 },
  { name: "Informasi & komunikasi", share: 4.1 },
  { name: "Jasa keuangan", share: 4.0 },
  { name: "Lainnya", share: 23.2 },
];

// Five largest cities, city-proper population, approx. 2024 (BPS).
export const CITIES = [
  { name: "Jakarta", province: "DKI Jakarta", pop: 10.56 },
  { name: "Surabaya", province: "Jawa Timur", pop: 2.97 },
  { name: "Medan", province: "Sumatera Utara", pop: 2.54 },
  { name: "Bandung", province: "Jawa Barat", pop: 2.51 },
  { name: "Bekasi", province: "Jawa Barat", pop: 2.49 },
];

// Population by island group, million, 2024 (BPS, approx).
export const ISLAND_POP = [
  { name: "Jawa", pop: 156.4, share: 55.2 },
  { name: "Sumatera", pop: 61.0, share: 21.5 },
  { name: "Kalimantan", pop: 17.5, share: 6.2 },
  { name: "Sulawesi", pop: 20.7, share: 7.3 },
  { name: "Papua", pop: 5.6, share: 2.0 },
  { name: "Bali & Nusa Tenggara", pop: 15.6, share: 5.5 },
  { name: "Maluku", pop: 3.4, share: 1.2 },
];

// Each province: id, name, region (island group), capital, population
// (million, BPS 2024 approx), area (km2), GRDP (Rp trillion, 2024 approx),
// HDI (BPS 2024 approx), SVG path in a 1000x470 viewBox, label point.
// The paths are simplified, hand-drawn shapes positioned so the map reads
// as Indonesia: Sumatra running north-west to south-east, Java long and
// thin below it, Kalimantan large in the centre, Sulawesi in its K-shape,
// Maluku's small islands, and Papua large in the east.
export const PROVINCES = [
  { id: "aceh", name: "Aceh", region: "Sumatera", capital: "Banda Aceh", pop: 5.55, area: 57956, grdp: 205, hdi: 74.5, path: "M28,18 L78,14 L92,42 L70,66 L38,58 Z", label: [58, 40] },
  { id: "sumut", name: "Sumatera Utara", region: "Sumatera", capital: "Medan", pop: 15.59, area: 72981, grdp: 1100, hdi: 74.6, path: "M52,62 L104,58 L112,100 L96,118 L60,108 Z", label: [82, 88] },
  { id: "sumbar", name: "Sumatera Barat", region: "Sumatera", capital: "Padang", pop: 5.76, area: 42013, grdp: 285, hdi: 74.6, path: "M72,110 L108,106 L118,148 L88,152 L70,132 Z", label: [95, 130] },
  { id: "riau", name: "Riau", region: "Sumatera", capital: "Pekanbaru", pop: 6.69, area: 87024, grdp: 970, hdi: 74.9, path: "M112,100 L158,88 L172,118 L160,148 L122,146 L112,124 Z", label: [142, 118] },
  { id: "kepri", name: "Kepulauan Riau", region: "Sumatera", capital: "Tanjung Pinang", pop: 2.21, area: 8202, grdp: 340, hdi: 78.0, path: "M176,96 L196,92 L200,110 L182,114 Z M186,122 L200,120 L202,132 L188,134 Z", label: null },
  { id: "jambi", name: "Jambi", region: "Sumatera", capital: "Jambi", pop: 3.65, area: 50058, grdp: 270, hdi: 73.8, path: "M122,148 L162,146 L172,182 L138,190 L120,170 Z", label: null },
  { id: "sumsel", name: "Sumatera Selatan", region: "Sumatera", capital: "Palembang", pop: 8.84, area: 91592, grdp: 620, hdi: 73.5, path: "M138,190 L174,182 L196,196 L200,232 L162,238 L136,220 Z", label: [166, 212] },
  { id: "babel", name: "Kep. Bangka Belitung", region: "Sumatera", capital: "Pangkal Pinang", pop: 1.48, area: 16424, grdp: 100, hdi: 72.9, path: "M214,196 L232,192 L236,210 L218,214 Z M222,222 L236,220 L238,234 L224,236 Z", label: null },
  { id: "bengkulu", name: "Bengkulu", region: "Sumatera", capital: "Bengkulu", pop: 2.06, area: 19919, grdp: 95, hdi: 73.4, path: "M88,152 L118,148 L124,182 L120,214 L96,210 L84,180 Z", label: null },
  { id: "lampung", name: "Lampung", region: "Sumatera", capital: "Bandar Lampung", pop: 9.42, area: 34624, grdp: 430, hdi: 72.5, path: "M136,220 L162,238 L200,232 L206,262 L172,272 L140,258 Z", label: [170, 250] },
  { id: "banten", name: "Banten", region: "Jawa", capital: "Serang", pop: 12.43, area: 9663, grdp: 800, hdi: 74.4, path: "M238,318 L272,312 L280,340 L252,350 L236,336 Z", label: null },
  { id: "jabar", name: "Jawa Barat", region: "Jawa", capital: "Bandung", pop: 50.35, area: 35378, grdp: 2600, hdi: 74.9, path: "M296,318 L352,318 L356,348 L330,360 L296,350 Z", label: [324, 340] },
  { id: "jakarta", name: "DKI Jakarta", region: "Jawa", capital: "Jakarta", pop: 10.56, area: 664, grdp: 3400, hdi: 84.2, path: "M280,322 L296,320 L298,336 L282,338 Z", label: [288, 312] },
  { id: "jateng", name: "Jawa Tengah", region: "Jawa", capital: "Semarang", pop: 37.89, area: 32801, grdp: 1600, hdi: 74.4, path: "M352,318 L408,322 L406,356 L372,362 L356,348 Z", label: [380, 340] },
  { id: "diy", name: "DI Yogyakarta", region: "Jawa", capital: "Yogyakarta", pop: 3.76, area: 3133, grdp: 180, hdi: 81.9, path: "M372,362 L392,360 L394,374 L374,376 Z", label: null },
  { id: "jatim", name: "Jawa Timur", region: "Jawa", capital: "Surabaya", pop: 41.81, area: 47803, grdp: 2900, hdi: 74.5, path: "M408,322 L472,326 L470,360 L430,366 L406,356 Z", label: [438, 344] },
  { id: "bali", name: "Bali", region: "Jawa", capital: "Denpasar", pop: 4.36, area: 5780, grdp: 280, hdi: 78.5, path: "M478,368 L506,364 L510,384 L482,388 Z", label: [494, 404] },
  { id: "ntb", name: "Nusa Tenggara Barat", region: "Bali & Nusa Tenggara", capital: "Mataram", pop: 5.60, area: 18572, grdp: 170, hdi: 71.9, path: "M514,366 L552,366 L550,388 L516,388 Z", label: null },
  { id: "ntt", name: "Nusa Tenggara Timur", region: "Bali & Nusa Tenggara", capital: "Kupang", pop: 5.66, area: 47931, grdp: 130, hdi: 68.5, path: "M558,368 L616,372 L612,398 L560,396 Z", label: [587, 412] },
  { id: "kalbar", name: "Kalimantan Barat", region: "Kalimantan", capital: "Pontianak", pop: 5.82, area: 147307, grdp: 280, hdi: 70.5, path: "M308,96 L398,84 L406,150 L392,182 L316,176 L304,140 Z", label: [352, 136] },
  { id: "kalteng", name: "Kalimantan Tengah", region: "Kalimantan", capital: "Palangka Raya", pop: 2.74, area: 153564, grdp: 200, hdi: 73.4, path: "M406,150 L452,150 L466,190 L452,238 L398,234 L392,182 Z", label: [428, 196] },
  { id: "kalsel", name: "Kalimantan Selatan", region: "Kalimantan", capital: "Banjarmasin", pop: 4.23, area: 38744, grdp: 260, hdi: 73.5, path: "M398,234 L452,238 L458,264 L410,268 L392,252 Z", label: [425, 252] },
  { id: "kaltim", name: "Kalimantan Timur", region: "Kalimantan", capital: "Samarinda", pop: 4.01, area: 127347, grdp: 900, hdi: 79.4, path: "M470,112 L524,96 L532,150 L520,196 L466,190 L452,150 Z", label: [492, 148] },
  { id: "kaltara", name: "Kalimantan Utara", region: "Kalimantan", capital: "Tanjung Selor", pop: 0.74, area: 75467, grdp: 130, hdi: 74.8, path: "M404,66 L512,52 L524,96 L470,112 L404,104 Z", label: [462, 82] },
  { id: "sulut", name: "Sulawesi Utara", region: "Sulawesi", capital: "Manado", pop: 2.75, area: 13892, grdp: 180, hdi: 74.9, path: "M622,96 L690,92 L700,120 L672,142 L628,136 Z", label: [660, 116] },
  { id: "gorontalo", name: "Gorontalo", region: "Sulawesi", capital: "Gorontalo", pop: 1.25, area: 11257, grdp: 55, hdi: 71.2, path: "M584,128 L628,122 L634,150 L592,158 L578,144 Z", label: null },
  { id: "sulteng", name: "Sulawesi Tengah", region: "Sulawesi", capital: "Palu", pop: 3.06, area: 61841, grdp: 260, hdi: 71.5, path: "M576,158 L634,150 L646,196 L612,214 L574,206 Z", label: [606, 182] },
  { id: "sulbar", name: "Sulawesi Barat", region: "Sulawesi", capital: "Mamuju", pop: 1.52, area: 16787, grdp: 60, hdi: 70.9, path: "M540,196 L576,192 L582,232 L546,238 L536,216 Z", label: null },
  { id: "sulsel", name: "Sulawesi Selatan", region: "Sulawesi", capital: "Makassar", pop: 9.49, area: 46717, grdp: 640, hdi: 74.4, path: "M540,238 L582,232 L596,258 L592,296 L552,298 L536,268 Z", label: [566, 268] },
  { id: "sultra", name: "Sulawesi Tenggara", region: "Sulawesi", capital: "Kendari", pop: 2.77, area: 38068, grdp: 170, hdi: 73.0, path: "M596,258 L646,246 L658,276 L640,300 L592,296 Z", label: [624, 274] },
  { id: "malut", name: "Maluku Utara", region: "Maluku", capital: "Sofifi", pop: 1.40, area: 31982, grdp: 70, hdi: 71.3, path: "M716,104 L758,100 L766,138 L742,156 L720,142 Z", label: [740, 128] },
  { id: "maluku", name: "Maluku", region: "Maluku", capital: "Ambon", pop: 1.96, area: 46914, grdp: 55, hdi: 72.6, path: "M736,224 L786,220 L796,256 L772,282 L740,272 Z", label: [766, 252] },
  { id: "papua-barat-daya", name: "Papua Barat Daya", region: "Papua", capital: "Sorong", pop: 0.62, area: 39123, grdp: 70, hdi: 71.0, path: "M798,168 L848,162 L856,206 L806,212 Z", label: null },
  { id: "papua-barat", name: "Papua Barat", region: "Papua", capital: "Manokwari", pop: 1.22, area: 60275, grdp: 100, hdi: 73.0, path: "M848,162 L898,168 L892,214 L856,206 Z", label: [872, 190] },
  { id: "papua", name: "Papua", region: "Papua", capital: "Jayapura", pop: 1.11, area: 82680, grdp: 250, hdi: 61.4, path: "M898,168 L988,160 L994,206 L956,216 L892,214 Z", label: [944, 190] },
  { id: "papua-pegunungan", name: "Papua Pegunungan", region: "Papua", capital: "Wamena", pop: 1.47, area: 51213, grdp: 35, hdi: 59.0, path: "M892,214 L956,216 L950,262 L898,260 Z", label: [924, 240] },
  { id: "papua-tengah", name: "Papua Tengah", region: "Papua", capital: "Nabire", pop: 1.35, area: 66130, grdp: 60, hdi: 61.0, path: "M856,206 L892,214 L898,260 L858,262 Z", label: null },
  { id: "papua-selatan", name: "Papua Selatan", region: "Papua", capital: "Merauke", pop: 0.52, area: 117849, grdp: 40, hdi: 63.0, path: "M858,262 L950,262 L946,300 L862,298 Z", label: [904, 282] },
];

export const REGIONS = ["Sumatera", "Jawa", "Kalimantan", "Sulawesi", "Maluku", "Papua", "Bali & Nusa Tenggara"];

export const REGION_COLORS = {
  "Sumatera": "#0f766e",
  "Jawa": "#b45309",
  "Kalimantan": "#15803d",
  "Sulawesi": "#7c3aed",
  "Maluku": "#db2777",
  "Papua": "#0369a1",
  "Bali & Nusa Tenggara": "#ca8a04",
};

export function provinceById(id) {
  return PROVINCES.find((p) => p.id === id) || null;
}

export function density(p) {
  return Math.round((p.pop * 1e6) / p.area);
}

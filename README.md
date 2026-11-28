# NusaStats — Statistik Indonesia

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Repo](https://img.shields.io/badge/repo-naylafeb%2Fbest--national--statistics--site--20261126--0539-green)](https://github.com/naylafeb/best-national-statistics-site-20261126-0539)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A national statistics site for **Indonesia** — built for the [make.fun bounty "Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it is

- **A large, clear, interactive map of Indonesia** dominates the homepage: all 38 provinces (including the four new Papuan provinces) as pure inline SVG — no WebGL, no libraries. Hover highlights a province, click it to open a detail panel with population, area, density, GRDP and HDI. A region filter (Sumatera, Jawa, Kalimantan, Sulawesi, Maluku, Papua, Bali & Nusa Tenggara) and a province search sit beside it.
- **Real national figures, dated and cited in-page**: 283.5 million people (BPS 2024), GDP US$1,396 billion (World Bank 2024), GDP per capita US$4,925, life expectancy 74.0 years, poverty 8.57%, unemployment 4.91%, inflation 1.57%.
- **Four topic tabs** — Economy, Population, Education, Health — with bar charts (GDP 2019–2024, GDP by sector, population by island group), the five largest cities, and key indicators.
- **A sortable table of all 38 provinces** (population, area, density, GRDP, HDI) with search, and a **compare tool** that puts any two provinces side by side.
- **Dark/light theme toggle**, fully responsive down to phone size, and fully static: no build step, no network requests, no trackers.

## Data sources

- **BPS (Badan Pusat Statistik)** — Statistik Indonesia 2024; mid-2024 population projections; provincial GRDP, HDI, poverty, unemployment and inflation releases.
- **World Bank** — World Development Indicators 2024 (GDP, GDP per capita).
- **IMF** — World Economic Outlook 2024.
- **Kemenkes / SSGI 2023; BPJS Kesehatan 2024** — stunting and JKN coverage.

Provincial figures are rounded approximations from BPS 2024 publications, labelled as such on the page. The map is an original simplified graphic for visualisation, not an official boundary map. NusaStats is an independent project and not an official BPS site.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

Or open `app/index.html` directly — the site works from local files with no server and no network.

## Entry program

`main.ts` copies `app/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR` locally) and writes `/output/dossier.json` with the vendored `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

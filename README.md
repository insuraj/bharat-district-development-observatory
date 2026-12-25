# Bharat District Development Observatory (BDDO)

An interactive, data-driven digital platform for understanding India's districts:
**India map → state/district selection → sourced district profile → indicators and charts → reproducible clustering.**

Academic prototype (BS Computer Science and Data Analytics, 2026–27). The long-term
vision is an India-wide public platform; this repository demonstrates a complete
working journey on a limited pilot dataset.

> **Data notice:** the 16 pilot districts carry clearly labelled **prototype sample
> indicator values** so the full flow can be demonstrated. They are **not official
> statistics**, and complete national coverage is not claimed. Every value carries a
> unit, reference-period note, source and status; unavailable values are shown as
> unavailable, never as zero. Replace the sample values with verified official data
> (see the source register) before publishing any figure.

## Features

- **Home + 2D map explorer** (Leaflet) with pilot-district headquarters pins, search,
  and a list alternative that works without the map
- **District directory & profiles** — overview, indicators, demographics/education/health,
  infrastructure, economy/agriculture, schemes, public directory, history/culture, sources
- **District comparison** with charts and exact-value tables
- **Analytics dashboard** — descriptive statistics, correlation, and reproducible
  K-Means clustering (k = 2–5, standardised features, elbow/silhouette, cluster
  profiles, exclusions and limitations)
- **Data & Indices** catalogue with the official source register (LGD, Census, NFHS,
  UDISE+, AISHE, data.gov.in, PMGSY, MoRTH, Jal Jeevan Mission, MoSPI, Bhuvan, Sansad…)
- Government schemes directory with official programme portals and monitoring links
- Infrastructure resource directory linking to official roads, railways, education, health, water, power, GIS and cross-sector dashboards; each link describes its available geographic scope
- Public Directory links to the current Digital Sansad Lok Sabha members list (`https://sansad.in/ls/members`)
- Live district/state search suggestions with direct navigation to a selected district profile
- Reports (CSV download), About/Methodology, and a validated correction-request form persisted in SQLite
- **Flask REST API** + SQLite, seeded from CSVs; **pandas/scikit-learn** analysis scripts

## Tech stack

| Component | Technology |
| --- | --- |
| Frontend | React + Vite |
| 2D map | Leaflet (+ GeoJSON pins; boundaries later) |
| Backend | Python Flask (REST API) |
| Database | SQLite (prototype) → PostgreSQL/PostGIS later |
| Processing | Pandas + NumPy |
| ML | Scikit-learn (K-Means) |

## Project structure

```
bharat-district-development-observatory/
├── frontend/            React + Vite app (src/components, src/pages, src/services)
├── backend/             Flask API (app.py, database/, services/)
├── data/                raw / interim / processed CSVs, data dictionary
├── analysis/            data quality, statistics, correlation, K-Means scripts
├── tests/               API + data tests (pytest)
├── docs/                architecture, data dictionary, API reference
├── reports/             screenshots and progress reports
└── README.md
```

## How to run

Prerequisites: Python 3.10+, Node.js LTS + npm.

### 1. Backend (terminal 1)

```bash
cd backend
python -m venv .venv
# Windows PowerShell:  .venv\Scripts\Activate.ps1
# macOS/Linux:         source .venv/bin/activate
pip install -r requirements.txt
python app.py
# API at http://127.0.0.1:5000  — try http://127.0.0.1:5000/api/health
```

The SQLite database is created and seeded automatically from `data/processed/*.csv`
on first run. Delete `backend/database/bddo_dev.db` to re-seed after editing CSVs.

### 2. Frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
# App at http://localhost:5173  (Vite proxies /api to Flask on :5000)
```

If the backend is offline, the UI falls back to the bundled pilot dataset
(`frontend/src/data/pilotData.js`) so the demo still works; the correction form
and backend clustering metrics need Flask running.

### 3. Analysis scripts

```bash
cd analysis
python 01_data_quality.py
python 02_descriptive_analysis.py
python 03_correlation.py
python 04_kmeans_clustering.py   # writes data/processed/district_clusters.csv
```

### 4. Tests

```bash
pip install pytest
python -m pytest tests/ -q
```

## API

See [docs/api.md](docs/api.md). Main endpoints: `/api/health`, `/api/states`,
`/api/districts?search=`, `/api/districts/{id}`, `/indicators`, `/projects`,
`/facilities`, `/officials`, `/api/compare?district_ids=1,2`, `/api/sources/{id}`,
`/api/analytics/stats`, `/api/analytics/correlation`, `/api/analytics/clusters?k=3`,
`POST /api/corrections`.

## Data principles

- Evidence first: every fact/number traceable to an original publication
- Neutrality; time transparency (reference period + last-verified date)
- Comparability: never silently mix incompatible years, definitions or geographies
- Missing ≠ zero; state-level figures are never attributed to districts
- Sanctioned, released and spent amounts stay in separate fields
- Public directory: officially published office contacts only, never private details
- Progressive coverage: expand only as data is verified

## Screenshots

The project interface includes the home/map explorer, district directory, district comparison,
analytics and clustering, data catalogue, scheme and infrastructure resource directories,
public directory, and correction-request form. Screenshots are maintained separately from
source data so that the README does not imply that screenshots are live application data.

## Roadmap

1. **MVP (this repo):** map, pilot profiles, dataset, analytics, clustering
2. More districts and sectors under the same source/quality rules
3. Licensed boundary GeoJSON + advanced GIS (3D only after 2D works)
4. Verified district public directory, bilingual content, correction review workflow
5. National coverage with measured completeness and update ownership

## Licence

See [LICENSE](LICENSE) — choose a licence before publishing. Government datasets
and map tiles retain their own licences and attribution terms.

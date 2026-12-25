# Bharat District Development Observatory (BDDO)

**Bharat District Development Observatory** is an academic prototype for exploring district-level information through a searchable web interface, indicator comparison and introductory analytics.

The long-term vision is an India-wide observatory. The current repository is a **16-district pilot**, not a complete national dataset or a production government information system.

> **Important data notice:** The pilot contains 16 districts across 16 states/UTs, seven indicator definitions and 112 district-indicator rows. Two observations are unavailable. Numeric indicator values are explicitly labelled **prototype sample data**; they are not verified official statistics. The source register lists relevant government portals, but a portal-level link does not establish that a sample value was extracted from or verified against a specific official dataset. Do not cite pilot values as official district performance.

## Implemented features

- Overview page with district/state search, pilot counts and theme navigation.
- Leaflet map with pilot district-headquarters markers. These are points, not district boundary polygons.
- Searchable directory and profiles for 16 pilot districts.
- District comparison with side-by-side indicator table and visual comparison.
- Analytics: descriptive statistics, correlation API and K-Means clustering support. Clustering uses complete-case rows and reports exclusions.
- Data & Indices: seven-indicator catalogue and portal-level source register.
- Government schemes: directory of official programme portals; not live district-wise scheme tracking.
- Infrastructure: sector-wise official resource links; not a live infrastructure asset database.
- History & culture: category structure; district-level content still requires research and verification.
- Public directory: official Lok Sabha members link and category structure; not a complete district-office contact database.
- Reports: pilot indicator CSV export.
- About and correction form; submissions are stored in local SQLite for review.
- Flask REST API + SQLite; Pandas / NumPy / Scikit-learn analysis scripts; Pytest checks.

## Technology

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Map | Leaflet + OpenStreetMap tiles |
| Backend | Python + Flask REST API |
| Database | SQLite prototype |
| Processing | Pandas + NumPy |
| Machine learning | Scikit-learn (K-Means) |
| Tests | Pytest |

## Repository structure

```text
frontend/       React + Vite application
backend/        Flask API, database layer and analytics service
data/           district master, pilot indicators, source register and dictionary
analysis/       data quality, descriptive statistics, correlation and K-Means
scripts/        repeatable data validation utility
tests/          API and CSV data tests
docs/           architecture, API and methodology
reports/        academic report, analysis notes and screenshot evidence
```

## Run locally

Prerequisites: Python 3.10+, Node.js LTS with npm, and Git.

### Backend (terminal 1)

```bash
cd backend
python -m venv .venv
# Windows PowerShell:  .venv\\Scripts\\Activate.ps1
# macOS/Linux:         source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

API health check: `http://127.0.0.1:5000/api/health`.

### Frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to Flask on port 5000.

### Validate data and run analysis

Run from the repository root:

```bash
python scripts/validate_project_data.py
python analysis/01_data_quality.py
python analysis/02_descriptive_analysis.py
python analysis/03_correlation.py
python analysis/04_kmeans_clustering.py --clusters 3
```

The K-Means script uses complete-case rows, `random_state=42` and `n_init=10`; it reports exclusions and writes `data/processed/district_clusters.csv`. Missing values are not imputed or converted to zero.

### Run tests

```bash
pip install -r backend/requirements.txt
pip install pytest
python -m pytest tests/ -q
```

## Documentation and evidence

- [Academic project report](reports/BDDO_Academic_Project_Report.md)
- [Website screenshot gallery](reports/screenshots/README.md)
- [Data and analytics methodology](docs/methodology.md)
- [Architecture](docs/architecture.md)
- [API reference](docs/api.md)

## Data principles and limitations

- Missing is not zero; unavailable values remain null.
- Do not compare incompatible definitions, geographies or reference periods.
- Record exact source publication/dataset references, not only portal homepages.
- The source register is portal-level and needs dataset-level citations.
- Scheme and infrastructure pages are resource directories, not live tracking systems.
- The map shows headquarters pins, not district boundaries.
- History/culture and district office directory content is incomplete.
- SQLite is for local prototyping, not national multi-user deployment.
- Production deployment, full browser testing, security audit and accessibility audit are not claimed.

## Roadmap

1. Replace sample values with verified official datasets and exact metadata.
2. Expand district coverage using LGD identifiers and boundary-version crosswalks.
3. Add licensed district boundary polygons and map-based selection.
4. Populate district knowledge and public-directory records from verifiable sources.
5. Add review roles, bilingual content, accessibility and mobile testing.
6. Evaluate PostgreSQL/PostGIS and production deployment after data governance is established.

## Licence

See [LICENSE](LICENSE). A software licence has not yet been selected. Government datasets and map tiles retain their own licences and attribution requirements.

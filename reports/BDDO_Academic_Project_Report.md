# Bharat District Development Observatory (BDDO)
## Academic Project Report

**Programme:** BS Computer Science and Data Analytics  
**Academic year:** 2026–27  
**Student name:** [Enter name]  
**Roll number:** [Enter roll number]  
**Institution:** [Enter institution name]  
**Project guide:** [Enter guide name]  
**Submission date:** [Enter date]

## Abstract

District-level information in India is published across many departmental portals and reports, with different definitions, geographic units and reference periods. The Bharat District Development Observatory (BDDO) brings district discovery, indicator browsing, comparison, source discovery and basic analytics into one searchable web application. The prototype uses a React + Vite frontend, Leaflet map, Python Flask API, SQLite database, CSV data files, Pandas and Scikit-learn.

The current pilot demonstrates 16 districts across 16 states/UTs and seven indicator definitions, giving 112 district-indicator rows. Two observations are unavailable. All numeric indicator values are labelled prototype sample data and are not verified official statistics. The map uses district-headquarters markers rather than boundary polygons. This report documents the implemented modules, data-quality policy, analytics approach, setup, limitations and next steps for replacing sample values with verified official records.

## 1. Introduction

District-level information is spread across census publications, ministry dashboards, departmental portals and district administration websites. Users must search across these sources and determine whether definitions, geographies and reference periods are comparable. BDDO proposes a common district-oriented interface through which a user can discover a district, inspect available indicators, compare districts and explore patterns.

The project has two connected layers: a public information interface and a research/analytics layer. The long-term vision is an India-wide observatory; the present software is a limited academic pilot.

## 2. Objectives

- Build a searchable district directory and map-led discovery experience.
- Present district profiles and indicator values in a consistent structure.
- Identify source portals and distinguish unavailable values from zero.
- Enable side-by-side comparison of two districts.
- Provide descriptive statistics, correlation and reproducible K-Means clustering.
- Offer CSV export and a correction-request workflow.
- Document a path to verified national data coverage.

## 3. Scope and current implementation

| Module | Status |
|---|---|
| Overview and navigation | Implemented |
| India map | 2D Leaflet map with pilot headquarters markers; no district polygons |
| District directory | 16 pilot districts |
| District profiles | Pilot indicators and metadata |
| Comparison | Side-by-side table and bar visualisation |
| Analytics | Descriptive statistics, correlation endpoint and K-Means support |
| Data & Indices | Seven-indicator catalogue and portal-level source register |
| Government schemes | Official portal/resource directory, not live district tracking |
| Infrastructure | Sector-wise official resource links, not a live asset database |
| History & culture | Category structure; district content still to be researched |
| Public directory | Official Lok Sabha directory link and planned categories |
| Reports | CSV export |
| Correction form | Validated form with local SQLite persistence |

## 4. Technology stack and architecture

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Map | Leaflet + OpenStreetMap tiles |
| Backend | Python + Flask REST API |
| Database | SQLite prototype |
| Data processing | Pandas + NumPy |
| Machine learning | Scikit-learn |
| Tests | Pytest |

The frontend sends JSON requests to the Flask API. The backend seeds a local SQLite database from processed CSV files. Analysis scripts read the same CSV dataset so that data-quality checks and statistical analysis can be repeated independently of the browser interface.

## 5. Data inventory and quality policy

The pilot contains 16 district records across 16 states/UTs, seven indicator definitions and 112 district-indicator rows. Two observations are unavailable. The district master includes headquarters coordinates for map markers.

**The numeric indicator values are prototype sample values, not official statistics.** The source register lists relevant government publishers and portals; it does not prove that each sample value was extracted from a specific official publication. Before any value is published as official, it must be matched to an exact dataset or publication, definition, district geography, reference period, extraction date and licence.

Data rules:

- Unavailable observations remain null/unavailable; they are never silently converted to zero.
- Percentage indicators are checked against the 0–100 range.
- District identifiers and indicator codes are used to join records.
- Portal-level source links are starting points, not record-level citations.
- Headquarters markers are not district boundaries. Polygon selection requires an authoritative licensed boundary dataset and a district-code crosswalk.

## 6. Indicator catalogue

| Indicator | Theme | Unit |
|---|---|---|
| Women aged 6+ who ever attended school | Education | Percent |
| Women with 10+ years of schooling | Education | Percent |
| Mothers with at least 4 antenatal care visits | Health | Percent |
| Institutional births | Health | Percent |
| Births attended by skilled health personnel | Health | Percent |
| Population in households with electricity | Household amenities | Percent |
| Population using an improved drinking-water source | Household amenities | Percent |

## 7. Analytics methodology

Descriptive statistics summarise available observations for each indicator, including count, missing count, mean, median, minimum and maximum. Correlation is computed between numeric indicators and must be interpreted as association, not causation.

K-Means uses complete-case rows, StandardScaler, a fixed random seed (42) and n_init=10. Candidate cluster counts are assessed using inertia and silhouette score. Districts with incomplete indicator values are excluded and listed; no missing-value imputation or zero-fill is used. The current complete-case demonstration contains 14 districts. Cluster labels are analytical groupings, not development rankings or causal explanations.

## 8. Application modules

1. **Overview:** project introduction, search, pilot counts, map and theme navigation.
2. **Districts:** searchable directory of pilot districts.
3. **Compare:** side-by-side indicator table and visual comparison.
4. **Analytics:** descriptive statistics and K-Means output with exclusions.
5. **Data & Indices:** indicator catalogue and government source register.
6. **Government schemes:** links to official programme portals.
7. **Infrastructure:** links to official sectoral resources.
8. **History & culture:** categories for milestones, monuments, personalities, festivals, languages, local products and tourism.
9. **Public directory:** link to the official Lok Sabha members directory and planned administrative categories.
10. **Reports & research:** downloadable pilot indicator CSV.
11. **About:** methodology and correction-request form.

## 9. Backend API

The API reference is maintained in [docs/api.md](../docs/api.md). Main routes include:

- `GET /api/health`
- `GET /api/states`
- `GET /api/districts?search=`
- `GET /api/districts/{id}`
- `GET /api/districts/{id}/indicators`
- `GET /api/compare?district_ids=1,2`
- `GET /api/sources` and `GET /api/sources/{id}`
- `GET /api/analytics/stats`
- `GET /api/analytics/correlation`
- `GET /api/analytics/clusters?k=3`
- `POST /api/corrections`

Some resource-directory pages link to external official portals; they are not live data feeds served by the API.

## 10. Repository structure and reproducibility

- `frontend/`: React + Vite application.
- `backend/`: Flask application, database layer and analytics service.
- `data/`: district master, indicators, source register and data dictionary.
- `analysis/`: data-quality, descriptive-statistics, correlation and K-Means scripts.
- `scripts/`: repeatable data validation utility.
- `tests/`: API and CSV data tests.
- `docs/`: architecture, API and methodology.
- `reports/`: project report and screenshot evidence.

## 11. Setup

Prerequisites: Python 3.10+, Node.js LTS with npm and Git.

**Backend (terminal 1):**

```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

**Frontend (terminal 2):**

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`; API health is available at `http://127.0.0.1:5000/api/health`.

From the repository root, validate the data and run analysis:

```bash
python scripts/validate_project_data.py
python analysis/01_data_quality.py
python analysis/02_descriptive_analysis.py
python analysis/03_correlation.py
python analysis/04_kmeans_clustering.py --clusters 3
python -m pytest tests/ -q
```

## 12. Testing and verification

The repository includes pytest checks for API behaviour and pilot CSV integrity. Structural data validation passed for 16 districts, 112 indicator rows, two unavailable observations and 16 source-register entries. The K-Means script completed with 14 complete-case districts and excluded two incomplete cases. Two CSV data tests passed in the available validation environment.

The full API test suite was not collected in that environment because Flask was not installed there. A fresh frontend install/build and full browser end-to-end test remain to be run on the target development machine. See [test execution note](BDDO_Test_Execution_Note.txt).

## 13. Limitations

- Only 16 pilot districts are included; national coverage is not claimed.
- Indicator values are sample data and not official statistics.
- The source register is portal-level, not a complete record-level citation catalogue.
- The map shows headquarters pins rather than district boundary polygons.
- Schemes and infrastructure sections are resource directories, not live project-monitoring systems.
- History/culture and district office directory content remains incomplete.
- SQLite is suitable for a local prototype, not a national multi-user deployment.
- Production deployment, security audit and accessibility audit are not claimed.

## 14. Future development

1. Replace sample values with verified official datasets and exact metadata.
2. Expand the district master using LGD codes and boundary-version crosswalks.
3. Add licensed district boundary polygons and state/district map selection.
4. Populate district profiles, schemes and infrastructure records with sourced data.
5. Complete public office directories using official public records and verification dates.
6. Add bilingual content, accessible map alternatives and mobile testing.
7. Evaluate PostgreSQL/PostGIS and establish data-review and update ownership.

## 15. Conclusion

BDDO establishes a working technical foundation for a district-centred information observatory. The prototype demonstrates navigation, map-led discovery, pilot district browsing, indicator comparison, analytics, source discovery and CSV export. Its next major step is replacing sample values with carefully verified, comparable and properly attributed official data. The platform should expand only as fast as its evidence and governance process allow.

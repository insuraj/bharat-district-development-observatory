# BDDO architecture

```text
Browser
  React + Vite
  ├── Overview / map explorer
  ├── District directory and profiles
  ├── Comparison and analytics
  ├── Data & Indices
  ├── Schemes / Infrastructure / History & Culture / Public Directory
  └── Reports / About / correction form
          │ JSON over HTTP (/api)
          ▼
Python Flask REST API
  ├── district and indicator endpoints
  ├── comparison and source endpoints
  ├── analytics endpoints
  └── correction-request validation
          │
          ▼
SQLite prototype database
  ▲
  │ seeded from CSV files in data/processed/
  ▼
District master, indicator observations, source register,
projects, facilities, public directory and cluster output

Analysis: Pandas + NumPy + Scikit-learn scripts in analysis/
Tests: pytest checks in tests/
```

## Frontend

React components and page modules render the user interface. Vite provides the development server and proxies API requests to Flask. Leaflet displays the India overview map with pilot district-headquarters points.

## Backend and storage

Flask exposes JSON endpoints. The SQLite database is a local prototype store populated from the processed CSV files. Correction requests are validated and stored with a pending-review status. PostgreSQL/PostGIS is a future option for multi-user operation and spatial queries.

## Geographic scope

The current map uses headquarters coordinates as point markers. These are not district boundary polygons and do not support a claim of complete district-level GIS coverage. Polygon selection requires a licensed authoritative boundary dataset, stable district codes and a documented boundary-version crosswalk.

## Data flow

Official source files should be preserved unchanged in `data/raw/`, processed through documented scripts, validated, then published in `data/processed/`. Every released value should carry a source, definition, geography, reference period, extraction date and status.

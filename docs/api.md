# API endpoints

| Endpoint | Purpose |
| --- | --- |
| GET /api/health | API status |
| GET /api/states | States/UTs in pilot set |
| GET /api/districts?search= | Search/list districts |
| GET /api/districts/{id} | District overview |
| GET /api/districts/{id}/indicators | Indicators with unit, period, source, status |
| GET /api/districts/{id}/projects | Projects (sanctioned/released/spent separate) |
| GET /api/districts/{id}/facilities | Public facilities |
| GET /api/districts/{id}/officials | Public directory records |
| GET /api/compare?district_ids=1,2 | Compare districts |
| GET /api/sources, /api/sources/{id} | Source register |
| GET /api/indicators | Indicator catalogue |
| GET /api/analytics/stats | Descriptive statistics |
| GET /api/analytics/correlation | Correlation matrix |
| GET /api/analytics/clusters?k=3 | K-Means assignments, profiles, exclusions |
| POST /api/corrections | Submit a correction request; stored in SQLite with pending-review status and input validation |

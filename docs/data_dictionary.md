# Data dictionary & deliverables

Every observation carries: district, indicator, value, unit, reference
period, source, geographical level, boundary version, data status
current / historical / estimated / unavailable / under verification) and
last-verified date. Missing, suppressed and not-applicable stay distinct
from zero. Never label Census 2011 (or any older release) as a current
count, and never attribute state-level figures to districts.

Indicator definitions: `data/data_dictionary/indicator_dictionary.csv`.
Source register: `data/processed/data_source_register.csv`.

Planned final deliverables (build source-by-source): india_district_master.csv,
district_geography.geojson, district_demographics.csv, district_education.csv,
district_health.csv, district_water_sanitation.csv, district_infrastructure.csv,
district_economy.csv, district_agriculture.csv, district_environment.csv,
district_schemes.csv, district_projects.csv, district_public_directory.csv,
district_tourism_heritage.csv, district_indicators.csv, district_clusters.csv,
data_source_register.csv, data_quality_report.csv.

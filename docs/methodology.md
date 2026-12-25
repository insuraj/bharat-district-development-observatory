# BDDO data and analytics methodology

## Pilot data inventory

- 16 pilot districts across 16 states/UTs.
- 7 indicator definitions.
- 112 district-indicator rows.
- 2 unavailable observations.
- Indicator values are prototype sample data, not verified official statistics.

## Data quality rules

1. Keep the district master and indicator observations in separate tables/files.
2. Join using stable district identifiers and indicator codes, not display names alone.
3. Preserve the source's geographic level and reference period.
4. Show unavailable observations as null/unavailable, never as zero.
5. Validate percentage values within 0–100.
6. Distinguish sample values from verified official observations.
7. Record exact publication/dataset references before any figure is described as official.

## Descriptive statistics

The analysis summarises non-missing observations by indicator using count, mean, standard deviation, minimum, quartiles and maximum. Missing counts should always be shown alongside available counts.

## Correlation

Pearson correlation is computed across numeric indicator columns using pairwise available observations. Correlation is an association measure; it does not establish causation. Results based on sample values are demonstration outputs only.

## K-Means clustering

The clustering workflow uses complete-case rows, standardises indicators with `StandardScaler`, evaluates candidate k values using inertia and silhouette score, and uses a fixed random seed (`42`) and `n_init=10` for reproducibility. Districts with any missing indicator are excluded and listed. The pilot's current complete-case set contains 14 districts. Cluster labels are not development rankings.

## Source verification requirements

For each indicator observation, record: source publisher, exact dataset/publication title, direct URL or table reference, indicator definition, numerator/denominator where relevant, geographic unit, district code, reference period, publication date, extraction date, licence/reuse terms and verification status. A general portal link is not a substitute for a record-level citation.

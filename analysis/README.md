# Analysis scripts

Run from the repository root after installing `backend/requirements.txt`:

```bash
python analysis/01_data_quality.py
python analysis/02_descriptive_analysis.py
python analysis/03_correlation.py
python analysis/04_kmeans_clustering.py --clusters 3
```

The scripts read `data/processed/`. The 16-district pilot contains seven indicators (112 rows) and two unavailable observations. Indicator values are prototype sample data, not official statistics.

The K-Means script standardises complete-case rows, fixes `random_state=42`, uses `n_init=10`, reports excluded districts and writes assignments to `data/processed/district_clusters.csv`.

Correlation indicates association, not causation. Cluster labels are analytical groupings, not rankings. Missing values are not filled with zero.

# Data and maintenance scripts

Scripts in this folder perform repeatable validation or preparation tasks. They must not silently rewrite source files.

## Validate the pilot dataset

Run from the repository root:

```bash
python scripts/validate_project_data.py
```

The validator checks district references, duplicate district/indicator keys, missing-value status, percentage bounds, sample-data warning labels, source IDs and HTTPS source URLs. It does **not** prove that sample values are official or factually correct.

## Analysis scripts

Exploratory and statistical scripts live in `analysis/`. See [analysis/README.md](../analysis/README.md). The K-Means script uses complete-case districts and reports exclusions; it does not impute missing values.

## Data change policy

- Preserve downloaded source files in `data/raw/` unchanged.
- Record publisher, exact dataset/publication, URL, reference period, extraction date, geography and licence before adding official values.
- Keep cleaning steps reproducible and document each transformation.
- Never replace missing values with zero unless the source explicitly reports zero.

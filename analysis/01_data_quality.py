"""Data-quality report: coverage, missingness, range checks.
Prototype sample data — validates the pipeline, not official statistics."""
from common import load
master, values, wide = load()
print("Districts:", len(master), "| indicator rows:", len(values))
print("\nMissing values per indicator (missing is NOT zero):")
print(wide.isna().sum())
print("\nDuplicates:", int(values.duplicated(subset=["district_id", "indicator_code"]).sum()))
pct = values[values["unit"] == "percent"]
invalid = pct[pct["value"].notna() & ~pct["value"].between(0, 100)]
print("Percentage values outside 0-100:", len(invalid))
print("\nStatus counts:"); print(values["data_status"].value_counts())

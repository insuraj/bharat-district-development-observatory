"""Validate the BDDO pilot CSV files without changing the source data.

Run from the repository root: python scripts/validate_project_data.py
Exit status is non-zero when a blocking data-integrity check fails.
"""
from __future__ import annotations

import csv
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "processed"


def read_csv(name: str) -> list[dict[str, str]]:
    path = DATA / name
    with path.open("r", newline="", encoding="utf-8-sig") as handle:
        return list(csv.DictReader(handle))


def main() -> int:
    errors: list[str] = []
    districts = read_csv("india_district_master.csv")
    indicators = read_csv("district_indicators.csv")
    sources = read_csv("data_source_register.csv")

    district_ids = {row["district_id"] for row in districts}
    indicator_keys: set[tuple[str, str]] = set()
    missing = 0
    for row in indicators:
        key = (row["district_id"], row["indicator_code"])
        if key in indicator_keys:
            errors.append(f"Duplicate district/indicator key: {key}")
        indicator_keys.add(key)
        if row["district_id"] not in district_ids:
            errors.append(f"Indicator references unknown district_id: {row['district_id']}")
        if row["data_status"] not in {"sample", "unavailable"}:
            errors.append(f"Unexpected data_status for {key}: {row['data_status']}")
        if not row["value"].strip():
            missing += 1
            if row["data_status"] != "unavailable":
                errors.append(f"Blank value must be marked unavailable: {key}")
        else:
            try:
                value = float(row["value"])
            except ValueError:
                errors.append(f"Non-numeric value for {key}: {row['value']}")
                continue
            if row["unit"] == "percent" and not 0 <= value <= 100:
                errors.append(f"Percentage outside 0–100 for {key}: {value}")
            if row["data_status"] == "sample" and "sample" not in row["quality_note"].lower():
                errors.append(f"Sample row lacks a sample-data warning: {key}")

    source_ids = {row["source_id"] for row in sources}
    for row in indicators:
        if row["source_id"] not in source_ids:
            errors.append(f"Unknown source_id {row['source_id']} for district/indicator row")
    for source in sources:
        if not source["url"].startswith("https://"):
            errors.append(f"Source URL must use HTTPS: {source['source_id']}")

    print(f"Districts: {len(districts)}")
    print(f"Indicator rows: {len(indicators)}")
    print(f"Distinct district/indicator keys: {len(indicator_keys)}")
    print(f"Unavailable observations: {missing}")
    print(f"Source register entries: {len(sources)}")
    if errors:
        print("\nVALIDATION FAILED:")
        for error in errors:
            print(f"- {error}")
        return 1
    print("\nValidation passed. Note: structural validation does not verify the truth of sample values.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

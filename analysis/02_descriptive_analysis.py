"""Descriptive statistics per indicator, with missingness reported."""
from common import load
_, _, wide = load()
summary = wide.describe().T
summary["missing_count"] = wide.isna().sum()
summary["available_count"] = wide.count()
print(summary.round(2).to_string())

"""Pearson correlation between indicators. Association, not causation."""
from common import load
_, _, wide = load()
print(wide.corr(numeric_only=True).round(3).to_string())

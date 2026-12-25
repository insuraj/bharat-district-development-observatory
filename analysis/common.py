import os
import pandas as pd
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load():
    master = pd.read_csv(os.path.join(ROOT, "data/processed/india_district_master.csv"))
    values = pd.read_csv(os.path.join(ROOT, "data/processed/district_indicators.csv"))
    wide = values.pivot(index="district_id", columns="indicator_code", values="value")
    return master, values, wide

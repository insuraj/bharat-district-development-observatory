import csv, os
ROOT = os.path.join(os.path.dirname(__file__), "..")
def rows(p):
    with open(os.path.join(ROOT, p), newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))

def test_master_and_indicators():
    assert len(rows("data/processed/india_district_master.csv")) == 16
    vals = rows("data/processed/district_indicators.csv")
    assert len(vals) == 16 * 7
    for v in vals:
        if v["value"]:
            assert 0 <= float(v["value"]) <= 100
        assert v["data_status"] in ("sample", "unavailable")

def test_source_register_urls():
    for s in rows("data/processed/data_source_register.csv"):
        assert s["url"].startswith("https://")

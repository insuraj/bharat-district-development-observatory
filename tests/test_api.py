import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "backend"))
import app as bddo

client = bddo.app.test_client()

def test_health():
    r = client.get("/api/health"); assert r.status_code == 200
    assert r.get_json()["status"] == "ok"

def test_districts_and_search():
    assert len(client.get("/api/districts").get_json()) == 16
    hits = client.get("/api/districts?search=Jaipur").get_json()
    assert hits and hits[0]["name"] == "Jaipur"

def test_district_profile_and_404():
    assert client.get("/api/districts/1").status_code == 200
    assert client.get("/api/districts/9999").status_code == 404

def test_indicators_labelled_sample_and_missing_not_zero():
    rows = client.get("/api/districts/12/indicators").get_json()
    assert all(r["data_status"] in ("sample", "unavailable") for r in rows)
    assert any(r["value"] is None for r in rows)  # unavailable stays null, never 0

def test_compare_and_sources():
    assert len(client.get("/api/compare?district_ids=1,2").get_json()) == 2
    assert client.get("/api/sources/SRC-001").get_json()["url"].startswith("https://")
    assert client.get("/api/compare").status_code == 400

def test_clusters():
    data = client.get("/api/analytics/clusters?k=3").get_json()
    assert data["k"] == 3 and len(data["assignments"]) == 14
    assert len(data["excluded"]) == 2
    assert client.get("/api/analytics/clusters?k=9").status_code == 400

def test_correction_request():
    r = client.post("/api/corrections", json={"name": "Test User", "email": "test@example.org",
        "district": "Jaipur", "field": "Water", "message": "Please verify."})
    assert r.status_code == 201 and r.get_json()["status"] == "pending review"
    assert client.post("/api/corrections", json={}).status_code == 400
    assert client.post("/api/corrections", json={"message": "   "}).status_code == 400
    assert client.post("/api/corrections", json={"email": "not-an-email", "message": "Please verify."}).status_code == 400

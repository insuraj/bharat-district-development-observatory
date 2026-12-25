"""Bharat District Development Observatory — Flask REST API.

Run:  python app.py   (http://127.0.0.1:5000)
Prototype pilot dataset: indicator values are clearly labelled sample data.
"""
from flask import Flask, jsonify, request, abort
from flask_cors import CORS
from database.db import connect, init_db
from services import analytics

app = Flask(__name__)
CORS(app)  # restrict origins in production
init_db()

def rows(sql, args=()):
    conn = connect(); out = [dict(r) for r in conn.execute(sql, args)]; conn.close(); return out

def one(sql, args=()):
    r = rows(sql, args); return r[0] if r else None

DISTRICT_SQL = ("SELECT d.district_id, d.name, d.lgd_code, d.headquarters, d.latitude, d.longitude,"
                " d.region, d.data_status, s.name AS state_name FROM districts d"
                " JOIN states s ON s.state_id = d.state_id")

@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "BDDO API",
                    "data_notice": "Prototype pilot dataset; indicator values are labelled sample data."})

@app.get("/api/states")
def states():
    return jsonify(rows("SELECT * FROM states ORDER BY name"))

@app.get("/api/districts")
def districts():
    q = (request.args.get("search") or "").strip()
    if q:
        return jsonify(rows(DISTRICT_SQL + " WHERE d.name LIKE ? OR s.name LIKE ? ORDER BY d.name",
                            (f"%{q}%", f"%{q}%")))
    return jsonify(rows(DISTRICT_SQL + " ORDER BY d.name"))

@app.get("/api/districts/<int:district_id>")
def district(district_id):
    d = one(DISTRICT_SQL + " WHERE d.district_id = ?", (district_id,))
    if not d: abort(404, description="District not found")
    return jsonify(d)

@app.get("/api/districts/<int:district_id>/indicators")
def district_indicators(district_id):
    if not one("SELECT 1 FROM districts WHERE district_id=?", (district_id,)):
        abort(404, description="District not found")
    return jsonify(rows(
        "SELECT v.indicator_code, i.display_label, i.category, v.value, v.unit,"
        " v.reference_period, v.source_id, v.data_status, v.quality_note"
        " FROM indicator_values v JOIN indicators i ON i.indicator_code = v.indicator_code"
        " WHERE v.district_id = ? ORDER BY i.category, i.display_label", (district_id,)))

@app.get("/api/districts/<int:district_id>/projects")
def district_projects(district_id):
    return jsonify(rows("SELECT * FROM projects WHERE district_id = ?", (district_id,)))

@app.get("/api/districts/<int:district_id>/facilities")
def district_facilities(district_id):
    return jsonify(rows("SELECT * FROM facilities WHERE district_id = ?", (district_id,)))

@app.get("/api/districts/<int:district_id>/officials")
def district_officials(district_id):
    return jsonify(rows("SELECT * FROM officials WHERE district_id = ?", (district_id,)))

@app.get("/api/compare")
def compare():
    raw = request.args.get("district_ids", "")
    try:
        ids = [int(x) for x in raw.split(",") if x.strip()]
    except ValueError:
        abort(400, description="district_ids must be comma-separated integers")
    if not ids: abort(400, description="Provide district_ids, e.g. ?district_ids=1,2")
    result = []
    for i in ids:
        d = one(DISTRICT_SQL + " WHERE d.district_id = ?", (i,))
        if d:
            d["indicators"] = rows(
                "SELECT v.indicator_code, i.display_label, v.value, v.unit, v.data_status"
                " FROM indicator_values v JOIN indicators i ON i.indicator_code=v.indicator_code"
                " WHERE v.district_id=?", (i,))
            result.append(d)
    return jsonify(result)

@app.get("/api/sources")
def sources():
    return jsonify(rows("SELECT * FROM sources ORDER BY source_id"))

@app.get("/api/sources/<source_id>")
def source(source_id):
    s = one("SELECT * FROM sources WHERE source_id = ?", (source_id,))
    if not s: abort(404, description="Source not found")
    return jsonify(s)

@app.get("/api/indicators")
def indicators():
    return jsonify(rows("SELECT * FROM indicators ORDER BY category, display_label"))

@app.get("/api/analytics/stats")
def stats():
    return jsonify(analytics.descriptive_stats())

@app.get("/api/analytics/correlation")
def corr():
    return jsonify(analytics.correlation())

@app.get("/api/analytics/clusters")
def clusters():
    try:
        k = int(request.args.get("k", 3))
    except ValueError:
        abort(400, description="k must be an integer")
    if k < 2 or k > 5: abort(400, description="k must be between 2 and 5")
    return jsonify(analytics.clusters(k))

@app.post("/api/corrections")
def corrections():
    data = request.get_json(silent=True) or {}
    if not data.get("message"):
        abort(400, description="message is required")
    conn = connect()
    cur = conn.execute(
        "INSERT INTO correction_requests(name,email,district,field,message) VALUES (?,?,?,?,?)",
        (data.get("name"), data.get("email"), data.get("district"), data.get("field"), data["message"]))
    conn.commit(); rid = cur.lastrowid; conn.close()
    return jsonify({"id": rid, "status": "pending review"}), 201

@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": str(e.description)}), 404

@app.errorhandler(400)
def bad_request(e):
    return jsonify({"error": str(e.description)}), 400

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)

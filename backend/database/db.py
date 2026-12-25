"""SQLite storage layer (stdlib sqlite3). Seeds from the pilot CSVs in /data."""
import csv, os, sqlite3
from config import DATABASE_PATH, DATA_DIR, DICTIONARY_DIR

SCHEMA = """
CREATE TABLE IF NOT EXISTS states (state_id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL);
CREATE TABLE IF NOT EXISTS districts (
  district_id INTEGER PRIMARY KEY, state_id INTEGER REFERENCES states(state_id),
  lgd_code TEXT, name TEXT NOT NULL, headquarters TEXT, latitude REAL, longitude REAL,
  region TEXT, boundary_version TEXT, data_status TEXT);
CREATE TABLE IF NOT EXISTS sources (
  source_id TEXT PRIMARY KEY, publisher TEXT, title TEXT, url TEXT, use_and_caution TEXT);
CREATE TABLE IF NOT EXISTS indicators (
  indicator_code TEXT PRIMARY KEY, display_label TEXT, category TEXT, unit TEXT, intended_source TEXT);
CREATE TABLE IF NOT EXISTS indicator_values (
  value_id INTEGER PRIMARY KEY AUTOINCREMENT, district_id INTEGER, indicator_code TEXT,
  value REAL, unit TEXT, reference_period TEXT, source_id TEXT, data_status TEXT, quality_note TEXT);
CREATE TABLE IF NOT EXISTS projects (
  project_id INTEGER PRIMARY KEY, district_id INTEGER, name TEXT, sector TEXT, agency TEXT,
  status TEXT, sanctioned_amount REAL, released_amount REAL, expenditure REAL, source_id TEXT, data_status TEXT);
CREATE TABLE IF NOT EXISTS facilities (
  facility_id INTEGER PRIMARY KEY, district_id INTEGER, name TEXT, type TEXT, address TEXT,
  latitude REAL, longitude REAL, source_id TEXT, data_status TEXT);
CREATE TABLE IF NOT EXISTS officials (
  record_id INTEGER PRIMARY KEY, district_id INTEGER, office TEXT, designation TEXT, name TEXT,
  official_contact TEXT, source_id TEXT, last_verified TEXT, data_status TEXT);
CREATE TABLE IF NOT EXISTS correction_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, district TEXT,
  field TEXT, message TEXT, status TEXT DEFAULT 'pending review',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP);
"""

def connect():
    os.makedirs(os.path.dirname(DATABASE_PATH), exist_ok=True)
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def _rows(path):
    with open(path, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))

def _num(v):
    return None if v in ("", None) else float(v)

def init_db(force=False):
    if force and os.path.exists(DATABASE_PATH):
        os.remove(DATABASE_PATH)
    conn = connect()
    conn.executescript(SCHEMA)
    if conn.execute("SELECT COUNT(*) FROM districts").fetchone()[0] == 0:
        districts = _rows(os.path.join(DATA_DIR, "india_district_master.csv"))
        states = {}
        for d in districts:
            if d["state_name"] not in states:
                cur = conn.execute("INSERT INTO states(name) VALUES (?)", (d["state_name"],))
                states[d["state_name"]] = cur.lastrowid
            conn.execute(
                "INSERT INTO districts VALUES (?,?,?,?,?,?,?,?,?,?)",
                (int(d["district_id"]), states[d["state_name"]], d["lgd_code"] or None,
                 d["district_name"], d["headquarters"], _num(d["latitude"]), _num(d["longitude"]),
                 d["region"], None, d["data_status"]))
        for s in _rows(os.path.join(DATA_DIR, "data_source_register.csv")):
            conn.execute("INSERT OR IGNORE INTO sources VALUES (?,?,?,?,?)",
                         (s["source_id"], s["publisher"], s["title"], s["url"], s["use_and_caution"]))
        for i in _rows(os.path.join(DICTIONARY_DIR, "indicator_dictionary.csv")):
            conn.execute("INSERT OR IGNORE INTO indicators VALUES (?,?,?,?,?)",
                         (i["indicator_code"], i["display_label"], i["category"], i["unit"], i["intended_source"]))
        for v in _rows(os.path.join(DATA_DIR, "district_indicators.csv")):
            conn.execute(
                "INSERT INTO indicator_values(district_id,indicator_code,value,unit,reference_period,source_id,data_status,quality_note)"
                " VALUES (?,?,?,?,?,?,?,?)",
                (int(v["district_id"]), v["indicator_code"], _num(v["value"]), v["unit"],
                 v["reference_period"], v["source_id"], v["data_status"], v["quality_note"]))
        for p in _rows(os.path.join(DATA_DIR, "district_projects.csv")):
            conn.execute("INSERT OR IGNORE INTO projects VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                         (int(p["project_id"]), int(p["district_id"]), p["name"], p["sector"], p["agency"],
                          p["status"], _num(p["sanctioned_amount"]), _num(p["released_amount"]),
                          _num(p["expenditure"]), p["source_id"], p["data_status"]))
        for f in _rows(os.path.join(DATA_DIR, "district_facilities.csv")):
            conn.execute("INSERT OR IGNORE INTO facilities VALUES (?,?,?,?,?,?,?,?,?)",
                         (int(f["facility_id"]), int(f["district_id"]), f["name"], f["type"], f["address"],
                          _num(f["latitude"]), _num(f["longitude"]), f["source_id"], f["data_status"]))
        for o in _rows(os.path.join(DATA_DIR, "district_public_directory.csv")):
            conn.execute("INSERT OR IGNORE INTO officials VALUES (?,?,?,?,?,?,?,?,?)",
                         (int(o["record_id"]), int(o["district_id"]), o["office"], o["designation"], o["name"],
                          o["official_contact"], o["source_id"], o["last_verified"], o["data_status"]))
    conn.commit(); conn.close()

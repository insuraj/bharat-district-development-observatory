"""Descriptive statistics, correlation and K-Means over the pilot indicator table.

Prototype sample data only — results demonstrate the method, they are not
official development rankings. Districts with unavailable values are excluded
from clustering (complete-case) and reported, never imputed as zero.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from database.db import connect

def _matrix():
    conn = connect()
    codes = [r[0] for r in conn.execute("SELECT indicator_code FROM indicators ORDER BY indicator_code")]
    districts = [dict(r) for r in conn.execute(
        "SELECT d.district_id, d.name, s.name AS state FROM districts d JOIN states s ON s.state_id=d.state_id ORDER BY d.district_id")]
    vals = {}
    for r in conn.execute("SELECT district_id, indicator_code, value FROM indicator_values"):
        vals[(r[0], r[1])] = r[2]
    conn.close()
    return codes, districts, vals

def descriptive_stats():
    codes, districts, vals = _matrix()
    out = []
    for c in codes:
        xs = [vals[(d["district_id"], c)] for d in districts if vals.get((d["district_id"], c)) is not None]
        xs_sorted = sorted(xs)
        n = len(xs)
        mean = sum(xs) / n if n else None
        median = xs_sorted[n // 2] if n % 2 else (xs_sorted[n//2-1] + xs_sorted[n//2]) / 2 if n else None
        var = sum((x - mean) ** 2 for x in xs) / (n - 1) if n > 1 else 0
        out.append({"indicator_code": c, "count": n, "missing": len(districts) - n,
                    "mean": round(mean, 2) if mean is not None else None,
                    "median": round(median, 2) if median is not None else None,
                    "std": round(var ** 0.5, 2), "min": min(xs) if xs else None,
                    "max": max(xs) if xs else None})
    return out

def correlation():
    codes, districts, vals = _matrix()
    def pearson(a, b):
        pairs = [(vals[(d["district_id"], a)], vals[(d["district_id"], b)]) for d in districts
                 if vals.get((d["district_id"], a)) is not None and vals.get((d["district_id"], b)) is not None]
        if len(pairs) < 3: return None
        ma = sum(p[0] for p in pairs) / len(pairs); mb = sum(p[1] for p in pairs) / len(pairs)
        num = sum((x-ma)*(y-mb) for x, y in pairs)
        den = (sum((x-ma)**2 for x, _ in pairs) * sum((y-mb)**2 for _, y in pairs)) ** 0.5
        return round(num/den, 3) if den else None
    return {"indicators": codes,
            "matrix": [[pearson(a, b) for b in codes] for a in codes],
            "note": "Correlation measures association, not causation."}

def clusters(k=3):
    from sklearn.cluster import KMeans
    from sklearn.preprocessing import StandardScaler
    from sklearn.metrics import silhouette_score
    codes, districts, vals = _matrix()
    complete, excluded = [], []
    for d in districts:
        row = [vals.get((d["district_id"], c)) for c in codes]
        (complete if all(v is not None for v in row) else excluded).append((d, row))
    X = StandardScaler().fit_transform([r for _, r in complete])
    model = KMeans(n_clusters=k, random_state=42, n_init=10).fit(X)
    labels = model.labels_.tolist()
    profiles = []
    for label in range(k):
        members = [complete[i] for i in range(len(complete)) if labels[i] == label]
        profiles.append({"cluster": label, "size": len(members),
            "districts": [m[0]["name"] for m in members],
            "mean_profile": {codes[j]: round(sum(m[1][j] for m in members)/len(members), 1)
                             for j in range(len(codes))} if members else {}})
    return {"k": k, "features": codes, "inertia": round(float(model.inertia_), 2),
            "silhouette": round(float(silhouette_score(X, labels)), 3) if 1 < k < len(complete) else None,
            "assignments": [{"district_id": complete[i][0]["district_id"],
                             "district": complete[i][0]["name"], "state": complete[i][0]["state"],
                             "cluster": int(labels[i])} for i in range(len(complete))],
            "excluded": [{"district": d["name"], "reason": "unavailable indicator value(s)"} for d, _ in excluded],
            "profiles": profiles,
            "limitations": "Clusters are analytical groupings from prototype sample data, not official rankings."}

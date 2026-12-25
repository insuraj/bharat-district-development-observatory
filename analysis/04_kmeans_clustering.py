"""Reproducible K-Means over complete-case pilot districts.

StandardScaler + KMeans(random_state=42). Compares k by inertia (elbow) and
silhouette score, writes assignments to data/processed/district_clusters.csv.
Districts with unavailable values are excluded and reported, never zero-filled.
Clusters are analytical groupings from sample data, not official rankings.
"""
import os
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler
from common import ROOT, load

master, _, wide = load()
complete = wide.dropna()
excluded = wide[wide.isna().any(axis=1)]
print(f"Complete-case districts: {len(complete)} | excluded: {list(excluded.index)}")
X = StandardScaler().fit_transform(complete)
for k in range(2, 6):
    m = KMeans(n_clusters=k, random_state=42, n_init=10).fit(X)
    print(f"k={k}  inertia={m.inertia_:.2f}  silhouette={silhouette_score(X, m.labels_):.3f}")
best = KMeans(n_clusters=3, random_state=42, n_inits=10).fit(X)
out = master.set_index("district_id").loc[wide.dropna(how="all").index, ["district_name", "state_name"]].copy()
out["cluster"] = best.labels_
print("\nCluster profiles (original units, means):")
print(complete.assign(cluster=best.labels_).groupby("cluster").mean().round(1).to_string())
path = os.path.join(ROOT, "data/processed/district_clusters.csv")
out.reset_index().to_csv(path, index=False)
print("\nWrote", path)

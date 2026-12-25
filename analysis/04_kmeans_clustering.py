"""Reproducible K-Means clustering for the BDDO pilot dataset.

Uses complete-case districts only. Missing values are never replaced with zero.
The pilot values are synthetic/sample demonstration values, not official statistics.
"""
from __future__ import annotations

import argparse
from pathlib import Path

from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

from common import ROOT, load


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--clusters", type=int, default=3, help="Number of final clusters (default: 3)")
    args = parser.parse_args()

    master, _, wide = load()
    complete = wide.dropna(axis=0, how="any")
    excluded_ids = wide.index.difference(complete.index)
    excluded_names = master.set_index("district_id").reindex(excluded_ids)["district_name"].dropna().tolist()

    if len(complete) < 3:
        raise SystemExit("At least three complete-case districts are required for clustering.")
    if not 2 <= args.clusters < len(complete):
        raise SystemExit(f"--clusters must be between 2 and {len(complete) - 1} for this dataset.")

    X = StandardScaler().fit_transform(complete)
    print(f"Complete-case districts: {len(complete)}")
    print(f"Excluded for incomplete indicator values ({len(excluded_ids)}): {', '.join(excluded_names) or 'None'}")
    print("\nCandidate cluster diagnostics:")
    for k in range(2, min(5, len(complete) - 1) + 1):
        model = KMeans(n_clusters=k, random_state=42, n_init=10)
        labels = model.fit_predict(X)
        score = silhouette_score(X, labels)
        print(f"k={k} | inertia={model.inertia_:.3f} | silhouette={score:.3f}")

    final_model = KMeans(n_clusters=args.clusters, random_state=42, n_init=10)
    labels = final_model.fit_predict(X)
    assignments = master.set_index("district_id").loc[complete.index, ["district_name", "state_name"]].copy()
    assignments["cluster"] = labels + 1
    output = Path(ROOT) / "data" / "processed" / "district_clusters.csv"
    assignments.reset_index().to_csv(output, index=False)

    print("\nCluster profiles (mean values in original indicator units):")
    profile = complete.assign(cluster=labels + 1).groupby("cluster").mean(numeric_only=True)
    print(profile.round(1).to_string())
    print(f"\nWrote {output.relative_to(ROOT)}")
    print("Interpretation: clusters are analytical groupings, not rankings or causal findings.")


if __name__ == "__main__":
    main()

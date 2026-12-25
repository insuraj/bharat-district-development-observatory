import { useEffect, useMemo, useState } from 'react';
import { fetchClusters, pilotData } from '../services/api.js';

// Local fallback K-Means (seeded, standardised) used when the Flask API is offline.
// The authoritative implementation is backend/services/analytics.py + analysis/04_kmeans_clustering.py.
function localKMeans(k) {
  const codes = pilotData.indicators.map((i) => i.code);
  const rows = pilotData.districts.map((d) => ({
    d, x: codes.map((c) => pilotData.values.find((v) => v.districtId === d.id && v.code === c)?.value ?? null),
  }));
  const complete = rows.filter((r) => r.x.every((v) => v !== null));
  const excluded = rows.filter((r) => r.x.some((v) => v === null));
  const means = codes.map((_, j) => complete.reduce((s, r) => s + r.x[j], 0) / complete.length);
  const sds = codes.map((_, j) => Math.sqrt(complete.reduce((s, r) => s + (r.x[j] - means[j]) ** 2, 0) / complete.length) || 1);
  const X = complete.map((r) => r.x.map((v, j) => (v - means[j]) / sds[j]));
  let centroids = X.slice(0, k).map((r) => [...r]);
  let labels = X.map(() => 0);
  for (let iter = 0; iter < 100; iter++) {
    labels = X.map((x) => centroids.reduce((best, c, ci) => {
      const dist = c.reduce((s, v, j) => s + (v - x[j]) ** 2, 0);
      return dist < best.dist ? { ci, dist } : best;
    }, { ci: 0, dist: Infinity }).ci);
    centroids = centroids.map((_, ci) => {
      const members = X.filter((_, i) => labels[i] === ci);
      return members.length ? codes.map((_, j) => members.reduce((s, m) => s + m[j], 0) / members.length) : centroids[ci];
    });
  }
  return { complete, excluded, labels };
}

export default function Analytics() {
  const [k, setK] = useState(3);
  const [apiResult, setApiResult] = useState(null);
  useEffect(() => { fetchClusters(k).then(setApiResult); }, [k]);
  const local = useMemo(() => localKMeans(k), [k]);
  const stats = pilotData.indicators.map((i) => {
    const xs = pilotData.values.filter((v) => v.code === i.code && v.value !== null).map((v) => v.value);
    const sorted = [...xs].sort((x, y) => x - y);
    return { label: i.label, n: xs.length, missing: pilotData.districts.length - xs.length,
      mean: (xs.reduce((s, x) => s + x, 0) / xs.length).toFixed(1),
      median: sorted[Math.floor(sorted.length / 2)], min: Math.min(...xs), max: Math.max(...xs) };
  });
  return (
    <main><h1>Analytics dashboard</h1>
      <p className="notice">Method demonstration on prototype sample data. Clusters are analytical
         groupings, not official rankings. Districts with unavailable values are excluded and listed.</p>
      <h2>Descriptive statistics</h2>
      <table><thead><tr><th>Indicator</th><th>n</th><th>Missing</th><th>Mean</th><th>Median</th><th>Min</th><th>Max</th></tr></thead>
        <tbody>{stats.map((s) => <tr key={s.label}><td>{s.label}</td><td>{s.n}</td><td>{s.missing}</td>
          <td>{s.mean}</td><td>{s.median}</td><td>{s.min}</td><td>{s.max}</td></tr>)}</tbody></table>
      <h2>K-Means clustering</h2>
      <label>Clusters (k) <select value={k} onChange={(e) => setK(Number(e.target.value))}>
        {[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
      {apiResult
        ? <p>Backend result: inertia {apiResult.inertia}, silhouette {apiResult.silhouette},
             {apiResult.assignments.length} districts clustered.</p>
        : <p>Backend offline — showing the local seeded fallback. Start Flask for inertia/silhouette.</p>}
      <table><thead><tr><th>District</th><th>State</th><th>Cluster</th></tr></thead>
        <tbody>{(apiResult ? apiResult.assignments.map((x) => [x.district, x.state, x.cluster])
                            : local.complete.map((r, i) => [r.d.name, r.d.state, local.labels[i]]))
          .map(([name, state, cluster]) => (
            <tr key={name}><td>{name}</td><td>{state}</td><td>{cluster}</td></tr>))}</tbody></table>
      <p>Excluded (unavailable values, never treated as zero):{' '}
        {(apiResult ? apiResult.excluded.map((x) => x.district) : local.excluded.map((r) => r.d.name)).join(', ') || 'none'}.</p>
      <p>Correlation matrix and elbow/silhouette analysis: run <code>analysis/03_correlation.py</code> and
         <code> analysis/04_kmeans_clustering.py</code>, or call <code>/api/analytics/correlation</code>.
         Correlation is association, not causation.</p>
    </main>
  );
}

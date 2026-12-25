import { useEffect, useMemo, useState } from 'react';
import { fetchClusters, pilotData } from '../services/api.js';

function localKMeans(k) {
  const codes = pilotData.indicators.map((i) => i.code);
  const rows = pilotData.districts.map((d) => ({ d, x: codes.map((c) => pilotData.values.find((v) => v.districtId === d.id && v.code === c)?.value ?? null) }));
  const complete = rows.filter((r) => r.x.every((v) => v !== null));
  const excluded = rows.filter((r) => r.x.some((v) => v === null));
  const means = codes.map((_,j) => complete.reduce((s,r)=>s+r.x[j],0)/complete.length);
  const sds = codes.map((_,j)=>Math.sqrt(complete.reduce((s,r)=>s+(r.x[j]-means[j])**2,0)/complete.length)||1);
  const X=complete.map(r=>r.x.map((v,j)=>(v-means[j])/sds[j]));
  let centroids=X.slice(0,k).map(r=>[...r]), labels=X.map(()=>0);
  for(let iter=0;iter<100;iter++){
    labels=X.map(x=>centroids.reduce((best,c,ci)=>{const dist=c.reduce((s,v,j)=>s+(v-x[j])**2,0);return dist<best.dist?{ci,dist}:best;},{ci:0,dist:Infinity}).ci);
    centroids=centroids.map((_,ci)=>{const members=X.filter((_,i)=>labels[i]===ci);return members.length?codes.map((_,j)=>members.reduce((s,m)=>s+m[j],0)/members.length):centroids[ci];});
  }
  return { complete, excluded, labels };
}
export default function Analytics() {
  const [k,setK]=useState(3); const [apiResult,setApiResult]=useState(null);
  useEffect(()=>{fetchClusters(k).then(setApiResult).catch(()=>setApiResult(null));},[k]);
  const local=useMemo(()=>localKMeans(k),[k]);
  const stats=pilotData.indicators.map(i=>{
    const xs=pilotData.values.filter(v=>v.code===i.code&&v.value!==null).map(v=>v.value), sorted=[...xs].sort((a,b)=>a-b);
    const mid=Math.floor(sorted.length/2), median=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
    return {label:i.label,n:xs.length,missing:pilotData.districts.length-xs.length,mean:(xs.reduce((s,x)=>s+x,0)/xs.length).toFixed(1),median:median.toFixed(1),min:Math.min(...xs),max:Math.max(...xs)};
  });
  const assignments=apiResult?apiResult.assignments.map(x=>[x.district,x.state,x.cluster]):local.complete.map((r,i)=>[r.d.name,r.d.state,local.labels[i]]);
  const excluded=apiResult?apiResult.excluded.map(x=>x.district):local.excluded.map(r=>r.d.name);
  return <main><div className="page-intro"><div className="eyebrow">DATA SCIENCE</div><h1>Analytics &amp; insights</h1>
    <p>Explore indicator distributions and group districts with similar profiles using K-Means clustering.</p></div>
    <section className="content-panel"><h2>Descriptive statistics</h2><p className="section-description">Summary of available observations for each development indicator.</p>
      <table><thead><tr><th>Indicator</th><th>Available</th><th>Missing</th><th>Mean</th><th>Median</th><th>Minimum</th><th>Maximum</th></tr></thead>
        <tbody>{stats.map(s=><tr key={s.label}><td>{s.label}</td><td>{s.n}</td><td>{s.missing}</td><td>{s.mean}</td><td>{s.median}</td><td>{s.min}</td><td>{s.max}</td></tr>)}</tbody></table>
    </section>
    <section className="content-panel"><div className="section-heading"><div><h2>K-Means clustering</h2><p className="section-description">Group districts by similarity across the selected indicators.</p></div>
      <label className="cluster-select">Number of clusters <select value={k} onChange={e=>setK(Number(e.target.value))}>{[2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}</select></label></div>
      {apiResult && <p className="method-note">Model diagnostics: inertia {Number(apiResult.inertia).toFixed(2)} · silhouette {Number(apiResult.silhouette).toFixed(3)}</p>}
      <table><thead><tr><th>District</th><th>State</th><th>Cluster</th></tr></thead><tbody>{assignments.map(([name,state,cluster])=><tr key={name}><td>{name}</td><td>{state}</td><td><span className="cluster-pill">Cluster {cluster+1}</span></td></tr>)}</tbody></table>
      <p className="method-note">Excluded due to incomplete indicator values: {excluded.join(', ') || 'None'}.</p>
      <p className="method-note">Clusters are analytical groupings, not development rankings. Correlation indicates association, not causation.</p>
    </section>
  </main>;
}

import BarChart from '../components/BarChart.jsx';
import SourceBadge from '../components/SourceBadge.jsx';
import { pilotData } from '../services/api.js';

export default function DistrictProfile({ districtId, go }) {
  const d=pilotData.districts.find(x=>x.id===districtId)||pilotData.districts[0];
  const values=pilotData.values.filter(v=>v.districtId===d.id);
  const label=code=>pilotData.indicators.find(i=>i.code===code)?.label||code;
  const source=id=>pilotData.sources.find(s=>s.id===id);
  return <main><button className="back-button" onClick={()=>go('districts')}>← District directory</button>
    <div className="page-intro"><div className="eyebrow">DISTRICT PROFILE</div><h1>{d.name}, {d.state}</h1>
      <p>Regional classification: {d.region} · District headquarters: {d.headquarters}</p></div>
    <section className="content-panel"><div className="section-heading"><div><h2>Development indicators</h2><p className="section-description">Education, health and household amenities.</p></div></div>
      <BarChart title={`${d.name} — indicator overview`} items={values.map(v=>({label:label(v.code),value:v.value}))}/>
      <table><thead><tr><th>Indicator</th><th>Value</th><th>Unit</th><th>Reference period</th><th>Source</th><th>Data status</th></tr></thead>
        <tbody>{values.map(v=><tr key={v.code}><td>{label(v.code)}</td><td>{v.value===null?'Unavailable':v.value}</td><td>{v.unit}</td><td>{v.period}</td>
          <td>{source(v.sourceId)?<a href={source(v.sourceId).url} target="_blank" rel="noreferrer">{source(v.sourceId).title}</a>:v.sourceId}</td>
          <td><SourceBadge status={v.status} period={v.period}/></td></tr>)}</tbody></table>
    </section>
    <section className="content-panel"><h2>District information domains</h2><div className="topic-grid">
      {['Demographics','Education','Health','Infrastructure','Economy & agriculture','Environment','Government schemes','History & culture','Public directory'].map(s=><div className="topic-card" key={s}>{s}</div>)}
    </div><p className="method-note">Additional district records are incorporated as authoritative datasets become available.</p></section>
  </main>;
}

import BarChart from '../components/BarChart.jsx';
import SourceBadge from '../components/SourceBadge.jsx';
import { pilotData } from '../services/api.js';

export default function DistrictProfile({ districtId, go }) {
  const d = pilotData.districts.find((x) => x.id === districtId) || pilotData.districts[0];
  const values = pilotData.values.filter((v) => v.districtId === d.id);
  const label = (code) => pilotData.indicators.find((i) => i.code === code)?.label || code;
  const source = (id) => pilotData.sources.find((s) => s.id === id);
  return (
    <main>
      <button onClick={() => go('districts')}>← All districts</button>
      <h1>{d.name}, {d.state}</h1>
      <p>Headquarters: {d.headquarters} · Region: {d.region} · LGD code: under verification
         (import from the Local Government Directory).</p>
      <section><h2>Overview</h2>
        <p>Pilot profile structure: geography, history and culture, demographics, education, health,
           connectivity, infrastructure, economy, environment, projects/schemes, public directory and
           sources. Sections without verified records say so instead of guessing.</p></section>
      <section><h2>Development indicators</h2>
        <BarChart title={`${d.name} — prototype sample indicators (%)`}
          items={values.map((v) => ({ label: label(v.code), value: v.value }))} />
        <table><thead><tr><th>Indicator</th><th>Value</th><th>Unit</th><th>Period</th><th>Source</th><th>Status</th></tr></thead>
          <tbody>{values.map((v) => (
            <tr key={v.code}><td>{label(v.code)}</td>
              <td>{v.value === null ? 'Unavailable' : v.value}</td><td>{v.unit}</td>
              <td>{v.period}</td>
              <td>{source(v.sourceId) ? <a href={source(v.sourceId).url} target="_blank" rel="noreferrer">{source(v.sourceId).title}</a> : v.sourceId}</td>
              <td><SourceBadge status={v.status} period={v.period} /></td></tr>
          ))}</tbody></table>
      </section>
      {['Demographics', 'Education', 'Health', 'Connectivity & infrastructure', 'Economy & agriculture',
        'Environment', 'Government projects & schemes', 'Public directory', 'History & culture'].map((s) => (
        <section key={s}><h2>{s}</h2>
          <p>Verified records pending — populate from the official sources listed in
             Data &amp; Indices, with reference period and last-verified date for every record.
             Sanctioned, released and spent amounts must stay in separate fields.</p></section>
      ))}
    </main>
  );
}

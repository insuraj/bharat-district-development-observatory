import { useState } from 'react';
import BarChart from '../components/BarChart.jsx';
import { pilotData } from '../services/api.js';

export default function Compare() {
  const [a, setA] = useState(1); const [b, setB] = useState(2);
  const pick = (id) => pilotData.districts.find((d) => d.id === Number(id));
  const val = (id, code) => pilotData.values.find((v) => v.districtId === Number(id) && v.code === code)?.value ?? null;
  const selector = (value, set, label) => (
    <label>{label} <select value={value} onChange={(e) => set(e.target.value)}>
      {pilotData.districts.map((d) => <option key={d.id} value={d.id}>{d.name}, {d.state}</option>)}
    </select></label>
  );
  return (
    <main><h1>Compare districts</h1>
      <p className="notice">Prototype sample values — for demonstrating comparison only.
         Compare only indicators with the same definition and reference period.</p>
      <div className="row">{selector(a, setA, 'District A')}{selector(b, setB, 'District B')}</div>
      <table><thead><tr><th>Indicator</th><th>{pick(a).name}</th><th>{pick(b).name}</th></tr></thead>
        <tbody>{pilotData.indicators.map((i) => (
          <tr key={i.code}><td>{i.label}</td>
            <td>{val(a, i.code) === null ? 'Unavailable' : `${val(a, i.code)}%`}</td>
            <td>{val(b, i.code) === null ? 'Unavailable' : `${val(b, i.code)}%`}</td></tr>
        ))}</tbody></table>
      <BarChart title={`${pick(a).name} vs ${pick(b).name} (first indicator)`} items={[
        { label: pick(a).name, value: val(a, pilotData.indicators[0].code) },
        { label: pick(b).name, value: val(b, pilotData.indicators[0].code) }]} />
    </main>
  );
}

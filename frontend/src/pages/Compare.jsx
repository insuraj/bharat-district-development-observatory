import { useState } from 'react';
import BarChart from '../components/BarChart.jsx';
import { pilotData } from '../services/api.js';

export default function Compare() {
  const [a,setA]=useState(1); const [b,setB]=useState(2);
  const pick=id=>pilotData.districts.find(d=>d.id===Number(id));
  const val=(id,code)=>pilotData.values.find(v=>v.districtId===Number(id)&&v.code===code)?.value??null;
  const selector=(value,set,label)=><label className="compare-select">{label}<select value={value} onChange={e=>set(Number(e.target.value))}>
    {pilotData.districts.map(d=><option key={d.id} value={d.id}>{d.name}, {d.state}</option>)}</select></label>;
  return <main><div className="page-intro"><div className="eyebrow">SIDE-BY-SIDE ANALYSIS</div><h1>Compare districts</h1>
    <p>Compare development indicators across two districts using the same definitions and reference periods.</p></div>
    <div className="compare-controls">{selector(a,setA,'District A')}{selector(b,setB,'District B')}</div>
    <section className="content-panel"><table><thead><tr><th>Indicator</th><th>{pick(a).name}</th><th>{pick(b).name}</th></tr></thead>
      <tbody>{pilotData.indicators.map(i=><tr key={i.code}><td>{i.label}</td><td>{val(a,i.code)===null?'Unavailable':`${val(a,i.code)}%`}</td><td>{val(b,i.code)===null?'Unavailable':`${val(b,i.code)}%`}</td></tr>)}</tbody></table>
      <BarChart title={`${pick(a).name} vs ${pick(b).name} · ${pilotData.indicators[0].label}`} items={[
        {label:pick(a).name,value:val(a,pilotData.indicators[0].code)},{label:pick(b).name,value:val(b,pilotData.indicators[0].code)}]}/>
      <p className="method-note">For meaningful comparison, confirm that indicator definitions and reference periods match.</p>
    </section>
  </main>;
}

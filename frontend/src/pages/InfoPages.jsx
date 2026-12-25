import { useState } from 'react';
import { pilotData, submitCorrection } from '../services/api.js';

export function Districts({ openDistrict }) {
  const [q, setQ] = useState('');
  const list = pilotData.districts.filter((d) => !q || `${d.name} ${d.state}`.toLowerCase().includes(q.toLowerCase()));
  return (<main><div className="page-intro"><div className="eyebrow">DIRECTORY</div><h1>Explore districts</h1>
    <p>Browse district profiles and the development indicators available for each location.</p></div>
    <input aria-label="Search districts" placeholder="Search district or state…" value={q} onChange={(e) => setQ(e.target.value)} />
    <div className="grid district-grid">{list.map((d) => <button key={d.id} className="card" onClick={() => openDistrict(d.id)}>
      <strong>{d.name}</strong><span>{d.state}</span><span className="card-meta">Headquarters: {d.headquarters}</span></button>)}</div>
    {list.length === 0 && <p className="empty-state">No matching district found.</p>}
  </main>);
}

export function DataIndices() {
  return (<main><div className="page-intro"><div className="eyebrow">DATA CATALOGUE</div><h1>Data &amp; Indices</h1>
    <p>Explore the indicators used in district analysis and the government portals that publish related datasets.</p></div>
    <h2>Indicator catalogue</h2>
    <table><thead><tr><th>Indicator</th><th>Category</th><th>Unit</th><th>Reference source</th></tr></thead>
      <tbody>{pilotData.indicators.map((i) => <tr key={i.code}><td>{i.label}</td><td>{i.category}</td><td>{i.unit}</td><td>{i.intendedSource}</td></tr>)}</tbody></table>
    <h2>Government data sources</h2>
    <table><thead><tr><th>Publisher</th><th>Portal</th><th>Coverage</th></tr></thead>
      <tbody>{pilotData.sources.map((s) => <tr key={s.id}><td>{s.publisher}</td><td><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></td><td>{s.use}</td></tr>)}</tbody></table>
    <p className="method-note">Each indicator should be interpreted with its source, definition and reference period. Missing observations are shown as unavailable, not as zero.</p>
  </main>);
}

const SIMPLE = {
  schemes: ['Government schemes & projects', 'Explore district-level implementation of major public programmes, including rural housing, drinking water, rural roads, employment, health and agriculture initiatives.', ['PMAY-G', 'Jal Jeevan Mission', 'PMGSY', 'MGNREGA', 'Ayushman Bharat', 'PM-KISAN']],
  infrastructure: ['Infrastructure', 'A district-level view of transport, education, healthcare, water, power and digital connectivity assets.', ['Roads & highways', 'Rail connectivity', 'Hospitals & health centres', 'Schools & colleges', 'Water & sanitation', 'Power & digital access']],
  culture: ['History & culture', 'Discover district identity through its history, heritage sites, notable personalities, festivals, languages, local products and tourism.', ['Historical milestones', 'Heritage & monuments', 'Personalities', 'Festivals & traditions', 'Languages & local products', 'Tourist destinations']],
  directory: ['Public directory', 'A structured directory of publicly listed government offices and official office-holders, with links to authoritative sources.', ['Members of Parliament', 'District administration', 'Police administration', 'Health & education offices', 'Department offices']],
};
export function SimplePage({ page }) {
  const [title, body, items] = SIMPLE[page];
  return <main><div className="page-intro"><div className="eyebrow">DISTRICT KNOWLEDGE</div><h1>{title}</h1><p>{body}</p></div>
    <div className="topic-grid">{items.map((item) => <div className="topic-card" key={item}>{item}</div>)}</div>
    <p className="method-note">District-level records in this section are being added as they are sourced and verified.</p>
  </main>;
}

export function Reports() {
  const download = () => {
    const rows = [['district', 'state', 'indicator', 'value', 'unit', 'status']];
    pilotData.values.forEach((v) => { const d = pilotData.districts.find((x) => x.id === v.districtId);
      rows.push([d.name, d.state, v.code, v.value ?? 'unavailable', v.unit, v.status]); });
    const csv = rows.map((r) => r.map((v) => `"${String(v).replaceAll('"','""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'bddo_district_indicators.csv'; a.click(); URL.revokeObjectURL(a.href);
  };
  return <main><div className="page-intro"><div className="eyebrow">DOWNLOADS</div><h1>Reports &amp; research</h1>
    <p>Export the district indicator dataset for further analysis and research.</p></div>
    <div className="download-card"><div><strong>District indicator dataset</strong><p>CSV file with district, state, indicator, value, unit and data-status fields.</p></div>
      <button onClick={download}>Download CSV ↓</button></div></main>;
}

export function About() {
  const [form, setForm] = useState({ name: '', email: '', district: '', field: '', message: '' });
  const [result, setResult] = useState('');
  const submit = async (e) => { e.preventDefault(); try { const r = await submitCorrection(form); setResult(`Correction request #${r.id} submitted for review.`); } catch (err) { setResult(err.message); } };
  const field = (key, label) => <label>{label}<input required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>;
  return (<main><div className="page-intro"><div className="eyebrow">ABOUT THE OBSERVATORY</div><h1>About BDDO</h1>
    <p>BDDO brings district-level information into a searchable and comparable system. It connects district profiles, development indicators, public data sources and analytical tools.</p></div>
    <section className="content-panel"><h2>Methodology</h2><p>Indicators are organised by category and interpreted with their definitions, source institutions and reference periods. Descriptive statistics and clustering are used to explore patterns across the available observations. Official indicators are kept distinct from project-calculated measures.</p></section>
    <section className="content-panel"><h2>Suggest a correction</h2><p>Share a correction or point us to an authoritative source.</p>
      <form onSubmit={submit} className="form">{field('name','Your name')}{field('email','Email')}{field('district','District')}{field('field','Field / indicator')}
        <label>Correction details<textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
        <button type="submit">Submit correction</button>{result && <p role="status">{result}</p>}</form>
    </section>
  </main>);
}

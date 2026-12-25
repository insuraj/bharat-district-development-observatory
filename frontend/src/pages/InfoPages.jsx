import { useState } from 'react';
import { pilotData, submitCorrection } from '../services/api.js';

export function Districts({ openDistrict }) {
  const [q, setQ] = useState('');
  const list = pilotData.districts.filter((d) =>
    !q || `${d.name} ${d.state}`.toLowerCase().includes(q.toLowerCase()));
  return (<main><h1>District directory</h1>
    <input aria-label="Search districts" placeholder="Search district or state"
      value={q} onChange={(e) => setQ(e.target.value)} />
    <div className="grid">{list.map((d) => (
      <button key={d.id} className="card" onClick={() => openDistrict(d.id)}>
        <strong>{d.name}</strong><span>{d.state} · HQ {d.headquarters}</span></button>))}
    </div></main>);
}

export function DataIndices() {
  return (<main><h1>Data &amp; Indices</h1>
    <h2>Indicator catalogue</h2>
    <table><thead><tr><th>Indicator</th><th>Category</th><th>Unit</th><th>Intended source</th></tr></thead>
      <tbody>{pilotData.indicators.map((i) => <tr key={i.code}><td>{i.label}</td><td>{i.category}</td>
        <td>{i.unit}</td><td>{i.intendedSource}</td></tr>)}</tbody></table>
    <h2>Official source register</h2>
    <table><thead><tr><th>Publisher</th><th>Source</th><th>Use / caution</th></tr></thead>
      <tbody>{pilotData.sources.map((s) => <tr key={s.id}><td>{s.publisher}</td>
        <td><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></td><td>{s.use}</td></tr>)}</tbody></table>
    <p>Rules: trace every figure to its original publication; show reference period; never label an older
       census/survey value as current; missing ≠ zero; do not attribute state figures to districts.</p>
  </main>);
}

const SIMPLE = {
  schemes: ['Government & Schemes', 'Track PMAY-G/U, Jal Jeevan Mission, SBM, PMGSY, MGNREGA, Ayushman Bharat, PM-KISAN, NHM and Samagra Shiksha where applicable. For every project record sanctioned, released and spent amounts separately, with agency, status, dates, beneficiaries (targeted vs actual) and source URL. Pilot records are placeholders marked under verification.'],
  infrastructure: ['Infrastructure', 'Roads (NH/SH/MDR/rural), railways, hospitals, schools, water, power and digital connectivity layers. Every mapped facility needs a verified location, category, source and last-verified date. Populate from PMGSY, MoRTH, UDISE+, HMIS and Jal Jeevan Mission releases.'],
  culture: ['History & Culture', 'District formation, heritage, personalities, festivals, languages, GI-tagged products and tourist destinations — dated and sourced for every claim. Review annually and after official changes.'],
  directory: ['Public Directory', 'Officially published offices and office-holders only (MP, MLA, DM/Collector, SP, CDO, CMO, DEO and department offices), with designation, official contact, source and last-verified date. Never publish private numbers or personal emails. This is not an emergency service.'],
};
export function SimplePage({ page }) {
  const [title, body] = SIMPLE[page];
  return <main><h1>{title}</h1><p>{body}</p>
    <p className="notice">Prototype section — structure is ready; verified records are added source-by-source.</p></main>;
}

export function Reports() {
  const download = () => {
    const rows = [['district', 'state', 'indicator', 'value', 'unit', 'status']];
    pilotData.values.forEach((v) => {
      const d = pilotData.districts.find((x) => x.id === v.districtId);
      rows.push([d.name, d.state, v.code, v.value ?? 'unavailable', v.unit, v.status]);
    });
    const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'bddo_pilot_indicators.csv'; a.click();
    URL.revokeObjectURL(a.href);
  };
  return (<main><h1>Reports &amp; Research</h1>
    <p>Download the pilot indicator table (prototype sample data, status column included),
       or use the CSV deliverables listed in <code>docs/data_dictionary.md</code>.</p>
    <button onClick={download}>Download pilot indicators CSV</button></main>);
}

export function About() {
  const [form, setForm] = useState({ name: '', email: '', district: '', field: '', message: '' });
  const [result, setResult] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try { const r = await submitCorrection(form); setResult(`Saved as correction request #${r.id} (${r.status}).`); }
    catch (err) { setResult(err.message); }
  };
  const field = (key, label, required) => (
    <label>{label}<input required={required} value={form[key]}
      onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>);
  return (<main><h1>About, methodology &amp; corrections</h1>
    <p>BDDO brings district-level information into one structured, searchable, visual system:
       map → district profile → indicators → comparison → sources. Principles: evidence first,
       neutrality, time transparency, comparability, progressive verified coverage, accessibility,
       and a clear line between official indices and project-calculated measures.</p>
    <h2>Submit a correction</h2>
    <form onSubmit={submit} className="form">
      {field('name', 'Your name')}{field('email', 'Email')}{field('district', 'District')}
      {field('field', 'Field / indicator')}
      <label>Correction details<textarea required value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
      <button type="submit">Submit for review</button>
      {result && <p role="status">{result}</p>}
    </form></main>);
}

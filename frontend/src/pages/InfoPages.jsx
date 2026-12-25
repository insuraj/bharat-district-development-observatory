import { useState } from 'react';
import { pilotData, submitCorrection } from '../services/api.js';

export function Districts({ openDistrict, initialQuery = '' }) {
  const [q, setQ] = useState(initialQuery);
  const list = pilotData.districts.filter((d) => !q || `${d.name} ${d.state}`.toLowerCase().includes(q.toLowerCase()));
  return (<main><div className="page-intro"><div className="eyebrow">DIRECTORY</div><h1>Explore districts</h1>
    <p>Browse district profiles and the development indicators available for each location.</p></div>
    <label className="directory-search-label" htmlFor="district-directory-search">Search district or state</label>
    <input id="district-directory-search" aria-label="Search districts" placeholder="Search district or state…" value={q} onChange={(e) => setQ(e.target.value)} />
    <div className="search-list-heading">{q ? `${list.length} matching district(s)` : `All ${list.length} pilot districts`}</div>
    <div className="grid district-grid">{list.map((d) => <button key={d.id} className="card" onClick={() => openDistrict(d.id)}>
      <strong>{d.name}</strong><span>{d.state}</span><span className="card-meta">Headquarters: {d.headquarters}</span><span className="feature-arrow">Open district profile →</span></button>)}</div>
    {list.length === 0 && <p className="empty-state">No matching district found. Try another district or state name.</p>}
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

const SCHEMES = [
  ['Pradhan Mantri Awaas Yojana – Gramin (PMAY-G)','Rural housing assistance and progress monitoring.','https://pmayg.dord.gov.in/','Ministry of Rural Development'],
  ['Jal Jeevan Mission','Rural household tap-water connections and service delivery.','https://jaljeevanmission.gov.in/','Department of Drinking Water & Sanitation'],
  ['Pradhan Mantri Gram Sadak Yojana (PMGSY)','Rural road connectivity, sanctioned works and implementation.','https://pmgsy.nic.in/','Ministry of Rural Development'],
  ['Mahatma Gandhi NREGA','Demand-driven rural wage employment and work records.','https://nrega.dord.gov.in/','Ministry of Rural Development'],
  ['Ayushman Bharat – PM-JAY','Health assurance and eligible hospitalisation information.','https://pmjay.gov.in/','National Health Authority'],
  ['PM-KISAN','Income support scheme and beneficiary services for farmers.','https://pmkisan.gov.in/','Ministry of Agriculture & Farmers Welfare'],
  ['Pradhan Mantri Fasal Bima Yojana','Crop insurance information, applications and notifications.','https://pmfby.gov.in/','Ministry of Agriculture & Farmers Welfare'],
  ['Swachh Bharat Mission – Grameen','Rural sanitation, ODF Plus and solid/liquid waste management.','https://sbm.gov.in/sbmgdashboard/statesdashboard.aspx','Department of Drinking Water & Sanitation'],
  ['DAY–National Rural Livelihoods Mission','Women’s self-help groups and rural livelihoods.','https://nrlm.gov.in/outerReportAction.do?methodName=showIndex','Ministry of Rural Development'],
  ['PM SVANidhi','Working-capital support for eligible street vendors.','https://pmsvanidhi.mohua.gov.in/','Ministry of Housing & Urban Affairs'],
  ['PM Surya Ghar: Muft Bijli Yojana','Rooftop solar programme information and applications.','https://pmsuryaghar.gov.in/','Ministry of New and Renewable Energy'],
  ['Pradhan Mantri Ujjwala Yojana','LPG connections and beneficiary information.','https://www.pmuy.gov.in/','Ministry of Petroleum & Natural Gas'],
];

const INFRA = [
  ['Roads & rural connectivity','PMGSY Online Management, Monitoring and Accounting System','https://omms.nic.in/','Work-level rural roads data; coverage and detail vary by report.'],
  ['National highways & road transport','Ministry of Road Transport and Highways','https://morth.nic.in/','Official ministry publications, annual reports and road-sector updates; not a single district dashboard.'],
  ['Railways','Indian Railways / Ministry of Railways','https://indianrailways.gov.in/','Zone, division and project information; district-level aggregation may not be available.'],
  ['Schools & education','UDISE+','https://udiseplus.gov.in/','School-level infrastructure, enrolment and teacher datasets/reports.'],
  ['Higher education','AISHE','https://aishe.gov.in/','Institution-level higher-education statistics and reports.'],
  ['Hospitals & health facilities','Health Management Information System (HMIS)','https://hmis.mohfw.gov.in/','Health-facility reporting and service indicators; access and geographic detail depend on dataset.'],
  ['Drinking water','Jal Jeevan Mission dashboard','https://ejalshakti.gov.in/jjmreport/JJMIndia.aspx','Reported rural household tap-water coverage and programme progress.'],
  ['Electricity access','Saubhagya dashboard','https://saubhagya.gov.in/','Household electrification information reported by States/Discoms; check reporting period.'],
  ['Digital infrastructure & GIS','Bhuvan – ISRO','https://bhuvan.nrsc.gov.in/','Geospatial layers and thematic maps; verify layer metadata and reuse conditions.'],
  ['Cross-sector infrastructure','PAIMANA Performance Monitoring Dashboard','https://paimana.gov.in/','Selected infrastructure-sector performance indicators; use the dashboard’s own coverage and reference dates.'],
];

const SIMPLE = {
  schemes: ['Government schemes & projects', 'Official scheme portals and monitoring systems. These links help users check programme guidelines, beneficiary services and available progress reports.', SCHEMES],
  infrastructure: ['Infrastructure', 'Official portals and datasets for checking infrastructure assets and programme progress. The link description states the level of geographic detail available; a ministry portal is not automatically district-wise data.', INFRA],
  culture: ['History & culture', 'Discover district identity through its history, heritage sites, notable personalities, festivals, languages, local products and tourism.', null],
  directory: ['Public directory', 'A structured directory of publicly listed government offices and official office-holders, with links to authoritative sources.', null],
};

export function SimplePage({ page }) {
  const [title, body, entries] = SIMPLE[page];
  if (page === 'directory') return <main><div className="page-intro"><div className="eyebrow">DISTRICT KNOWLEDGE</div><h1>{title}</h1><p>{body}</p></div>
    <section className="content-panel directory-link-panel"><h2>Members of Parliament</h2>
      <p>Official Lok Sabha member list on the Digital Sansad portal.</p>
      <a className="resource-link" href="https://sansad.in/ls/members" target="_blank" rel="noreferrer">Open Lok Sabha Members Directory on sansad.in →</a>
      <p className="section-description">The official current route is /ls/members (List of Members). It is used instead of the older /ls/members-lists path.</p>
    </section>
    <div className="topic-grid">{['District administration','Police administration','Health & education offices','Department offices'].map((item)=><div className="topic-card" key={item}>{item}</div>)}</div>
    <p className="method-note">Other office-holder records will be linked only when an official, publicly accessible source is identified and verified.</p>
  </main>;
  if (entries) return <main><div className="page-intro"><div className="eyebrow">DISTRICT KNOWLEDGE</div><h1>{title}</h1><p>{body}</p></div>
    <div className="resource-grid">{entries.map(([name,desc,url,agency])=><article className="resource-card" key={name}>
      <div className="resource-agency">{agency}</div><h2>{name}</h2><p>{desc}</p><a className="resource-link" href={url} target="_blank" rel="noreferrer">Visit official portal →</a>
    </article>)}</div>
    <p className="method-note">Use each portal’s own filters, reference period and data definitions. Some portals publish state-wise or facility/work-level information rather than a consolidated district figure. BDDO does not reproduce or claim district-wise values unless the source explicitly provides them.</p>
  </main>;
  return <main><div className="page-intro"><div className="eyebrow">DISTRICT KNOWLEDGE</div><h1>{title}</h1><p>{body}</p></div>
    <div className="topic-grid">{['Historical milestones','Heritage & monuments','Personalities','Festivals & traditions','Languages & local products','Tourist destinations'].map((item)=><div className="topic-card" key={item}>{item}</div>)}</div>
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
  const [saving, setSaving] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setSaving(true); setResult('');
    try { const r = await submitCorrection(form); setResult(`Correction request #${r.id} saved in the BDDO database and submitted for review.`);
      setForm({ name: '', email: '', district: '', field: '', message: '' });
    } catch (err) { setResult(err.message); }
    finally { setSaving(false); }
  };
  const field = (key, label, type='text') => <label>{label}<input type={type} maxLength={key==='email'?254:120} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>;
  return (<main><div className="page-intro"><div className="eyebrow">ABOUT THE OBSERVATORY</div><h1>About BDDO</h1>
    <p>BDDO brings district-level information into a searchable and comparable system. It connects district profiles, development indicators, public data sources and analytical tools.</p></div>
    <section className="content-panel"><h2>Methodology</h2><p>Indicators are organised by category and interpreted with their definitions, source institutions and reference periods. Descriptive statistics and clustering are used to explore patterns across the available observations. Official indicators are kept distinct from project-calculated measures.</p></section>
    <section className="content-panel"><h2>Suggest a correction</h2><p>Share a correction or point us to an authoritative source. Submissions are stored in the local SQLite database for review.</p>
      <form onSubmit={submit} className="form">{field('name','Your name')}{field('email','Email','email')}{field('district','District')}{field('field','Field / indicator')}
        <label>Correction details<textarea required maxLength={5000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Submit correction'}</button>{result && <p role="status">{result}</p>}</form>
    </section>
  </main>);
}

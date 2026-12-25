import { useEffect, useState } from 'react';
import IndiaMap from '../components/IndiaMap.jsx';
import { fetchDistricts, pilotData } from '../services/api.js';

export default function Home({ openDistrict, go }) {
  const [districts, setDistricts] = useState(pilotData.districts);
  const [query, setQuery] = useState('');
  useEffect(() => { fetchDistricts(query).then(setDistricts); }, [query]);
  return (
    <main>
      <section className="hero">
        <h1>Understanding India's districts, with evidence.</h1>
        <p>Select a pilot district on the map or search below to open its profile,
           indicators, sources and analytics.</p>
        <p className="notice"><strong>Academic prototype:</strong> {pilotData.districts.length} pilot districts.
           Indicator values are clearly labelled prototype sample data — replace them with verified
           official data before publication. Complete national coverage is not claimed.</p>
        <input aria-label="Search districts" placeholder="Search district or state, e.g. Jaipur"
          value={query} onChange={(e) => setQuery(e.target.value)} />
      </section>
      <IndiaMap districts={districts} onSelect={openDistrict} />
      <section>
        <h2>Pilot districts</h2>
        <div className="grid">
          {districts.map((d) => (
            <button key={d.id} className="card" onClick={() => openDistrict(d.id)}>
              <strong>{d.name}</strong><span>{d.state} · {d.region}</span>
              <span>HQ: {d.headquarters}</span>
            </button>
          ))}
        </div>
        {districts.length === 0 && <p>No pilot district matches “{query}”.</p>}
      </section>
      <section className="grid">
        {[['Education', 'data'], ['Health', 'data'], ['Infrastructure', 'infrastructure'],
          ['Economy', 'data'], ['Schemes & projects', 'schemes'], ['Analytics & clustering', 'analytics']]
          .map(([label, page]) => (
            <button key={label} className="card" onClick={() => go(page)}><strong>{label}</strong></button>
          ))}
      </section>
    </main>
  );
}

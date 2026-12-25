import { useEffect, useState } from 'react';
import IndiaMap from '../components/IndiaMap.jsx';
import { fetchDistricts, pilotData } from '../services/api.js';

export default function Home({ openDistrict, go }) {
  const [districts, setDistricts] = useState(pilotData.districts);
  const [query, setQuery] = useState('');
  useEffect(() => { fetchDistricts(query).then(setDistricts); }, [query]);
  return (
    <main className="home-main">
      <section className="hero">
        <div className="eyebrow">BHARAT DISTRICT DEVELOPMENT OBSERVATORY</div>
        <h1>India, understood district by district.</h1>
        <p>Explore local development through data, compare districts and discover the indicators shaping regional outcomes.</p>
        <div className="hero-search">
          <input aria-label="Search districts" placeholder="Search a district or state…" value={query}
            onChange={(e) => setQuery(e.target.value)} />
          <button onClick={() => go('districts')}>Explore districts</button>
        </div>
      </section>
      <section className="metrics" aria-label="Observatory coverage">
        <div className="metric"><strong>{pilotData.districts.length}</strong><span>Districts mapped</span></div>
        <div className="metric"><strong>{new Set(pilotData.districts.map((d) => d.state)).size}</strong><span>States represented</span></div>
        <div className="metric"><strong>{pilotData.indicators.length}</strong><span>Development indicators</span></div>
        <div className="metric"><strong>{pilotData.sources.length}</strong><span>Official source portals</span></div>
      </section>
      <section className="section-heading"><div><div className="eyebrow">EXPLORE INDIA</div><h2>Districts on the map</h2></div>
        <button className="text-button" onClick={() => go('districts')}>View district directory →</button></section>
      <IndiaMap districts={districts} onSelect={openDistrict} />
      <section className="section-heading"><div><div className="eyebrow">DISCOVER THE DATA</div><h2>Explore by theme</h2></div></section>
      <div className="feature-grid">
        {[['Development indicators','Education, health and household amenities','data'],
          ['District comparison','Compare outcomes across two districts','compare'],
          ['Data analytics','Descriptive statistics and K-Means clustering','analytics'],
          ['Government schemes','Public programmes and development initiatives','schemes'],
          ['Infrastructure','Connectivity and essential public facilities','infrastructure'],
          ['History & culture','District heritage, identity and destinations','culture']]
          .map(([title,desc,page]) => <button key={page} className="feature-card" onClick={() => go(page)}>
            <strong>{title}</strong><span>{desc}</span><span className="feature-arrow">Explore →</span></button>)}
      </div>
      {districts.length === 0 && <p className="empty-state">No district matches “{query}”. Try another name or state.</p>}
    </main>
  );
}

import { useState } from 'react';
import emblem from '../assets/emblem-gold.png';

const PRIMARY = [
  ['home', 'Overview'], ['districts', 'Districts'], ['compare', 'Compare'],
  ['analytics', 'Analytics'], ['data', 'Data & Indices'],
];
const MORE = [
  ['schemes', 'Government schemes'], ['infrastructure', 'Infrastructure'],
  ['culture', 'History & culture'], ['directory', 'Public directory'],
  ['reports', 'Reports'], ['about', 'About BDDO'],
];
export default function Navbar({ page, go }) {
  const [expanded, setExpanded] = useState(false);
  const moreActive = MORE.some(([key]) => key === page);
  const navigate = (key) => { go(key); setExpanded(false); };
  return (
    <header className="navbar">
      <button className="brand" onClick={() => navigate('home')} aria-label="BDDO home">
        <img className="brand-emblem" src={emblem} alt="State Emblem of India" />
        <span className="brand-copy">
          <strong>BDDO</strong>
          <small>Bharat District Development Observatory</small>
        </span>
      </button>
      <nav aria-label="Main navigation">
        {PRIMARY.map(([key,label]) => <button key={key} className={page === key ? 'active' : ''} onClick={() => navigate(key)}>{label}</button>)}
        <div className="nav-more">
          <button aria-expanded={expanded} className={moreActive || expanded ? 'active' : ''} onClick={() => setExpanded(!expanded)}>More {expanded ? '−' : '+'}</button>
          {expanded && <div className="nav-menu">{MORE.map(([key,label]) =>
            <button key={key} className={page === key ? 'active' : ''} onClick={() => navigate(key)}>{label}</button>)}</div>}
        </div>
      </nav>
    </header>
  );
}

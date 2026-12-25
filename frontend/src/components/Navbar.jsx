const LINKS = [
  ['home', 'Home'], ['districts', 'Districts'], ['compare', 'Compare'],
  ['analytics', 'Analytics'], ['data', 'Data & Indices'], ['schemes', 'Schemes'],
  ['infrastructure', 'Infrastructure'], ['culture', 'History & Culture'],
  ['directory', 'Public Directory'], ['reports', 'Reports'], ['about', 'About'],
];
export default function Navbar({ page, go }) {
  return (
    <header className="navbar">
      <button className="brand" onClick={() => go('home')}>
        Bharat District Development Observatory
      </button>
      <nav aria-label="Main">
        {LINKS.map(([key, label]) => (
          <button key={key} className={page === key ? 'active' : ''} onClick={() => go(key)}>{label}</button>
        ))}
      </nav>
    </header>
  );
}

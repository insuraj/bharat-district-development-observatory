import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import DistrictProfile from './pages/DistrictProfile.jsx';
import Compare from './pages/Compare.jsx';
import Analytics from './pages/Analytics.jsx';
import { Districts, DataIndices, SimplePage, Reports, About } from './pages/InfoPages.jsx';

export default function App() {
  const [page, setPage] = useState('home');
  const [districtId, setDistrictId] = useState(1);
  const openDistrict = (id) => { setDistrictId(id); setPage('profile'); window.scrollTo(0, 0); };
  const go = (p) => { setPage(p); window.scrollTo(0, 0); };
  return (
    <div className="app">
      <Navbar page={page} go={go} />
      {page === 'home' && <Home openDistrict={openDistrict} go={go} />}
      {page === 'districts' && <Districts openDistrict={openDistrict} />}
      {page === 'profile' && <DistrictProfile districtId={districtId} go={go} />}
      {page === 'compare' && <Compare />}
      {page === 'analytics' && <Analytics />}
      {page === 'data' && <DataIndices />}
      {['schemes', 'infrastructure', 'culture', 'directory'].includes(page) && <SimplePage page={page} />}
      {page === 'reports' && <Reports />}
      {page === 'about' && <About />}
      <footer>
        Bharat District Development Observatory — academic prototype.
        Pilot sample data is labelled; verify against official sources before citing.
      </footer>
    </div>
  );
}

import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import DistrictProfile from './pages/DistrictProfile.jsx';
import Compare from './pages/Compare.jsx';
import Analytics from './pages/Analytics.jsx';
import { Districts, DataIndices, SimplePage, Reports, About } from './pages/InfoPages.jsx';

export default function App() {
  const [page,setPage]=useState('home');
  const [districtId,setDistrictId]=useState(1);
  const [districtSearch,setDistrictSearch]=useState('');
  const openDistrict=id=>{setDistrictId(id);setPage('profile');window.scrollTo(0,0);};
  const go=(p, search='')=>{if(p==='districts')setDistrictSearch(search);setPage(p);window.scrollTo(0,0);};
  return <div className="app"><Navbar page={page} go={go}/>
    {page==='home'&&<Home openDistrict={openDistrict} go={go}/>}
    {page==='districts'&&<Districts openDistrict={openDistrict} initialQuery={districtSearch}/>}
    {page==='profile'&&<DistrictProfile districtId={districtId} go={go}/>}
    {page==='compare'&&<Compare/>}{page==='analytics'&&<Analytics/>}{page==='data'&&<DataIndices/>}
    {['schemes','infrastructure','culture','directory'].includes(page)&&<SimplePage page={page}/>}
    {page==='reports'&&<Reports/>}{page==='about'&&<About/>}
    <footer><strong>BDDO</strong> · Bharat District Development Observatory <span>District data. Clear insights. Informed decisions.</span></footer>
  </div>;
}

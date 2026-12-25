// API helper. Falls back to the bundled pilot dataset when the Flask
// backend is not running, so the UI still demos end-to-end.
import { pilotData } from '../data/pilotData.js';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function getJson(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}

export async function fetchDistricts(search = '') {
  try {
    const rows = await getJson(`/api/districts${search ? `?search=${encodeURIComponent(search)}` : ''}`);
    return rows.map((r) => ({ id: r.district_id, name: r.name, state: r.state_name,
      headquarters: r.headquarters, lat: r.latitude, lng: r.longitude, region: r.region }));
  } catch {
    const q = search.toLowerCase();
    return pilotData.districts.filter((d) => !q || d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q));
  }
}

export async function fetchClusters(k = 3) {
  try { return await getJson(`/api/analytics/clusters?k=${k}`); }
  catch { return null; } // Analytics page computes locally as fallback
}

export async function submitCorrection(payload) {
  const res = await fetch(`${API_BASE}/api/corrections`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Could not submit. Is the backend running?');
  return res.json();
}

export { pilotData };

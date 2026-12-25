import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';

export default function IndiaMap({ districts, onSelect }) {
  return (
    <div className="map-panel">
      <MapContainer center={[22.5, 79]} zoom={5} scrollWheelZoom={false} style={{ height: 430, width: '100%' }}>
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {districts.map((d) => <CircleMarker key={d.id} center={[d.lat, d.lng]} radius={7}
          pathOptions={{ color: '#123b5d', fillColor: '#138b83', fillOpacity: 0.9, weight: 2 }}>
          <Popup><strong>{d.name}</strong>, {d.state}<br />District headquarters: {d.headquarters}<br />
            <button onClick={() => onSelect(d.id)}>View district →</button></Popup>
        </CircleMarker>)}
      </MapContainer>
      <div className="map-caption"><span><i /> District headquarters</span><span>Map tiles © OpenStreetMap contributors</span></div>
    </div>
  );
}

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';

// 2D pilot map: headquarters pins for the 16 pilot districts.
// These are points, NOT district boundaries. Replace with a licensed
// official boundary GeoJSON (see docs) for polygon selection.
export default function IndiaMap({ districts, onSelect }) {
  return (
    <div>
      <MapContainer center={[22.5, 79]} zoom={5} style={{ height: 460, width: '100%', borderRadius: 12 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {districts.map((d) => (
          <CircleMarker key={d.id} center={[d.lat, d.lng]} radius={8}
            pathOptions={{ color: '#0b2a4a', fillColor: '#0e7c7b', fillOpacity: 0.85 }}>
            <Popup>
              <strong>{d.name}</strong>, {d.state}<br />
              Headquarters: {d.headquarters}<br />
              <button onClick={() => onSelect(d.id)}>Open district profile</button>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
      <p className="note">Legend: teal pins = pilot district headquarters (not boundaries).
        If the map cannot load, use search or the district list below — every district is reachable without the map.</p>
    </div>
  );
}

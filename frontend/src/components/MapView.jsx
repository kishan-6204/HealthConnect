import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

function FocusMap({ selectedHospital }) {
  const map = useMap();
  if (selectedHospital?.location?.coordinates) {
    const [lng, lat] = selectedHospital.location.coordinates;
    map.setView([lat, lng], 13);
  }
  return null;
}

export default function MapView({ hospitals, selectedHospital }) {
  return (
    <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '420px', width: '100%' }}>
      <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <FocusMap selectedHospital={selectedHospital} />
      {hospitals.map((hospital) => {
        const coords = hospital?.location?.coordinates;
        if (!coords) return null;
        const [lng, lat] = coords;
        return (
          <Marker key={hospital._id} position={[lat, lng]} icon={markerIcon}>
            <Popup>{hospital.name}</Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

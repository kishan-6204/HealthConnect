import { useEffect, useState } from 'react';
import HospitalCard from '../components/HospitalCard';
import MapView from '../components/MapView';
import { api } from '../api/client';

export default function Hospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState(null);

  async function loadAll() {
    const { data } = await api.get('/hospitals');
    setHospitals(data);
  }

  async function findNearby() {
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      const { data } = await api.get('/hospitals/nearby', {
        params: { lat: coords.latitude, lng: coords.longitude }
      });
      setHospitals(data);
      setSelectedHospital(data[0] || null);
    });
  }

  useEffect(() => {
    loadAll();
  }, []);

  return (
    <div className="hospitals-grid">
      <section>
        <button onClick={findNearby}>Use my location</button>
        {hospitals.map((hospital) => (
          <HospitalCard
            key={hospital._id}
            hospital={hospital}
            selected={selectedHospital?._id === hospital._id}
            onSelect={setSelectedHospital}
          />
        ))}
      </section>
      <section>
        <MapView hospitals={hospitals} selectedHospital={selectedHospital} />
      </section>
    </div>
  );
}

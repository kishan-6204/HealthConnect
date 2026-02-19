import { Link } from 'react-router-dom';

export default function HospitalCard({ hospital, selected, onSelect }) {
  return (
    <div className={`card ${selected ? 'selected' : ''}`} onClick={() => onSelect(hospital)}>
      <h3>{hospital.name}</h3>
      <p>{hospital.address || 'Address not available'}</p>
      <Link to={`/hospitals/${hospital._id}`}>View details</Link>
    </div>
  );
}

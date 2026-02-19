import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';

export default function HospitalDetail() {
  const { id } = useParams();
  const [hospital, setHospital] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [appointmentAt, setAppointmentAt] = useState('');
  const [doctorId, setDoctorId] = useState('');

  async function loadData() {
    const [hospitalRes, doctorRes, reviewRes] = await Promise.all([
      api.get(`/hospitals/${id}`),
      api.get('/doctors', { params: { hospitalId: id } }),
      api.get('/reviews', { params: { hospitalId: id } })
    ]);
    setHospital(hospitalRes.data);
    setDoctors(doctorRes.data);
    setReviews(reviewRes.data);
    setDoctorId(doctorRes.data[0]?._id || '');
  }

  async function submitReview(e) {
    e.preventDefault();
    await api.post('/reviews', { hospitalId: id, rating: Number(rating), comment });
    setComment('');
    await loadData();
  }

  async function bookAppointment(e) {
    e.preventDefault();
    await api.post('/appointments', { hospitalId: id, doctorId, appointmentAt });
    alert('Appointment booked');
  }

  useEffect(() => {
    loadData();
  }, [id]);

  if (!hospital) return <p>Loading...</p>;

  return (
    <div>
      <h2>{hospital.name}</h2>
      <p>{hospital.address}</p>

      <h3>Doctors</h3>
      <ul>
        {doctors.map((doctor) => (
          <li key={doctor._id}>
            {doctor.name} — {doctor.specialty} — {doctor.experienceYears} years — ₹{doctor.consultationFee}
          </li>
        ))}
      </ul>

      <h3>Reviews</h3>
      <ul>
        {reviews.map((review) => (
          <li key={review._id}>
            <strong>{review.userId?.name || 'User'}:</strong> {review.rating}/5 — {review.comment}
          </li>
        ))}
      </ul>

      <form className="form" onSubmit={submitReview}>
        <h4>Add review</h4>
        <input type="number" min="1" max="5" value={rating} onChange={(e) => setRating(e.target.value)} />
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Your feedback" />
        <button type="submit">Post review</button>
      </form>

      <form className="form" onSubmit={bookAppointment}>
        <h4>Book appointment</h4>
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
          {doctors.map((doctor) => (
            <option key={doctor._id} value={doctor._id}>
              {doctor.name} ({doctor.specialty})
            </option>
          ))}
        </select>
        <input type="datetime-local" value={appointmentAt} onChange={(e) => setAppointmentAt(e.target.value)} />
        <button type="submit">Book</button>
      </form>
    </div>
  );
}

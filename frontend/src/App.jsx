import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Hospitals from './pages/Hospitals';
import HospitalDetail from './pages/HospitalDetail';

export default function App() {
  return (
    <div className="app-shell">
      <header>
        <h1>HealthConnect</h1>
        <nav>
          <Link to="/hospitals">Hospitals</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/hospitals" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/hospitals" element={<Hospitals />} />
          <Route path="/hospitals/:id" element={<HospitalDetail />} />
        </Routes>
      </main>
    </div>
  );
}

import React, { useContext, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AdminDashboard } from './pages/dashboards/AdminDashboard';
import { DoctorDashboard } from './pages/dashboards/DoctorDashboard';
import { ReceptionistDashboard } from './pages/dashboards/ReceptionistDashboard';
import { PatientDashboard } from './pages/dashboards/PatientDashboard';

const DashboardRouter = ({ activeSection, setActiveSection }) => {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;

  switch (user.role) {
    case 'admin':   return <AdminDashboard activeSection={activeSection} setActiveSection={setActiveSection} />;
    case 'doctor':  return <DoctorDashboard activeSection={activeSection} setActiveSection={setActiveSection} />;
    case 'staff':   return <ReceptionistDashboard activeSection={activeSection} setActiveSection={setActiveSection} />;
    case 'patient': return <PatientDashboard activeSection={activeSection} setActiveSection={setActiveSection} />;
    default:        return <PatientDashboard activeSection={activeSection} setActiveSection={setActiveSection} />;
  }
};

export const App = () => {
  const { user, loading } = useContext(AuthContext);
  const [activeSection, setActiveSection] = useState('');

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '4px solid #e2e8f0', borderTopColor: '#2563eb', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ color: '#64748b', fontWeight: 600 }}>Initializing MedCare HMS…</p>
      </div>
    );
  }

  /* ── Authenticated layout: top navbar only (no sidebar) ── */
  if (user) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f1f5f9' }}>
        {/* Full-width sticky top navbar with nav links built in */}
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

        {/* Page content — full width, no sidebar */}
        <main style={{ flex: 1, padding: '2rem', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
          <Routes>
            <Route path="/*" element={<DashboardRouter activeSection={activeSection} setActiveSection={setActiveSection} />} />
          </Routes>
        </main>
      </div>
    );
  }

  /* ── Public layout (Home / Login / Register) ── */
  return (
    <Routes>
      <Route path="/"         element={<Home />} />
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/*"        element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;

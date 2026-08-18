import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Users, Stethoscope, Calendar, DollarSign, Plus, Building2 } from 'lucide-react';
import { Interactive3DScene } from '../../components/Interactive3DScene';
import { TiltCard } from '../../components/TiltCard';
import { AnimatedCounter } from '../../components/AnimatedCounter';

export const AdminDashboard = ({ activeSection, setActiveSection }) => {
  const { api } = useContext(AuthContext);

  const [metrics, setMetrics] = useState({
    total_patients: 0,
    total_doctors: 0,
    today_appointments: 0,
    completed_appointments: 0,
    total_revenue: 0,
    pending_payments: 0
  });

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [activeTab, setActiveTab] = useState(activeSection || 'overview');

  // Modal states
  const [showDoctorModal, setShowDoctorModal] = useState(false);
  const [showDeptModal, setShowDeptModal] = useState(false);

  // New Doctor form
  const [newDoctor, setNewDoctor] = useState({
    full_name: '', email: '', password: 'doctor123', department_id: '',
    specialization: '', qualification: '', contact: '', consultation_fee: 75.0, availability: 'Mon-Fri 09:00 - 17:00'
  });

  // New Dept form
  const [newDept, setNewDept] = useState({ name: '', description: '' });

  const [msg, setMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchDashboard();
    fetchDoctors();
    fetchDepartments();
    fetchPatients();
  }, []);

  useEffect(() => {
    if (activeSection) setActiveTab(activeSection);
  }, [activeSection]);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/api/dashboard/summary');
      setMetrics(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await api.get('/api/doctors');
      setDoctors(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/api/departments');
      setDepartments(res.data);
      if (res.data.length > 0 && !newDoctor.department_id) {
        setNewDoctor(prev => ({ ...prev, department_id: res.data[0].id }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await api.get('/api/patients');
      setPatients(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (setActiveSection) setActiveSection(tab);
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    try {
      await api.post('/api/doctors', newDoctor);
      setMsg({ type: 'success', text: 'Doctor added successfully!' });
      setShowDoctorModal(false);
      fetchDoctors();
      fetchDashboard();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.detail || 'Failed to add doctor' });
    }
  };

  const handleAddDept = async (e) => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    try {
      await api.post('/api/departments', newDept);
      setMsg({ type: 'success', text: 'Department added successfully!' });
      setShowDeptModal(false);
      fetchDepartments();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.detail || 'Failed to add department' });
    }
  };

  return (
    <div>
      {/* ── Premium Hero Header ─────────────────────────────────── */}
      <div className="anim-fade-down" style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #1e40af 100%)',
        borderRadius: '20px', padding: '2rem 2.5rem', marginBottom: '1.75rem',
        position: 'relative', overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(15,23,42,0.2)',
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-40px', right: '120px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(96,165,250,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', right: '-20px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(139,92,246,0.07)', pointerEvents: 'none' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div>
            <div className="anim-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(96,165,250,0.2)', color: '#93c5fd', fontSize: '0.72rem', fontWeight: 800, padding: '0.3rem 0.85rem', borderRadius: '20px', marginBottom: '0.75rem', border: '1px solid rgba(96,165,250,0.2)', letterSpacing: '0.06em' }}>
              <Building2 size={12} /> ADMIN CONTROL PANEL
            </div>
            <h2 className="anim-hero-text" style={{ fontSize: '1.85rem', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '0.35rem' }}>Hospital Operations</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Manage doctors, departments, patients & financial data</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-secondary hover-lift" onClick={() => setShowDeptModal(true)} style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
              <Plus size={16} /> New Department
            </button>
            <button className="btn btn-primary hover-lift" onClick={() => setShowDoctorModal(true)} style={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)', boxShadow: '0 4px 16px rgba(37,99,235,0.4)' }}>
              <Plus size={16} /> Add Doctor
            </button>
          </div>
        </div>
      </div>

      {msg.text && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      {/* Interactive 3D Medical Scene */}
      <div className="anim-scale-in delay-1">
        <Interactive3DScene height={300} label="Hospital 3D Analytics — Drag to Rotate" />
      </div>

      {/* Metrics Row */}
      <div className="grid-4">
        <TiltCard style={{ borderRadius: '16px' }} className="anim-fade-up delay-2">
          <div className="stat-card blue-card" onClick={() => handleTabChange('patients')} style={{ cursor: 'pointer', overflow: 'visible' }}>
            <div className="stat-icon blue"><Users size={22} /></div>
            <div>
              <div className="stat-title">Total Patients</div>
              <div className="stat-value">
                <AnimatedCounter value={metrics.total_patients} />
              </div>
            </div>
          </div>
        </TiltCard>

        <TiltCard style={{ borderRadius: '16px' }} className="anim-fade-up delay-3">
          <div className="stat-card green-card" onClick={() => handleTabChange('doctors')} style={{ cursor: 'pointer', overflow: 'visible' }}>
            <div className="stat-icon green"><Stethoscope size={22} /></div>
            <div>
              <div className="stat-title">Total Doctors</div>
              <div className="stat-value">
                <AnimatedCounter value={metrics.total_doctors} />
              </div>
            </div>
          </div>
        </TiltCard>

        <TiltCard style={{ borderRadius: '16px' }} className="anim-fade-up delay-4">
          <div className="stat-card amber-card" onClick={() => handleTabChange('overview')} style={{ cursor: 'pointer', overflow: 'visible' }}>
            <div className="stat-icon amber"><Calendar size={22} /></div>
            <div>
              <div className="stat-title">Today's Visits</div>
              <div className="stat-value">
                <AnimatedCounter value={metrics.today_appointments} />
              </div>
            </div>
          </div>
        </TiltCard>

        <TiltCard style={{ borderRadius: '16px' }} className="anim-fade-up delay-5">
          <div className="stat-card rose-card" onClick={() => handleTabChange('billing')} style={{ cursor: 'pointer', overflow: 'visible' }}>
            <div className="stat-icon rose"><DollarSign size={22} /></div>
            <div>
              <div className="stat-title">Revenue Collected</div>
              <div className="stat-value">
                <AnimatedCounter value={metrics.total_revenue} prefix="$" />
              </div>
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
        <button
          className={`btn ${activeTab === 'overview' || activeTab === 'doctors' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => handleTabChange('doctors')}
        >
          Doctors Directory ({doctors.length})
        </button>
        <button
          className={`btn ${activeTab === 'departments' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => handleTabChange('departments')}
        >
          Departments ({departments.length})
        </button>
        <button
          className={`btn ${activeTab === 'patients' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => handleTabChange('patients')}
        >
          Patients List ({patients.length})
        </button>
      </div>

      {/* Doctors Table */}
      {(activeTab === 'overview' || activeTab === 'doctors') && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Active Medical Staff</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Doctor Name</th>
                  <th>Department</th>
                  <th>Specialization</th>
                  <th>Contact</th>
                  <th>Fee</th>
                  <th>Availability</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map(d => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 700 }}>{d.full_name}</td>
                    <td><span className="badge badge-scheduled">{d.department_name}</span></td>
                    <td>{d.specialization} ({d.qualification})</td>
                    <td>{d.contact}</td>
                    <td style={{ fontWeight: 700, color: '#10b981' }}>${d.consultation_fee}</td>
                    <td>{d.availability}</td>
                    <td>
                      <span className="badge badge-confirmed">
                        <span className="dot"></span> Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Departments */}
      {activeTab === 'departments' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Hospital Departments</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Dept ID</th>
                  <th>Department Name</th>
                  <th>Description</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {departments.map(dept => (
                  <tr key={dept.id}>
                    <td>#{dept.id}</td>
                    <td style={{ fontWeight: 700 }}>{dept.name}</td>
                    <td>{dept.description || 'N/A'}</td>
                    <td>
                      <span className="badge badge-confirmed">
                        <span className="dot"></span> Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Patients Tab */}
      {activeTab === 'patients' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Registered Patients Directory</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Patient Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>DOB / Gender</th>
                  <th>Blood Group</th>
                </tr>
              </thead>
              <tbody>
                {patients.map(p => (
                  <tr key={p.id}>
                    <td>#{p.id}</td>
                    <td style={{ fontWeight: 700 }}>{p.full_name}</td>
                    <td>{p.email}</td>
                    <td>{p.contact}</td>
                    <td>{p.dob || 'N/A'} ({p.gender || 'N/A'})</td>
                    <td><span className="badge badge-scheduled">{p.blood_group || 'N/A'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Doctor Modal */}
      {showDoctorModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Register New Doctor</h3>
              <button className="close-btn" onClick={() => setShowDoctorModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddDoctor}>
              <div className="form-group">
                <label>Doctor Full Name *</label>
                <input type="text" className="form-control" required value={newDoctor.full_name} onChange={e => setNewDoctor({...newDoctor, full_name: e.target.value})} placeholder="e.g. Dr. Robert Vance" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" className="form-control" required value={newDoctor.email} onChange={e => setNewDoctor({...newDoctor, email: e.target.value})} placeholder="dr.vance@hospital.com" />
                </div>
                <div className="form-group">
                  <label>Initial Password *</label>
                  <input type="password" className="form-control" required value={newDoctor.password} onChange={e => setNewDoctor({...newDoctor, password: e.target.value})} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Department *</label>
                  <select className="form-control" required value={newDoctor.department_id} onChange={e => setNewDoctor({...newDoctor, department_id: Number(e.target.value)})}>
                    {departments.map(dept => <option key={dept.id} value={dept.id}>{dept.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Consultation Fee ($) *</label>
                  <input type="number" className="form-control" required value={newDoctor.consultation_fee} onChange={e => setNewDoctor({...newDoctor, consultation_fee: Number(e.target.value)})} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Specialization *</label>
                  <input type="text" className="form-control" required value={newDoctor.specialization} onChange={e => setNewDoctor({...newDoctor, specialization: e.target.value})} placeholder="e.g. Interventional Cardiology" />
                </div>
                <div className="form-group">
                  <label>Qualification *</label>
                  <input type="text" className="form-control" required value={newDoctor.qualification} onChange={e => setNewDoctor({...newDoctor, qualification: e.target.value})} placeholder="e.g. MD, FACC" />
                </div>
              </div>
              <div className="form-group">
                <label>Contact Phone *</label>
                <input type="text" className="form-control" required value={newDoctor.contact} onChange={e => setNewDoctor({...newDoctor, contact: e.target.value})} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowDoctorModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Doctor Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Department Modal */}
      {showDeptModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '450px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Create Department</h3>
              <button className="close-btn" onClick={() => setShowDeptModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddDept}>
              <div className="form-group">
                <label>Department Name *</label>
                <input type="text" className="form-control" required value={newDept.name} onChange={e => setNewDept({...newDept, name: e.target.value})} placeholder="e.g. Oncology" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-control" value={newDept.description} onChange={e => setNewDept({...newDept, description: e.target.value})} placeholder="Overview of services..." />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowDeptModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Department</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

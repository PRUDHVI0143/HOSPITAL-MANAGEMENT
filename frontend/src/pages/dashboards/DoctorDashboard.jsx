import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Stethoscope, Calendar, FileText, Pill, Plus, Clock, User, Activity, CheckCircle, FlaskConical, AlertCircle } from 'lucide-react';
import { AnimatedCounter } from '../../components/AnimatedCounter';

export const DoctorDashboard = ({ activeSection, setActiveSection }) => {
  const { api, user } = useContext(AuthContext);

  const [appointments, setAppointments] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [labReports, setLabReports] = useState([]);
  const [activeTab, setActiveTab] = useState(activeSection || 'appointments');

  // Consultation Modal
  const [selectedApp, setSelectedApp] = useState(null);
  const [consultData, setConsultData] = useState({
    symptoms: '',
    diagnosis: '',
    doctor_notes: '',
    vitals: 'BP: 120/80 mmHg, Temp: 98.6°F, HR: 72 bpm',
    follow_up_date: ''
  });

  const [prescriptionItems, setPrescriptionItems] = useState([
    { medicine_name: 'Amoxicillin 500mg', dosage: '1 Tablet', frequency: 'Twice daily', duration: '5 days', instructions: 'After meals' }
  ]);

  // Patient History Modal
  const [selectedPatientHistory, setSelectedPatientHistory] = useState(null);

  // Add Lab Report Modal
  const [showLabModal, setShowLabModal] = useState(false);
  const [labData, setLabData] = useState({
    patient_id: '',
    test_name: 'CBC Blood Panel & Lipid Profile',
    test_date: new Date().toISOString().split('T')[0],
    result: 'Normal WBC count, Cholesterol: 185 mg/dL',
    remarks: 'Routine pre-op check'
  });

  const [msg, setMsg] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (activeSection) setActiveTab(activeSection);
  }, [activeSection]);

  const fetchData = async () => {
    try {
      const appRes = await api.get('/api/appointments');
      setAppointments(appRes.data);
      const consRes = await api.get('/api/consultations');
      setConsultations(consRes.data);
      const labRes = await api.get('/api/lab-reports');
      setLabReports(labRes.data);
    } catch (e) {
      console.error(e);
    }
  };

  const openConsultModal = (app) => {
    setSelectedApp(app);
    setConsultData({
      symptoms: app.reason || 'General malaise & consultation request',
      diagnosis: '',
      doctor_notes: '',
      vitals: 'BP: 120/80 mmHg, Temp: 98.6°F, HR: 72 bpm',
      follow_up_date: ''
    });
    setPrescriptionItems([
      { medicine_name: 'Paracetamol 500mg', dosage: '1 Tablet', frequency: 'Three times daily', duration: '3 days', instructions: 'Take after meals' }
    ]);
  };

  const viewPatientHistory = async (patientId, patientName) => {
    try {
      const res = await api.get(`/api/patients/${patientId}`);
      setSelectedPatientHistory(res.data);
    } catch (e) {
      setSelectedPatientHistory({ full_name: patientName, contact: 'N/A', medical_history: 'No prior records found.', allergies: 'None reported' });
    }
  };

  const addPrescriptionRow = () => {
    setPrescriptionItems([...prescriptionItems, { medicine_name: '', dosage: '', frequency: 'Twice daily', duration: '5 days', instructions: '' }]);
  };

  const removePrescriptionRow = (idx) => {
    setPrescriptionItems(prescriptionItems.filter((_, i) => i !== idx));
  };

  const handlePrescriptionChange = (idx, field, val) => {
    const updated = [...prescriptionItems];
    updated[idx][field] = val;
    setPrescriptionItems(updated);
  };

  const handleSubmitConsultation = async (e) => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    setSubmitting(true);

    try {
      await api.post('/api/consultations', {
        appointment_id: selectedApp.id,
        symptoms: consultData.symptoms,
        diagnosis: consultData.diagnosis,
        doctor_notes: consultData.doctor_notes,
        vitals: consultData.vitals,
        follow_up_date: consultData.follow_up_date,
        prescriptions: prescriptionItems.filter(item => item.medicine_name.trim() !== '')
      });

      setMsg({ type: 'success', text: `Consultation completed for ${selectedApp.patient_name}! Prescription & Medical Record updated.` });
      setSelectedApp(null);
      fetchData();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.detail || 'Failed to submit consultation' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddLabReport = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/lab-reports', labData);
      setMsg({ type: 'success', text: 'Laboratory test report issued successfully!' });
      setShowLabModal(false);
      fetchData();
    } catch (err) {
      setMsg({ type: 'danger', text: 'Failed to issue lab report' });
    }
  };

  return (
    <div>
      {/* ── Doctor Hero Header ─────────────────────────────────── */}
      <div className="anim-fade-down" style={{
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)',
        borderRadius: '20px', padding: '2rem 2.5rem', marginBottom: '1.75rem',
        position: 'relative', overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(30,27,75,0.25)',
      }}>
        <div style={{ position: 'absolute', top: '-40px', right: '120px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(165,180,252,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', right: '-20px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(199,210,254,0.07)', pointerEvents: 'none' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div>
            <div className="anim-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(165,180,252,0.2)', color: '#c7d2fe', fontSize: '0.72rem', fontWeight: 800, padding: '0.3rem 0.85rem', borderRadius: '20px', marginBottom: '0.75rem', border: '1px solid rgba(165,180,252,0.2)', letterSpacing: '0.06em' }}>
              <Stethoscope size={12} /> CLINICAL WORKBENCH
            </div>
            <h2 className="anim-hero-text" style={{ fontSize: '1.85rem', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '0.35rem' }}>
              Welcome back, {user?.full_name} 🩺
            </h2>
            <p style={{ color: '#c7d2fe', fontSize: '0.9rem' }}>Manage patient consultations, vitals logging & digital prescriptions</p>
          </div>
          <button className="btn btn-secondary hover-lift" onClick={() => {
            if (appointments.length > 0) setLabData(prev => ({ ...prev, patient_id: appointments[0].patient_id }));
            setShowLabModal(true);
          }} style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', fontWeight: 800 }}>
            <FlaskConical size={16} /> Issue Lab Test Report
          </button>
        </div>
      </div>

      {msg.text && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
        <button
          className={`btn ${activeTab === 'appointments' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('appointments')}
        >
          Patient Appointments ({appointments.length})
        </button>
        <button
          className={`btn ${activeTab === 'consultations' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('consultations')}
        >
          Completed Consultations ({consultations.length})
        </button>
        <button
          className={`btn ${activeTab === 'lab' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('lab')}
        >
          Lab Reports ({labReports.length})
        </button>
      </div>

      {/* Appointments List */}
      {activeTab === 'appointments' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Scheduled Patient Appointments</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Appt ID</th>
                  <th>Patient Name</th>
                  <th>Date & Time</th>
                  <th>Reason / Symptoms</th>
                  <th>Status</th>
                  <th>Patient Info</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr><td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>No appointments found.</td></tr>
                ) : (
                  appointments.map(app => (
                    <tr key={app.id}>
                      <td>#{app.id}</td>
                      <td style={{ fontWeight: 700 }}>{app.patient_name}</td>
                      <td>{app.appointment_date} at <strong>{app.time_slot}</strong></td>
                      <td>{app.reason || 'General Consultation'}</td>
                      <td>
                        <span className={`badge badge-${app.status.toLowerCase()}`}>
                          <span className="dot"></span>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-secondary btn-sm" onClick={() => viewPatientHistory(app.patient_id, app.patient_name)}>
                          <Eye size={14} /> History
                        </button>
                      </td>
                      <td>
                        {app.status !== 'Completed' && app.status !== 'Cancelled' ? (
                          <button className="btn btn-primary btn-sm" onClick={() => openConsultModal(app)}>
                            <Activity size={14} /> Start Consultation
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 700 }}>✓ Consultation Complete</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Consultations History */}
      {activeTab === 'consultations' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Recent Consultations History</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Patient</th>
                  <th>Symptoms</th>
                  <th>Diagnosis</th>
                  <th>Vitals</th>
                  <th>Follow-up</th>
                </tr>
              </thead>
              <tbody>
                {consultations.map(c => (
                  <tr key={c.id}>
                    <td>{new Date(c.created_at).toLocaleDateString()}</td>
                    <td style={{ fontWeight: 700 }}>{c.patient_name}</td>
                    <td>{c.symptoms}</td>
                    <td style={{ fontWeight: 700, color: '#2563eb' }}>{c.diagnosis}</td>
                    <td>{c.vitals || 'N/A'}</td>
                    <td>{c.follow_up_date || 'None'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Lab Reports Tab */}
      {activeTab === 'lab' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Laboratory Test Results</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Report ID</th>
                  <th>Patient Name</th>
                  <th>Test Name</th>
                  <th>Date</th>
                  <th>Result Summary</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {labReports.length === 0 ? (
                  <tr><td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>No lab reports issued yet.</td></tr>
                ) : (
                  labReports.map(lab => (
                    <tr key={lab.id}>
                      <td>#LAB-{lab.id}</td>
                      <td style={{ fontWeight: 700 }}>{lab.patient_name || 'Patient'}</td>
                      <td style={{ fontWeight: 700, color: '#7c3aed' }}>{lab.test_name}</td>
                      <td>{lab.test_date}</td>
                      <td>{lab.result}</td>
                      <td>{lab.remarks || 'N/A'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Patient Medical History Modal */}
      {selectedPatientHistory && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '520px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Patient Medical Profile</h3>
              <button className="close-btn" onClick={() => setSelectedPatientHistory(null)}>×</button>
            </div>
            <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '10px', marginBottom: '1rem', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontWeight: 800, fontSize: '1.1rem', color: '#0f172a', marginBottom: '0.5rem' }}>
                {selectedPatientHistory.full_name}
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.85rem' }}>
                <div>Contact: <strong>{selectedPatientHistory.contact}</strong></div>
                <div>Blood Group: <strong style={{ color: '#ef4444' }}>{selectedPatientHistory.blood_group || 'O+'}</strong></div>
                <div>DOB: <strong>{selectedPatientHistory.dob || 'N/A'}</strong></div>
                <div>Gender: <strong>{selectedPatientHistory.gender || 'N/A'}</strong></div>
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontWeight: 800, fontSize: '0.85rem', color: '#334155' }}>KNOWN ALLERGIES</label>
              <div style={{ background: '#fef2f2', color: '#b91c1c', padding: '0.75rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem', marginTop: '0.25rem' }}>
                ⚠️ {selectedPatientHistory.allergies || 'No known drug allergies reported.'}
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontWeight: 800, fontSize: '0.85rem', color: '#334155' }}>PAST MEDICAL HISTORY</label>
              <p style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '8px', fontSize: '0.9rem', marginTop: '0.25rem', color: '#475569' }}>
                {selectedPatientHistory.medical_history || 'No prior chronic conditions recorded.'}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary" onClick={() => setSelectedPatientHistory(null)}>Close Profile</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Lab Report Modal */}
      {showLabModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '480px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Issue Laboratory Report</h3>
              <button className="close-btn" onClick={() => setShowLabModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddLabReport}>
              <div className="form-group">
                <label>Select Patient *</label>
                <select className="form-control" required value={labData.patient_id} onChange={e => setLabData({...labData, patient_id: Number(e.target.value)})}>
                  {appointments.map(app => (
                    <option key={app.patient_id} value={app.patient_id}>{app.patient_name} (Appt #{app.id})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Lab Test Name *</label>
                <input type="text" className="form-control" required value={labData.test_name} onChange={e => setLabData({...labData, test_name: e.target.value})} placeholder="e.g. Lipid Profile & Blood Sugar" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Test Date *</label>
                  <input type="date" className="form-control" required value={labData.test_date} onChange={e => setLabData({...labData, test_date: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Result Summary *</label>
                  <input type="text" className="form-control" required value={labData.result} onChange={e => setLabData({...labData, result: e.target.value})} placeholder="e.g. Normal" />
                </div>
              </div>

              <div className="form-group">
                <label>Clinical Remarks</label>
                <textarea className="form-control" value={labData.remarks} onChange={e => setLabData({...labData, remarks: e.target.value})} placeholder="Doctor notes on lab results..." />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowLabModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save & Issue Report</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Consultation & Prescription Modal */}
      {selectedApp && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '750px' }}>
            <div className="modal-header">
              <div>
                <h3 className="modal-title">Patient Consultation: {selectedApp.patient_name}</h3>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Appt #{selectedApp.id} • {selectedApp.appointment_date}</div>
              </div>
              <button className="close-btn" onClick={() => setSelectedApp(null)}>×</button>
            </div>

            <form onSubmit={handleSubmitConsultation}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Chief Symptoms *</label>
                  <textarea className="form-control" required value={consultData.symptoms} onChange={e => setConsultData({...consultData, symptoms: e.target.value})} placeholder="Patient reported symptoms..." />
                </div>
                <div className="form-group">
                  <label>Clinical Diagnosis *</label>
                  <textarea className="form-control" required value={consultData.diagnosis} onChange={e => setConsultData({...consultData, diagnosis: e.target.value})} placeholder="Doctor diagnosis & findings..." />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Vitals Record</label>
                  <input type="text" className="form-control" value={consultData.vitals} onChange={e => setConsultData({...consultData, vitals: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Follow-Up Date (Optional)</label>
                  <input type="date" className="form-control" value={consultData.follow_up_date} onChange={e => setConsultData({...consultData, follow_up_date: e.target.value})} />
                </div>
              </div>

              <div className="form-group">
                <label>Doctor Notes / Instructions</label>
                <input type="text" className="form-control" value={consultData.doctor_notes} onChange={e => setConsultData({...consultData, doctor_notes: e.target.value})} placeholder="Additional lifestyle or diet instructions..." />
              </div>

              {/* Prescription Section */}
              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Pill size={18} color="#2563eb" /> RX Prescription Items
                  </h4>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={addPrescriptionRow}>
                    <Plus size={14} /> Add Medicine
                  </button>
                </div>

                {prescriptionItems.map((item, idx) => (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 24px', gap: '0.5rem', marginBottom: '0.5rem', alignItems: 'center' }}>
                    <input type="text" className="form-control" placeholder="Medicine Name" value={item.medicine_name} onChange={e => handlePrescriptionChange(idx, 'medicine_name', e.target.value)} required />
                    <input type="text" className="form-control" placeholder="Dosage (e.g. 1 tab)" value={item.dosage} onChange={e => handlePrescriptionChange(idx, 'dosage', e.target.value)} />
                    <input type="text" className="form-control" placeholder="Freq (e.g. 2x daily)" value={item.frequency} onChange={e => handlePrescriptionChange(idx, 'frequency', e.target.value)} />
                    <input type="text" className="form-control" placeholder="Duration (e.g. 5 days)" value={item.duration} onChange={e => handlePrescriptionChange(idx, 'duration', e.target.value)} />
                    <button type="button" onClick={() => removePrescriptionRow(idx)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedApp(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : 'Complete Consultation & Generate Rx'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

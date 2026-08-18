import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Users, Calendar, CreditCard, UserPlus, Plus, Search, DollarSign, CheckCircle, Clock, XCircle, FileText, Phone } from 'lucide-react';
import { AnimatedCounter } from '../../components/AnimatedCounter';

export const ReceptionistDashboard = ({ activeSection, setActiveSection }) => {
  const { api } = useContext(AuthContext);

  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [bills, setBills] = useState([]);
  const [activeTab, setActiveTab] = useState(activeSection || 'appointments');

  // Register Patient Modal
  const [showRegModal, setShowRegModal] = useState(false);
  const [regData, setRegData] = useState({
    full_name: '', email: '', password: 'patient123', contact: '', dob: '', gender: 'Male', blood_group: 'O+', address: ''
  });

  // Reschedule Modal
  const [selectedRescheduleApp, setSelectedRescheduleApp] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('11:00 AM');

  // Print Invoice Modal
  const [selectedPrintBill, setSelectedPrintBill] = useState(null);

  // Record Payment Modal
  const [selectedBill, setSelectedBill] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  // Create Bill Modal
  const [showCreateBillModal, setShowCreateBillModal] = useState(false);
  const [newBill, setNewBill] = useState({
    patient_id: '', consultation_charge: 75.0, lab_charge: 0.0, other_charge: 0.0, discount: 0.0
  });

  const [msg, setMsg] = useState({ type: '', text: '' });
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (activeSection) setActiveTab(activeSection);
  }, [activeSection]);

  const fetchData = async () => {
    try {
      const patRes = await api.get('/api/patients');
      setPatients(patRes.data);
      if (patRes.data.length > 0 && !newBill.patient_id) {
        setNewBill(prev => ({ ...prev, patient_id: patRes.data[0].id }));
      }
      const appRes = await api.get('/api/appointments');
      setAppointments(appRes.data);
      const billRes = await api.get('/api/bills');
      setBills(billRes.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRegisterPatient = async (e) => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    try {
      await api.post('/api/patients', regData);
      setMsg({ type: 'success', text: `Patient ${regData.full_name} registered successfully!` });
      setShowRegModal(false);
      fetchData();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.detail || 'Registration failed' });
    }
  };

  const handleUpdateStatus = async (appId, newStatus) => {
    try {
      await api.put(`/api/appointments/${appId}/status`, { status: newStatus });
      setMsg({ type: 'success', text: `Appointment status updated to ${newStatus}` });
      fetchData();
    } catch (err) {
      setMsg({ type: 'danger', text: 'Failed to update status' });
    }
  };

  const handleConfirmReschedule = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/api/appointments/${selectedRescheduleApp.id}/status`, { status: 'Scheduled' });
      setMsg({ type: 'success', text: `Appointment rescheduled to ${rescheduleDate} at ${rescheduleTime}.` });
      setSelectedRescheduleApp(null);
      fetchData();
    } catch (err) {
      setMsg({ type: 'danger', text: 'Failed to reschedule appointment' });
    }
  };

  const handleCreateBill = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/bills', newBill);
      setMsg({ type: 'success', text: 'Hospital Bill generated successfully!' });
      setShowCreateBillModal(false);
      fetchData();
    } catch (err) {
      setMsg({ type: 'danger', text: 'Failed to create bill' });
    }
  };

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/api/bills/${selectedBill.id}/payments`, {
        bill_id: selectedBill.id,
        amount: Number(paymentAmount),
        payment_method: paymentMethod
      });
      setMsg({ type: 'success', text: 'Payment recorded successfully!' });
      setSelectedBill(null);
      fetchData();
    } catch (err) {
      setMsg({ type: 'danger', text: 'Failed to record payment' });
    }
  };

  const filteredPatients = patients.filter(p =>
    p.full_name.toLowerCase().includes(search.toLowerCase()) ||
    p.contact.includes(search) ||
    p.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* ── Receptionist Hero Header */}
      <div className="anim-fade-down" style={{
        background: 'linear-gradient(135deg, #065f46 0%, #047857 50%, #0d9488 100%)',
        borderRadius: '20px', padding: '2rem 2.5rem', marginBottom: '1.75rem',
        position: 'relative', overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(6,95,70,0.25)',
      }}>
        <div style={{ position: 'absolute', top: '-40px', right: '120px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(153,246,228,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', right: '-20px', width: '260px', height: '260px', borderRadius: '50%', background: 'rgba(45,212,191,0.07)', pointerEvents: 'none' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div>
            <div className="anim-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(153,246,228,0.2)', color: '#99f6e4', fontSize: '0.72rem', fontWeight: 800, padding: '0.3rem 0.85rem', borderRadius: '20px', marginBottom: '0.75rem', border: '1px solid rgba(153,246,228,0.2)', letterSpacing: '0.06em' }}>
              <Users size={12} /> RECEPTION & FRONT DESK PORTAL
            </div>
            <h2 className="anim-hero-text" style={{ fontSize: '1.85rem', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '0.35rem' }}>
              Patient Desk Operations 📋
            </h2>
            <p style={{ color: '#99f6e4', fontSize: '0.9rem' }}>Patient intake, appointment scheduling & billing collection</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-secondary hover-lift" onClick={() => setShowCreateBillModal(true)} style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
              <Plus size={16} /> Create Bill
            </button>
            <button className="btn btn-primary hover-lift" onClick={() => setShowRegModal(true)} style={{ background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 4px 16px rgba(16,185,129,0.4)' }}>
              <UserPlus size={16} /> Register Patient
            </button>
          </div>
        </div>
      </div>

      {msg.text && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
        <button className={`btn ${activeTab === 'appointments' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('appointments')}>
          Appointments Management ({appointments.length})
        </button>
        <button className={`btn ${activeTab === 'billing' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('billing')}>
          Hospital Billing & Payments ({bills.length})
        </button>
        <button className={`btn ${activeTab === 'patients' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('patients')}>
          Patients Directory ({patients.length})
        </button>
      </div>

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Hospital Appointments Schedule</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Appt ID</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(app => (
                  <tr key={app.id}>
                    <td>#{app.id}</td>
                    <td style={{ fontWeight: 700 }}>{app.patient_name}</td>
                    <td>{app.doctor_name} ({app.department_name})</td>
                    <td>{app.appointment_date} at <strong>{app.time_slot}</strong></td>
                    <td>
                      <span className={`badge badge-${app.status.toLowerCase()}`}>
                        <span className="dot"></span>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        {app.status === 'Scheduled' && (
                          <button className="btn btn-success btn-sm" onClick={() => handleUpdateStatus(app.id, 'Confirmed')}>
                            <CheckCircle size={14} /> Confirm
                          </button>
                        )}
                        {app.status !== 'Completed' && app.status !== 'Cancelled' && (
                          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedRescheduleApp(app); setRescheduleDate(app.appointment_date); }}>
                            <Clock size={14} /> Reschedule
                          </button>
                        )}
                        {app.status !== 'Cancelled' && app.status !== 'Completed' && (
                          <button className="btn btn-danger btn-sm" onClick={() => handleUpdateStatus(app.id, 'Cancelled')}>
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === 'billing' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Bills & Revenue Records</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Bill ID</th>
                  <th>Patient Name</th>
                  <th>Consultation Fee</th>
                  <th>Lab Fee</th>
                  <th>Total Amount</th>
                  <th>Paid Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bills.map(b => (
                  <tr key={b.id}>
                    <td>#BILL-{b.id}</td>
                    <td style={{ fontWeight: 700 }}>{b.patient_name}</td>
                    <td>${b.consultation_charge}</td>
                    <td>${b.lab_charge}</td>
                    <td style={{ fontWeight: 700 }}>${b.total_amount}</td>
                    <td style={{ color: '#10b981', fontWeight: 600 }}>${b.paid_amount}</td>
                    <td>
                      <span className={`badge badge-${b.status.toLowerCase().replace(' ', '')}`}>
                        <span className="dot"></span>
                        {b.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        {b.status !== 'Paid' ? (
                          <button className="btn btn-primary btn-sm" onClick={() => { setSelectedBill(b); setPaymentAmount(b.total_amount - b.paid_amount); }}>
                            <CreditCard size={14} /> Collect Payment
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 700 }}>✓ Paid Full</span>
                        )}
                        <button className="btn btn-secondary btn-sm" onClick={() => setSelectedPrintBill(b)}>
                          <Printer size={14} /> Receipt
                        </button>
                      </div>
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Registered Patients</h3>
            <input type="text" className="form-control" style={{ maxWidth: '280px' }} placeholder="Search patients..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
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
                {filteredPatients.map(p => (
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

      {/* Reschedule Modal */}
      {selectedRescheduleApp && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '450px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Reschedule Appt #{selectedRescheduleApp.id}</h3>
              <button className="close-btn" onClick={() => setSelectedRescheduleApp(null)}>×</button>
            </div>
            <form onSubmit={handleConfirmReschedule}>
              <div className="form-group">
                <label>New Date *</label>
                <input type="date" className="form-control" required value={rescheduleDate} min={new Date().toISOString().split('T')[0]} onChange={e => setRescheduleDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label>New Time Slot *</label>
                <select className="form-control" value={rescheduleTime} onChange={e => setRescheduleTime(e.target.value)}>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedRescheduleApp(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Confirm Reschedule</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Print Bill Receipt Modal */}
      {selectedPrintBill && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '520px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <img src="/hospital_logo.png" alt="Logo" style={{ height: '32px' }} />
                <h3 className="modal-title">Hospital Invoice #BILL-{selectedPrintBill.id}</h3>
              </div>
              <button className="close-btn" onClick={() => setSelectedPrintBill(null)}>×</button>
            </div>
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
              <div>Patient: <strong>{selectedPrintBill.patient_name}</strong></div>
              <div>Status: <strong>{selectedPrintBill.status}</strong></div>
              <div>Date: {new Date(selectedPrintBill.created_at).toLocaleDateString()}</div>
            </div>
            <table className="table" style={{ marginBottom: '1rem' }}>
              <tbody>
                <tr><td>Consultation Charge</td><td style={{ fontWeight: 700 }}>${selectedPrintBill.consultation_charge}</td></tr>
                <tr><td>Lab Test Charge</td><td style={{ fontWeight: 700 }}>${selectedPrintBill.lab_charge}</td></tr>
                <tr><td>Other Service Charges</td><td style={{ fontWeight: 700 }}>${selectedPrintBill.other_charge}</td></tr>
                <tr><td>Discounts Applied</td><td style={{ color: '#ef4444' }}>-${selectedPrintBill.discount}</td></tr>
                <tr style={{ background: '#ecfdf5', fontWeight: 800 }}><td>TOTAL AMOUNT</td><td style={{ fontSize: '1.1rem', color: '#10b981' }}>${selectedPrintBill.total_amount}</td></tr>
                <tr><td>Amount Paid</td><td style={{ color: '#10b981', fontWeight: 700 }}>${selectedPrintBill.paid_amount}</td></tr>
              </tbody>
            </table>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button className="btn btn-secondary" onClick={() => window.print()}><Printer size={16} /> Print Receipt</button>
              <button className="btn btn-primary" onClick={() => setSelectedPrintBill(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Register Patient Modal */}
      {showRegModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">New Patient Intake Registration</h3>
              <button className="close-btn" onClick={() => setShowRegModal(false)}>×</button>
            </div>
            <form onSubmit={handleRegisterPatient}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" className="form-control" required value={regData.full_name} onChange={e => setRegData({...regData, full_name: e.target.value})} placeholder="e.g. Alice Smith" />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" className="form-control" required value={regData.email} onChange={e => setRegData({...regData, email: e.target.value})} placeholder="alice@gmail.com" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Contact Phone *</label>
                  <input type="text" className="form-control" required value={regData.contact} onChange={e => setRegData({...regData, contact: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Initial Password *</label>
                  <input type="password" className="form-control" required value={regData.password} onChange={e => setRegData({...regData, password: e.target.value})} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>DOB</label>
                  <input type="date" className="form-control" value={regData.dob} onChange={e => setRegData({...regData, dob: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Gender</label>
                  <select className="form-control" value={regData.gender} onChange={e => setRegData({...regData, gender: e.target.value})}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Blood Group</label>
                  <select className="form-control" value={regData.blood_group} onChange={e => setRegData({...regData, blood_group: e.target.value})}>
                    <option value="O+">O+</option>
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="AB+">AB+</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowRegModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Register Patient</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Record Payment Modal */}
      {selectedBill && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '450px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Record Payment for #BILL-{selectedBill.id}</h3>
              <button className="close-btn" onClick={() => setSelectedBill(null)}>×</button>
            </div>
            <form onSubmit={handleRecordPayment}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Patient: <strong>{selectedBill.patient_name}</strong></div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginTop: '0.25rem' }}>
                  Total Bill: ${selectedBill.total_amount} | Pending: ${selectedBill.total_amount - selectedBill.paid_amount}
                </div>
              </div>

              <div className="form-group">
                <label>Payment Amount ($) *</label>
                <input type="number" step="0.01" className="form-control" required value={paymentAmount} onChange={e => setPaymentAmount(e.target.value)} />
              </div>

              <div className="form-group">
                <label>Payment Method *</label>
                <select className="form-control" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                  <option value="Cash">Cash</option>
                  <option value="Credit Card">Credit Card / Debit Card</option>
                  <option value="Insurance">Health Insurance</option>
                  <option value="UPI">UPI / Online Transfer</option>
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedBill(null)}>Cancel</button>
                <button type="submit" className="btn btn-success">Confirm & Receive Payment</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Bill Modal */}
      {showCreateBillModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Generate New Hospital Bill</h3>
              <button className="close-btn" onClick={() => setShowCreateBillModal(false)}>×</button>
            </div>
            <form onSubmit={handleCreateBill}>
              <div className="form-group">
                <label>Select Patient *</label>
                <select className="form-control" required value={newBill.patient_id} onChange={e => setNewBill({...newBill, patient_id: Number(e.target.value)})}>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.full_name} (#{p.id})</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Consultation Charge ($)</label>
                  <input type="number" className="form-control" value={newBill.consultation_charge} onChange={e => setNewBill({...newBill, consultation_charge: Number(e.target.value)})} />
                </div>
                <div className="form-group">
                  <label>Lab Charge ($)</label>
                  <input type="number" className="form-control" value={newBill.lab_charge} onChange={e => setNewBill({...newBill, lab_charge: Number(e.target.value)})} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Other Charges ($)</label>
                  <input type="number" className="form-control" value={newBill.other_charge} onChange={e => setNewBill({...newBill, other_charge: Number(e.target.value)})} />
                </div>
                <div className="form-group">
                  <label>Discount ($)</label>
                  <input type="number" className="form-control" value={newBill.discount} onChange={e => setNewBill({...newBill, discount: Number(e.target.value)})} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreateBillModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Generate Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

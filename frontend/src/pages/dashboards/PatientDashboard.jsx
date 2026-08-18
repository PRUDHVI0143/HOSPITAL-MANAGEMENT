import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { HospitalAds } from '../../components/HospitalAds';
import { Interactive3DScene } from '../../components/Interactive3DScene';
import { TiltCard } from '../../components/TiltCard';
import { AnimatedCounter } from '../../components/AnimatedCounter';
import { Calendar, Pill, FileText, DollarSign, Plus, Clock, User, CheckCircle, Printer, XCircle, CreditCard, Download } from 'lucide-react';

export const PatientDashboard = ({ activeSection, setActiveSection }) => {
  const { api, user } = useContext(AuthContext);

  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [records, setRecords] = useState([]);
  const [bills, setBills] = useState([]);

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [activeTab, setActiveTab] = useState(activeSection || 'appointments');
  const [showBookModal, setShowBookModal] = useState(false);

  // Online Payment Modal
  const [selectedPayBill, setSelectedPayBill] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('Credit Card');

  // Print Rx Modal
  const [selectedRxPrint, setSelectedRxPrint] = useState(null);

  // Booking Form
  const [booking, setBooking] = useState({
    department_id: '',
    doctor_id: '',
    appointment_date: new Date().toISOString().split('T')[0],
    time_slot: '10:00 AM',
    reason: ''
  });

  const [msg, setMsg] = useState({ type: '', text: '' });
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    fetchPatientData();
    fetchDepts();
  }, []);

  useEffect(() => {
    if (activeSection) setActiveTab(activeSection);
  }, [activeSection]);

  const fetchPatientData = async () => {
    try {
      const appRes = await api.get('/api/appointments');
      setAppointments(appRes.data);
      const rxRes = await api.get('/api/prescriptions');
      setPrescriptions(rxRes.data);
      const recRes = await api.get('/api/medical-records');
      setRecords(recRes.data);
      const billRes = await api.get('/api/bills');
      setBills(billRes.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchDepts = async () => {
    try {
      const res = await api.get('/api/departments');
      setDepartments(res.data);
      if (res.data.length > 0) {
        setBooking(prev => ({ ...prev, department_id: res.data[0].id }));
        fetchDoctorsByDept(res.data[0].id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchDoctorsByDept = async (deptId) => {
    try {
      const res = await api.get(`/api/doctors?department_id=${deptId}`);
      setDoctors(res.data);
      if (res.data.length > 0) {
        setBooking(prev => ({ ...prev, doctor_id: res.data[0].id }));
      } else {
        setBooking(prev => ({ ...prev, doctor_id: '' }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeptChange = (e) => {
    const deptId = Number(e.target.value);
    setBooking(prev => ({ ...prev, department_id: deptId }));
    fetchDoctorsByDept(deptId);
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setMsg({ type: '', text: '' });
    setBookingLoading(true);

    try {
      await api.post('/api/appointments', booking);
      setMsg({ type: 'success', text: 'Appointment booked successfully! Waiting for staff confirmation.' });
      setShowBookModal(false);
      fetchPatientData();
    } catch (err) {
      setMsg({ type: 'danger', text: err.response?.data?.detail || 'Failed to book appointment' });
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCancelAppointment = async (appId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      await api.put(`/api/appointments/${appId}/status`, { status: 'Cancelled' });
      setMsg({ type: 'success', text: 'Appointment cancelled successfully.' });
      fetchPatientData();
    } catch (err) {
      setMsg({ type: 'danger', text: 'Failed to cancel appointment' });
    }
  };

  const handleOnlinePayment = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/api/bills/${selectedPayBill.id}/payments`, {
        bill_id: selectedPayBill.id,
        amount: Number(payAmount),
        payment_method: payMethod
      });
      setMsg({ type: 'success', text: 'Online payment received! Invoice status updated to Paid.' });
      setSelectedPayBill(null);
      fetchPatientData();
    } catch (err) {
      setMsg({ type: 'danger', text: 'Payment failed. Please check details.' });
    }
  };

  const upcomingApps = appointments.filter(a => a.status === 'Scheduled' || a.status === 'Confirmed');
  const pendingBillsCount = bills.filter(b => b.status !== 'Paid').length;

  const handleAdBookClick = (deptType) => {
    setShowBookModal(true);
    if (deptType === 'pediatrics') {
      const pedDept = departments.find(d => d.name.toLowerCase().includes('pediatric'));
      if (pedDept) {
        setBooking(prev => ({ ...prev, department_id: pedDept.id }));
        fetchDoctorsByDept(pedDept.id);
      }
    }
  };

  return (
    <div>
      <HospitalAds onBookClick={handleAdBookClick} />

      {/* ── Patient Hero Header */}
      <div className="anim-fade-down" style={{
        background: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #059669 100%)',
        borderRadius: '20px', padding: '2rem 2.5rem', marginBottom: '1.75rem',
        position: 'relative', overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(6,78,59,0.25)',
      }}>
        <div style={{ position: 'absolute', top: '-30px', right: '100px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(167,243,208,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-50px', right: '-10px', width: '220px', height: '220px', borderRadius: '50%', background: 'rgba(52,211,153,0.07)', pointerEvents: 'none' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div>
            <div className="anim-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(167,243,208,0.2)', color: '#a7f3d0', fontSize: '0.72rem', fontWeight: 800, padding: '0.3rem 0.85rem', borderRadius: '20px', marginBottom: '0.75rem', border: '1px solid rgba(167,243,208,0.2)', letterSpacing: '0.06em' }}>
              PATIENT HEALTH PORTAL
            </div>
            <h2 className="anim-hero-text" style={{ fontSize: '1.85rem', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '0.35rem' }}>
              Welcome back, {user?.full_name?.split(' ')[0]} 👋
            </h2>
            <p style={{ color: '#a7f3d0', fontSize: '0.9rem' }}>Track appointments, prescriptions & health history in one place</p>
          </div>
          <button className="btn btn-primary hover-lift" onClick={() => setShowBookModal(true)} style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.25)', backdropFilter: 'blur(8px)', fontWeight: 800, fontSize: '0.95rem', padding: '0.75rem 1.5rem' }}>
            <Plus size={18} /> Book Appointment
          </button>
        </div>
      </div>

      {msg.text && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

      {/* Interactive 3D Medical Scene */}
      <div className="anim-scale-in delay-1">
        <Interactive3DScene height={260} label="Patient Health 3D Model — Drag to Explore" />
      </div>

      {/* Stat Cards */}
      <div className="grid-4">
        <TiltCard style={{ borderRadius: '16px' }} className="anim-fade-up delay-2">
          <div className="stat-card blue-card" onClick={() => setActiveTab('appointments')} style={{ cursor: 'pointer', overflow: 'visible' }}>
            <div className="stat-icon blue"><Calendar size={22} /></div>
            <div>
              <div className="stat-title">Upcoming Visits</div>
              <div className="stat-value">
                <AnimatedCounter value={upcomingApps.length} />
              </div>
            </div>
          </div>
        </TiltCard>

        <TiltCard style={{ borderRadius: '16px' }} className="anim-fade-up delay-3">
          <div className="stat-card green-card" onClick={() => setActiveTab('prescriptions')} style={{ cursor: 'pointer', overflow: 'visible' }}>
            <div className="stat-icon green"><Pill size={22} /></div>
            <div>
              <div className="stat-title">My Prescriptions</div>
              <div className="stat-value">
                <AnimatedCounter value={prescriptions.length} />
              </div>
            </div>
          </div>
        </TiltCard>

        <TiltCard style={{ borderRadius: '16px' }} className="anim-fade-up delay-4">
          <div className="stat-card purple-card" style={{ overflow: 'visible' }} onClick={() => setActiveTab('records')}>
            <div className="stat-icon purple"><FileText size={22} /></div>
            <div>
              <div className="stat-title">Medical Records</div>
              <div className="stat-value">
                <AnimatedCounter value={records.length} />
              </div>
            </div>
          </div>
        </TiltCard>

        <TiltCard style={{ borderRadius: '16px' }} className="anim-fade-up delay-5">
          <div className="stat-card rose-card" onClick={() => setActiveTab('bills')} style={{ cursor: 'pointer', overflow: 'visible' }}>
            <div className="stat-icon rose"><DollarSign size={22} /></div>
            <div>
              <div className="stat-title">Pending Bills</div>
              <div className="stat-value">
                <AnimatedCounter value={pendingBillsCount} />
              </div>
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
        <button className={`btn ${activeTab === 'appointments' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('appointments')}>
          My Appointments ({appointments.length})
        </button>
        <button className={`btn ${activeTab === 'prescriptions' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('prescriptions')}>
          Prescriptions ({prescriptions.length})
        </button>
        <button className={`btn ${activeTab === 'records' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('records')}>
          Medical Records ({records.length})
        </button>
        <button className={`btn ${activeTab === 'bills' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('bills')}>
          Billing & Payments ({bills.length})
        </button>
      </div>

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Your Appointments</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr><td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>No appointments booked yet. Click 'Book Appointment' to schedule one!</td></tr>
                ) : (
                  appointments.map(a => (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 700 }}>{a.appointment_date} at {a.time_slot}</td>
                      <td>{a.doctor_name}</td>
                      <td><span className="badge badge-scheduled">{a.department_name}</span></td>
                      <td>{a.reason || 'General Checkup'}</td>
                      <td>
                        <span className={`badge badge-${a.status.toLowerCase()}`}>
                          <span className="dot"></span>
                          {a.status}
                        </span>
                      </td>
                      <td>
                        {a.status !== 'Cancelled' && a.status !== 'Completed' ? (
                          <button className="btn btn-danger btn-sm" onClick={() => handleCancelAppointment(a.id)}>
                            <XCircle size={14} /> Cancel
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.825rem', color: '#64748b' }}>-</span>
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

      {/* Prescriptions Tab */}
      {activeTab === 'prescriptions' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Prescribed Medications</h3>
          {prescriptions.length === 0 ? (
            <p style={{ color: '#64748b' }}>No prescriptions recorded yet.</p>
          ) : (
            prescriptions.map(rx => (
              <div key={rx.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.25rem', background: '#ffffff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid #f1f5f9' }}>
                  <div>
                    <div style={{ fontWeight: 800, color: '#2563eb', fontSize: '1.05rem' }}>Prescribed by {rx.doctor_name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Issued Date: {new Date(rx.created_at).toLocaleDateString()}</div>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={() => setSelectedRxPrint(rx)}>
                    <Printer size={14} /> Print / View Digital RX
                  </button>
                </div>
                <table className="table" style={{ background: '#f8fafc', borderRadius: '8px' }}>
                  <thead>
                    <tr>
                      <th>Medicine Name</th>
                      <th>Dosage</th>
                      <th>Frequency</th>
                      <th>Duration</th>
                      <th>Instructions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rx.items.map(item => (
                      <tr key={item.id}>
                        <td style={{ fontWeight: 700, color: '#0f172a' }}>{item.medicine_name}</td>
                        <td>{item.dosage}</td>
                        <td>{item.frequency}</td>
                        <td>{item.duration}</td>
                        <td>{item.instructions || 'Take after meals'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))
          )}
        </div>
      )}

      {/* Medical Records Tab */}
      {activeTab === 'records' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Health History & Consultation Summaries</h3>
          {records.length === 0 ? (
            <p style={{ color: '#64748b' }}>No medical history records available.</p>
          ) : (
            records.map(rec => (
              <div key={rec.id} style={{ borderLeft: '4px solid #2563eb', padding: '1.25rem', background: '#f8fafc', marginBottom: '1rem', borderRadius: '0 10px 10px 0', border: '1px solid #e2e8f0', borderLeftColor: '#2563eb' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h4 style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0f172a' }}>{rec.title}</h4>
                  <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>{new Date(rec.record_date).toLocaleDateString()}</span>
                </div>
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.925rem', color: '#334155', lineHeight: 1.5 }}>{rec.summary}</pre>
              </div>
            ))
          )}
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === 'bills' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Your Hospital Invoices & Receipts</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Consultation Fee</th>
                  <th>Total Amount</th>
                  <th>Paid Amount</th>
                  <th>Pending Balance</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bills.length === 0 ? (
                  <tr><td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>No billing invoices found.</td></tr>
                ) : (
                  bills.map(b => (
                    <tr key={b.id}>
                      <td>#BILL-{b.id}</td>
                      <td>${b.consultation_charge}</td>
                      <td style={{ fontWeight: 700 }}>${b.total_amount}</td>
                      <td style={{ color: '#10b981', fontWeight: 600 }}>${b.paid_amount}</td>
                      <td style={{ color: '#ef4444', fontWeight: 600 }}>${(b.total_amount - b.paid_amount).toFixed(2)}</td>
                      <td>
                        <span className={`badge badge-${b.status.toLowerCase().replace(' ', '')}`}>
                          <span className="dot"></span>
                          {b.status}
                        </span>
                      </td>
                      <td>
                        {b.status !== 'Paid' ? (
                          <button className="btn btn-primary btn-sm" onClick={() => { setSelectedPayBill(b); setPayAmount(b.total_amount - b.paid_amount); }}>
                            <CreditCard size={14} /> Pay Bill Online
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 700 }}>✓ Paid Receipt</span>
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

      {/* Online Payment Modal */}
      {selectedPayBill && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '480px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Pay Bill Online (#BILL-{selectedPayBill.id})</h3>
              <button className="close-btn" onClick={() => setSelectedPayBill(null)}>×</button>
            </div>
            <form onSubmit={handleOnlinePayment}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '10px', marginBottom: '1rem', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Total Invoice Amount: <strong>${selectedPayBill.total_amount}</strong></div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ef4444', marginTop: '0.25rem' }}>
                  Pending Balance: ${(selectedPayBill.total_amount - selectedPayBill.paid_amount).toFixed(2)}
                </div>
              </div>

              <div className="form-group">
                <label>Payment Amount ($) *</label>
                <input type="number" step="0.01" className="form-control" required value={payAmount} onChange={e => setPayAmount(e.target.value)} />
              </div>

              <div className="form-group">
                <label>Select Payment Gateway *</label>
                <select className="form-control" value={payMethod} onChange={e => setPayMethod(e.target.value)}>
                  <option value="Credit Card">Credit / Debit Card (Visa, MasterCard)</option>
                  <option value="UPI">UPI Payment (GPay, PhonePe)</option>
                  <option value="NetBanking">Net Banking Transfer</option>
                  <option value="Insurance">Health Insurance Claim</option>
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedPayBill(null)}>Cancel</button>
                <button type="submit" className="btn btn-success" style={{ fontWeight: 800 }}>
                  Confirm Secure Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Print Prescription Digital RX Modal */}
      {selectedRxPrint && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px', borderTop: '4px solid #2563eb' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img src="/hospital_logo.png" alt="Logo" style={{ height: '36px', borderRadius: '6px' }} />
                <div>
                  <h3 className="modal-title" style={{ margin: 0 }}>MedCare Digital Prescription</h3>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Rx ID: #RX-{selectedRxPrint.id}</div>
                </div>
              </div>
              <button className="close-btn" onClick={() => setSelectedRxPrint(null)}>×</button>
            </div>

            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 800 }}>Prescribing Physician: {selectedRxPrint.doctor_name}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Patient Name: {selectedRxPrint.patient_name || user?.full_name}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Date: {new Date(selectedRxPrint.created_at).toLocaleDateString()}</div>
            </div>

            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '0.5rem' }}>Prescribed Medications</h4>
            <table className="table" style={{ marginBottom: '1.5rem' }}>
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Frequency</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                {selectedRxPrint.items.map(item => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 700 }}>{item.medicine_name}</td>
                    <td>{item.dosage}</td>
                    <td>{item.frequency}</td>
                    <td>{item.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button className="btn btn-secondary" onClick={() => window.print()}>
                <Printer size={16} /> Print Prescription
              </button>
              <button className="btn btn-primary" onClick={() => setSelectedRxPrint(null)}>Close Window</button>
            </div>
          </div>
        </div>
      )}

      {/* Book Appointment Modal */}
      {showBookModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '540px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Book Doctor Appointment</h3>
              <button className="close-btn" onClick={() => setShowBookModal(false)}>×</button>
            </div>
            <form onSubmit={handleBookAppointment}>
              <div className="form-group">
                <label>Department *</label>
                <select className="form-control" value={booking.department_id} onChange={handleDeptChange} required>
                  {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Doctor *</label>
                <select className="form-control" value={booking.doctor_id} onChange={e => setBooking({...booking, doctor_id: Number(e.target.value)})} required>
                  {doctors.length === 0 ? (
                    <option value="">No active doctors in this department</option>
                  ) : (
                    doctors.map(doc => (
                      <option key={doc.id} value={doc.id}>
                        {doc.full_name} ({doc.specialization}) - Fee: ${doc.consultation_fee}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Appointment Date *</label>
                  <input type="date" className="form-control" required value={booking.appointment_date} min={new Date().toISOString().split('T')[0]} onChange={e => setBooking({...booking, appointment_date: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Time Slot *</label>
                  <select className="form-control" value={booking.time_slot} onChange={e => setBooking({...booking, time_slot: e.target.value})}>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Reason for Visit</label>
                <textarea className="form-control" value={booking.reason} onChange={e => setBooking({...booking, reason: e.target.value})} placeholder="Describe symptoms or purpose of checkup..." />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowBookModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={bookingLoading || !booking.doctor_id}>
                  {bookingLoading ? 'Booking...' : 'Confirm Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

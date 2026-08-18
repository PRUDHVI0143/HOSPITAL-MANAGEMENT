import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import {
  Search, Bell, X, Server, CheckCircle, User, LogOut,
  LayoutDashboard, Stethoscope, Building2, Users, Calendar,
  FileText, Pill, CreditCard, ChevronDown, Menu
} from 'lucide-react';

const NAV_ITEMS = {
  admin: [
    { id: 'overview',     label: 'Dashboard',     icon: <LayoutDashboard size={16} /> },
    { id: 'doctors',      label: 'Doctors',        icon: <Stethoscope size={16} /> },
    { id: 'departments',  label: 'Departments',    icon: <Building2 size={16} /> },
    { id: 'patients',     label: 'Patients',       icon: <Users size={16} /> },
    { id: 'billing',      label: 'Finance',        icon: <CreditCard size={16} /> },
  ],
  doctor: [
    { id: 'appointments',  label: 'Appointments',  icon: <Calendar size={16} /> },
    { id: 'consultations', label: 'Consultations', icon: <FileText size={16} /> },
    { id: 'prescriptions', label: 'Prescriptions', icon: <Pill size={16} /> },
  ],
  staff: [
    { id: 'appointments', label: 'Schedule',       icon: <Calendar size={16} /> },
    { id: 'billing',      label: 'Billing',        icon: <CreditCard size={16} /> },
    { id: 'patients',     label: 'Patients',       icon: <Users size={16} /> },
  ],
  patient: [
    { id: 'appointments', label: 'My Appointments', icon: <Calendar size={16} /> },
    { id: 'prescriptions',label: 'Prescriptions',   icon: <Pill size={16} /> },
    { id: 'records',      label: 'Medical Records', icon: <FileText size={16} /> },
    { id: 'bills',        label: 'Bills',           icon: <CreditCard size={16} /> },
  ],
};

const ROLE_STYLE = {
  admin:   { bg: '#fee2e2', color: '#dc2626', label: 'Admin' },
  doctor:  { bg: '#e0f2fe', color: '#0284c7', label: 'Doctor' },
  staff:   { bg: '#dcfce7', color: '#16a34a', label: 'Reception' },
  patient: { bg: '#f3e8ff', color: '#7c3aed', label: 'Patient' },
};

export const Navbar = ({ activeSection, setActiveSection }) => {
  const { user, logout } = useContext(AuthContext);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showStatusModal, setShowStatusModal]     = useState(false);
  const [searchQuery, setSearchQuery]             = useState('');
  const [showSearchPopup, setShowSearchPopup]     = useState(false);
  const [showUserMenu, setShowUserMenu]           = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen]       = useState(false);

  const navItems = NAV_ITEMS[user?.role] || [];
  const roleStyle = ROLE_STYLE[user?.role] || ROLE_STYLE.patient;

  const notifications = [
    { id: 1, title: 'New Appointment Booked', time: '10 mins ago', desc: 'Patient John Doe scheduled a Cardiology visit.', unread: true },
    { id: 2, title: 'Lab Results Ready', time: '45 mins ago', desc: 'Blood CBC Panel results uploaded for Patient #102.', unread: true },
    { id: 3, title: 'Invoice Payment Received', time: '2 hours ago', desc: 'Payment of $140.00 confirmed for #BILL-1.', unread: false },
  ];

  const handleNav = (id) => {
    setActiveSection && setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header style={{
        position: 'sticky', top: 0, zIndex: 200,
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #e8ecf4',
        boxShadow: '0 2px 16px rgba(15,23,42,0.07)',
      }}>
        {/* ── Row 1: Logo | Nav Links | Right Controls ── */}
        <div style={{
          display: 'flex', alignItems: 'center',
          padding: '0 1.5rem', height: '64px', gap: '1rem',
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginRight: '0.5rem', minWidth: 'fit-content' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #2563eb, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(37,99,235,0.3)' }}>
              <img src="/hospital_logo.png" alt="Logo" style={{ height: '24px', borderRadius: '6px' }} onError={e => { e.target.style.display='none'; e.target.parentNode.innerHTML='<span style="color:white;font-weight:900;font-size:1rem">♥</span>'; }} />
            </div>
            <div>
              <div style={{ fontWeight: 900, fontSize: '1rem', color: '#0f172a', letterSpacing: '-0.02em', lineHeight: 1.2 }}>MedCare HMS</div>
              <div style={{ fontSize: '0.6rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.04em' }}>HOSPITAL MANAGEMENT</div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ width: '1px', height: '32px', background: '#e2e8f0', flexShrink: 0 }} />

          {/* ── Navigation Menu Links (Desktop) ── */}
          <nav style={{ display: 'flex', gap: '0.15rem', alignItems: 'center', flex: 1 }}>
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.45rem',
                  padding: '0.48rem 1rem', borderRadius: '8px', border: 'none',
                  background: activeSection === item.id
                    ? 'linear-gradient(135deg, #eff6ff, #e0e7ff)'
                    : 'transparent',
                  color: activeSection === item.id ? '#2563eb' : '#64748b',
                  fontWeight: activeSection === item.id ? 800 : 600,
                  fontSize: '0.875rem', cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  boxShadow: activeSection === item.id ? '0 1px 4px rgba(37,99,235,0.12)' : 'none',
                  borderBottom: activeSection === item.id ? '2px solid #2563eb' : '2px solid transparent',
                }}
                onMouseOver={e => {
                  if (activeSection !== item.id) {
                    e.currentTarget.style.background = '#f8fafc';
                    e.currentTarget.style.color = '#1e293b';
                  }
                }}
                onMouseOut={e => {
                  if (activeSection !== item.id) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#64748b';
                  }
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          {/* ── Right Side Controls ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: 'auto' }}>
            {/* Search */}
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setShowSearchPopup(true); }}
                onFocus={() => setShowSearchPopup(true)}
                style={{
                  paddingLeft: '32px', height: '36px', width: '200px',
                  border: '1px solid #e2e8f0', borderRadius: '8px',
                  fontSize: '0.82rem', background: '#f8fafc', outline: 'none',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            {/* Status Pill */}
            <div onClick={() => setShowStatusModal(true)} style={{
              display: 'flex', alignItems: 'center', gap: '0.35rem',
              fontSize: '0.75rem', fontWeight: 700, color: '#16a34a',
              background: '#f0fdf4', padding: '0.3rem 0.75rem',
              borderRadius: '20px', border: '1px solid #bbf7d0',
              cursor: 'pointer', whiteSpace: 'nowrap',
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#16a34a', display: 'inline-block' }} />
              Live
            </div>

            {/* Bell */}
            <div onClick={() => setShowNotifications(!showNotifications)} style={{
              position: 'relative', width: '38px', height: '38px', borderRadius: '10px',
              background: '#f8fafc', border: '1px solid #e2e8f0',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#475569', transition: 'all 0.15s',
            }}
            onMouseOver={e => e.currentTarget.style.background = '#f1f5f9'}
            onMouseOut={e => e.currentTarget.style.background = '#f8fafc'}
            >
              <Bell size={17} />
              <span style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', border: '2px solid white' }} />
            </div>

            {/* User Avatar + Dropdown */}
            <div style={{ position: 'relative' }}>
              <div
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.35rem 0.75rem 0.35rem 0.45rem',
                  borderRadius: '10px', cursor: 'pointer',
                  border: '1px solid #e2e8f0', background: '#f8fafc',
                  transition: 'all 0.15s',
                }}
                onMouseOver={e => e.currentTarget.style.background = '#f1f5f9'}
                onMouseOut={e => e.currentTarget.style.background = '#f8fafc'}
              >
                <div style={{
                  width: '30px', height: '30px', borderRadius: '8px',
                  background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: '0.85rem',
                }}>
                  {user?.full_name?.charAt(0) || 'U'}
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>{user?.full_name?.split(' ')[0]}</div>
                  <div style={{ fontSize: '0.65rem', color: roleStyle.color, fontWeight: 700 }}>{roleStyle.label}</div>
                </div>
                <ChevronDown size={14} color="#94a3b8" />
              </div>

              {/* User Dropdown */}
              {showUserMenu && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                  background: 'white', borderRadius: '12px', width: '200px',
                  boxShadow: '0 16px 32px -8px rgba(0,0,0,0.15)', border: '1px solid #e2e8f0',
                  zIndex: 500, overflow: 'hidden',
                }}>
                  <div style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', background: '#f8fafc' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{user?.full_name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px' }}>{user?.email}</div>
                    <span style={{ display: 'inline-block', marginTop: '4px', fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', padding: '0.15rem 0.5rem', borderRadius: '4px', background: roleStyle.bg, color: roleStyle.color }}>
                      {roleStyle.label} Access
                    </span>
                  </div>
                  <div style={{ padding: '0.5rem' }}>
                    <button
                      onClick={() => { logout(); setShowUserMenu(false); }}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: '0.6rem',
                        padding: '0.65rem 0.75rem', borderRadius: '8px', border: 'none',
                        background: 'none', cursor: 'pointer', fontSize: '0.875rem',
                        fontWeight: 700, color: '#ef4444', transition: 'all 0.15s',
                      }}
                      onMouseOver={e => e.currentTarget.style.background = '#fef2f2'}
                      onMouseOut={e => e.currentTarget.style.background = 'none'}
                    >
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Close menus on outside click */}
      {(showUserMenu || showNotifications || showSearchPopup) && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 190 }} onClick={() => { setShowUserMenu(false); setShowNotifications(false); setShowSearchPopup(false); }} />
      )}

      {/* ── Notifications Panel ── */}
      {showNotifications && (
        <div style={{
          position: 'fixed', top: '72px', right: '1.5rem', width: '360px',
          background: 'white', borderRadius: '14px', zIndex: 300,
          boxShadow: '0 20px 40px rgba(0,0,0,0.12)', border: '1px solid #e2e8f0', padding: '1.25rem',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid #f1f5f9' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 800 }}>System Alerts</h4>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setShowNotifications(false)}><X size={17} /></button>
          </div>
          {notifications.map(n => (
            <div key={n.id} style={{ padding: '0.75rem', background: n.unread ? '#f0f9ff' : '#f8fafc', borderRadius: '8px', marginBottom: '0.5rem', borderLeft: n.unread ? '3px solid #2563eb' : 'none' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{n.title}</div>
              <div style={{ fontSize: '0.775rem', color: '#64748b', marginTop: '0.15rem' }}>{n.desc}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.2rem' }}>{n.time}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── Search Popup ── */}
      {showSearchPopup && searchQuery.trim() && (
        <div style={{
          position: 'fixed', top: '72px', right: '12rem', width: '340px',
          background: 'white', borderRadius: '12px', zIndex: 300,
          boxShadow: '0 16px 32px rgba(0,0,0,0.12)', border: '1px solid #e2e8f0', padding: '1rem',
        }}>
          <div style={{ fontSize: '0.8rem', color: '#0f172a', marginBottom: '0.5rem' }}>
            Searching for "<strong>{searchQuery}</strong>"…
          </div>
          <div style={{ background: '#f8fafc', borderRadius: '8px', padding: '0.75rem', fontSize: '0.78rem', color: '#64748b' }}>
            Use the navigation tabs above to filter records.
          </div>
        </div>
      )}

      {/* ── Status Modal ── */}
      {showStatusModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '480px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Server size={20} color="#10b981" />
                <h3 className="modal-title">Hospital Diagnostic Status</h3>
              </div>
              <button className="close-btn" onClick={() => setShowStatusModal(false)}>×</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
              {[['ICU OCCUPANCY', '78%', '14 Beds Available', '#2563eb'], ['EMERGENCY UNITS', 'READY', '6 Ambulances On Duty', '#10b981']].map(([l, v, s, c]) => (
                <div key={l} style={{ background: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700 }}>{l}</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: c }}>{v}</div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{s}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#ecfdf5', padding: '1rem', borderRadius: '10px', border: '1px solid #a7f3d0', marginBottom: '1.25rem' }}>
              <div style={{ fontWeight: 800, color: '#047857', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <CheckCircle size={17} /> All Systems Operational
              </div>
              <div style={{ fontSize: '0.8rem', color: '#065f46', marginTop: '0.25rem' }}>FastAPI Backend connected • SQLite DB active • Latency: 8ms</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary" onClick={() => setShowStatusModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

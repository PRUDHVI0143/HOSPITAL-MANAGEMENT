import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Stethoscope, 
  Building2, 
  Users, 
  Calendar, 
  FileText, 
  Pill, 
  CreditCard, 
  UserPlus, 
  Activity, 
  Heart,
  HelpCircle,
  LogOut
} from 'lucide-react';

export const Sidebar = ({ activeSection, setActiveSection }) => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  const renderNavItems = () => {
    switch (user.role) {
      case 'admin':
        return [
          { id: 'overview', label: 'Hospital Dashboard', icon: <LayoutDashboard size={18} /> },
          { id: 'doctors', label: 'Doctors Directory', icon: <Stethoscope size={18} /> },
          { id: 'departments', label: 'Departments', icon: <Building2 size={18} /> },
          { id: 'patients', label: 'Patients List', icon: <Users size={18} /> },
          { id: 'billing', label: 'Financial Overview', icon: <CreditCard size={18} /> },
        ];
      case 'doctor':
        return [
          { id: 'appointments', label: 'Clinical Appointments', icon: <Calendar size={18} /> },
          { id: 'consultations', label: 'Consultation History', icon: <FileText size={18} /> },
          { id: 'prescriptions', label: 'Digital RX Prescriptions', icon: <Pill size={18} /> },
        ];
      case 'staff':
        return [
          { id: 'appointments', label: 'Appointments Schedule', icon: <Calendar size={18} /> },
          { id: 'billing', label: 'Billing & Collection', icon: <CreditCard size={18} /> },
          { id: 'patients', label: 'Patient Directory', icon: <Users size={18} /> },
        ];
      case 'patient':
        return [
          { id: 'appointments', label: 'My Appointments', icon: <Calendar size={18} /> },
          { id: 'prescriptions', label: 'My Prescriptions', icon: <Pill size={18} /> },
          { id: 'records', label: 'Medical Records', icon: <FileText size={18} /> },
          { id: 'bills', label: 'Bills & Invoices', icon: <CreditCard size={18} /> },
        ];
      default:
        return [];
    }
  };

  const navItems = renderNavItems();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <img
          src="/hospital_logo.png"
          alt="MedCare Logo"
          style={{ height: '36px', width: '36px', borderRadius: '8px', objectFit: 'contain' }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'white', letterSpacing: '-0.02em' }}>MedCare HMS</div>
          <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>v2.4 Enterprise</div>
        </div>
      </div>

      <div className="sidebar-menu">
        <div className="sidebar-section-title">Navigation Menu</div>
        {navItems.map(item => (
          <div
            key={item.id}
            className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setActiveSection && setActiveSection(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Footer Role Info */}
      <div style={{ padding: '1rem', borderTop: '1px solid #1e293b', background: '#090d16' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '50%',
            background: '#2563eb', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: '0.9rem'
          }}>
            {user.full_name ? user.full_name.charAt(0) : 'U'}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ color: 'white', fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              {user.full_name}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'capitalize', fontWeight: 600 }}>
              {user.role === 'staff' ? 'Receptionist' : user.role} Portal
            </div>
          </div>
        </div>

        <button onClick={logout} className="btn btn-secondary btn-sm" style={{ width: '100%', background: '#1e293b', color: '#94a3b8', borderColor: '#334155' }}>
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </aside>
  );
};

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Interactive3DScene } from '../components/Interactive3DScene';
import {
  Heart, Stethoscope, Calendar, FileText, CreditCard, Users,
  ShieldCheck, Activity, ChevronRight, Menu, X, Phone,
  Building2, Award, Zap, Clock, Star
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Features', href: '#features' },
  { label: 'Departments', href: '#departments' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const FEATURES = [
  { icon: <Calendar size={28} />, color: '#2563eb', bg: '#eff6ff', title: 'Smart Appointment Booking', desc: 'AI-powered scheduling with conflict detection, real-time slot availability and instant confirmation.' },
  { icon: <Stethoscope size={28} />, color: '#7c3aed', bg: '#f3e8ff', title: 'Doctor Consultation Portal', desc: 'Digital clinical workbench with prescription builder, patient history, vitals logging, and follow-up management.' },
  { icon: <FileText size={28} />, color: '#059669', bg: '#ecfdf5', title: 'Digital Medical Records', desc: 'Secure EHR system with complete patient history, diagnosis summaries, lab results, and medical reports.' },
  { icon: <CreditCard size={28} />, color: '#f59e0b', bg: '#fffbeb', title: 'Billing & Payments', desc: 'Automated invoice generation, multi-gateway payments (UPI, Card, Insurance), and detailed receipts.' },
  { icon: <Users size={28} />, color: '#ef4444', bg: '#fef2f2', title: 'Role-Based Access Control', desc: 'Separate secure portals for Admin, Doctor, Receptionist, and Patient with JWT-protected APIs.' },
  { icon: <Activity size={28} />, color: '#0ea5e9', bg: '#f0f9ff', title: 'Live Hospital Dashboard', desc: 'Real-time operational metrics — bed occupancy, daily visits, revenue analytics, and staff activity.' },
];

const DEPARTMENTS = [
  { name: 'Cardiology', icon: '❤️', desc: 'Heart & cardiovascular health specialists' },
  { name: 'Neurology', icon: '🧠', desc: 'Brain, spine & nervous system care' },
  { name: 'Pediatrics', icon: '👶', desc: 'Child & adolescent health programs' },
  { name: 'Orthopedics', icon: '🦴', desc: 'Bone, joint & musculoskeletal therapy' },
  { name: 'General Medicine', icon: '🩺', desc: 'Primary care & preventive medicine' },
  { name: 'Emergency', icon: '🚑', desc: '24/7 trauma & critical care services' },
];

const STATS = [
  { value: '10,000+', label: 'Patients Served' },
  { value: '50+', label: 'Expert Doctors' },
  { value: '6', label: 'Departments' },
  { value: '24/7', label: 'Emergency Care' },
];

export const Home = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif", color: '#0f172a', background: '#f8fafc', minHeight: '100vh' }}>
      {/* ── TOP NAVIGATION BAR ─────────────────────────────────────── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 200,
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(18px)',
        borderBottom: '1px solid #e2e8f0',
        boxShadow: '0 1px 12px rgba(0,0,0,0.06)',
        padding: '0 2rem', height: '68px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/hospital_logo.png" alt="Logo" style={{ height: '40px', borderRadius: '10px' }} onError={e => e.target.style.display = 'none'} />
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#0f172a', letterSpacing: '-0.02em' }}>MedCare HMS</div>
            <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600 }}>Hospital Management System</div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          {NAV_LINKS.map(link => (
            <button key={link.label} onClick={() => scrollTo(link.href)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '0.5rem 0.9rem', borderRadius: '8px',
              fontWeight: 700, fontSize: '0.9rem', color: '#475569',
              transition: 'all 0.15s ease',
            }}
            onMouseOver={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#475569'; }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button onClick={() => navigate('/login')} style={{
            background: 'none', border: '2px solid #2563eb', color: '#2563eb',
            fontWeight: 800, padding: '0.55rem 1.25rem', borderRadius: '10px',
            cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.2s'
          }}
          onMouseOver={e => { e.currentTarget.style.background = '#eff6ff'; }}
          onMouseOut={e => { e.currentTarget.style.background = 'none'; }}
          >
            Sign In
          </button>
          <button onClick={() => navigate('/login')} style={{
            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
            border: 'none', color: 'white', fontWeight: 800,
            padding: '0.6rem 1.35rem', borderRadius: '10px',
            cursor: 'pointer', fontSize: '0.9rem',
            boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)', transition: 'all 0.2s'
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
          onMouseOut={e => e.currentTarget.style.transform = 'none'}
          >
            Get Started Free
          </button>
          {/* Mobile menu toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ── HERO SECTION ───────────────────────────────────────────── */}
      <section id="hero" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', maxWidth: '1280px', margin: '0 auto', padding: '5rem 2rem 3rem' }}>
        {/* Hero Text */}
        <div className="anim-fade-up" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.5rem' }}>
          <div className="anim-badge" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: '#eff6ff', color: '#2563eb', fontWeight: 800,
            fontSize: '0.78rem', padding: '0.4rem 1rem', borderRadius: '20px',
            border: '1px solid #bfdbfe', width: 'fit-content', letterSpacing: '0.04em'
          }}>
            <Zap size={14} /> NEXT-GEN HOSPITAL PLATFORM
          </div>

          <h1 className="anim-hero-text" style={{ fontSize: '3.2rem', fontWeight: 900, lineHeight: 1.12, letterSpacing: '-0.03em', color: '#0f172a' }}>
            Modern Hospital<br />
            <span style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Management
            </span>{' '}
            System
          </h1>

          <p style={{ fontSize: '1.1rem', color: '#64748b', lineHeight: 1.65, maxWidth: '480px' }}>
            Digitize your entire hospital operations — from patient intake to billing,
            doctor consultations to lab reports — in one unified, role-based platform.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary hover-lift" onClick={() => navigate('/login')} style={{
              background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
              color: 'white', fontWeight: 800, fontSize: '1rem',
              padding: '0.85rem 2rem', borderRadius: '12px', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
              boxShadow: '0 8px 24px rgba(37,99,235,0.35)'
            }}>
              Access Patient Portal <ChevronRight size={18} />
            </button>
            <button className="btn btn-secondary hover-lift" onClick={() => scrollTo('#features')} style={{
              background: 'white', border: '2px solid #e2e8f0',
              color: '#334155', fontWeight: 800, fontSize: '1rem',
              padding: '0.85rem 2rem', borderRadius: '12px',
              cursor: 'pointer'
            }}>
              Explore Features
            </button>
          </div>

          {/* Social Proof */}
          <div style={{ display: 'flex', gap: '1.5rem', paddingTop: '0.5rem', borderTop: '1px solid #e2e8f0', marginTop: '0.5rem' }}>
            {STATS.map((s, idx) => (
              <div key={s.label} className={`anim-scale-in delay-${idx + 1}`}>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#2563eb', letterSpacing: '-0.02em' }}>{s.value}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3D Scene */}
        <div className="anim-scale-in delay-2">
          <Interactive3DScene height={440} label="Interactive 3D Hospital Model — Drag to Rotate" />
        </div>
      </section>

      {/* ── FEATURES SECTION ───────────────────────────────────────── */}
      <section id="features" style={{ background: 'white', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#f3e8ff', color: '#7c3aed', fontWeight: 800, fontSize: '0.78rem', padding: '0.35rem 1rem', borderRadius: '20px', marginBottom: '1rem' }}>
              <Star size={14} /> PLATFORM CAPABILITIES
            </div>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>Everything you need to run a<br /><span style={{ color: '#2563eb' }}>modern hospital</span></h2>
            <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '560px', margin: '0 auto' }}>Comprehensive tools for every role — built for speed, compliance, and real-world hospital operations.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{
                background: '#f8fafc', borderRadius: '16px', padding: '1.75rem',
                border: '1px solid #e2e8f0', transition: 'all 0.25s ease', cursor: 'default'
              }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 32px -8px rgba(15,23,42,0.1)'; e.currentTarget.style.borderColor = f.color; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
              >
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: f.bg, color: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.1rem' }}>
                  {f.icon}
                </div>
                <h3 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>{f.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.55 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEPARTMENTS SECTION ────────────────────────────────────── */}
      <section id="departments" style={{ padding: '5rem 2rem', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#ecfdf5', color: '#059669', fontWeight: 800, fontSize: '0.78rem', padding: '0.35rem 1rem', borderRadius: '20px', marginBottom: '1rem' }}>
              <Building2 size={14} /> MEDICAL DEPARTMENTS
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, letterSpacing: '-0.03em' }}>Our Hospital Departments</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
            {DEPARTMENTS.map((dept, i) => (
              <div key={i} style={{
                background: 'white', borderRadius: '14px', padding: '1.5rem',
                border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.1rem',
                transition: 'all 0.2s ease', cursor: 'pointer'
              }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(15,23,42,0.08)'; e.currentTarget.style.borderColor = '#2563eb'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
              >
                <div style={{ fontSize: '2.2rem' }}>{dept.icon}</div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: '0.2rem' }}>{dept.name}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{dept.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT / DEMO SECTION ───────────────────────────────────── */}
      <section id="about" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div style={{ color: 'white' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(96,165,250,0.2)', color: '#93c5fd', fontWeight: 800, fontSize: '0.78rem', padding: '0.35rem 1rem', borderRadius: '20px', marginBottom: '1.5rem' }}>
              <Award size={14} /> ABOUT MEDCARE HMS
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '1.25rem' }}>
              Built for modern<br />hospitals & clinics
            </h2>
            <p style={{ color: '#94a3b8', lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '1rem' }}>
              MedCare HMS is a full-stack, role-based hospital operations platform designed to
              digitize patient management, automate billing, and enable seamless doctor-patient
              consultation workflows — all in one unified system.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
              {[['FastAPI Backend', 'Python 3.13 + SQLite'], ['React Frontend', 'Vite + Lucide Icons'], ['JWT Auth', 'Role-based Portals'], ['Three.js 3D', 'Interactive UI']].map(([t, s]) => (
                <div key={t} style={{ background: 'rgba(255,255,255,0.07)', borderRadius: '10px', padding: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ color: 'white', fontWeight: 800, fontSize: '0.9rem' }}>{t}</div>
                  <div style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '0.15rem' }}>{s}</div>
                </div>
              ))}
            </div>
            <button onClick={() => navigate('/login')} style={{
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              color: 'white', fontWeight: 800, fontSize: '1rem',
              padding: '0.85rem 2rem', borderRadius: '12px', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
              boxShadow: '0 8px 24px rgba(37,99,235,0.35)'
            }}>
              Try Demo Portal <ChevronRight size={18} />
            </button>
          </div>
          <div>
            <Interactive3DScene height={380} label="Tech Stack 3D Visualization" />
          </div>
        </div>
      </section>

      {/* ── CONTACT / QUICK LOGIN ──────────────────────────────────── */}
      <section id="contact" style={{ padding: '5rem 2rem', background: 'white' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#fef3c7', color: '#d97706', fontWeight: 800, fontSize: '0.78rem', padding: '0.35rem 1rem', borderRadius: '20px', marginBottom: '1.25rem' }}>
            <Phone size={14} /> QUICK ACCESS
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>Ready to get started?</h2>
          <p style={{ color: '#64748b', marginBottom: '2.5rem', fontSize: '1rem' }}>
            Use any of the demo credentials below to instantly access each role portal and explore the full system.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { role: 'Admin', email: 'admin@hospital.com', password: 'admin123', color: '#ef4444', bg: '#fef2f2', icon: '🛡️' },
              { role: 'Doctor', email: 'dr.sarah@hospital.com', password: 'doctor123', color: '#2563eb', bg: '#eff6ff', icon: '🩺' },
              { role: 'Receptionist', email: 'staff@hospital.com', password: 'staff123', color: '#059669', bg: '#ecfdf5', icon: '📋' },
              { role: 'Patient', email: 'patient@hospital.com', password: 'patient123', color: '#7c3aed', bg: '#f3e8ff', icon: '👤' },
            ].map(demo => (
              <div key={demo.role} style={{ background: demo.bg, borderRadius: '14px', padding: '1.25rem 1.5rem', border: `1px solid ${demo.color}30`, textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.3rem' }}>{demo.icon}</span>
                  <span style={{ fontWeight: 800, fontSize: '1rem', color: demo.color }}>{demo.role} Portal</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#475569', fontFamily: 'monospace' }}>
                  <div>Email: {demo.email}</div>
                  <div>Pass: {demo.password}</div>
                </div>
                <button onClick={() => navigate('/login')} style={{
                  marginTop: '0.75rem', background: demo.color, color: 'white',
                  border: 'none', borderRadius: '8px', padding: '0.45rem 1rem',
                  fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', width: '100%'
                }}>
                  Access {demo.role} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer style={{ background: '#0f172a', padding: '2rem', textAlign: 'center' }}>
        <div style={{ color: '#64748b', fontSize: '0.85rem' }}>
          © 2025 MedCare Hospital Management System. Built with FastAPI + React + Three.js.
        </div>
      </footer>
    </div>
  );
};

import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Heart, PhoneCall, Award, ArrowRight, Sparkles, AlertTriangle, CheckCircle2, X } from 'lucide-react';

export const HospitalAds = ({ onBookClick }) => {
  const [activeAd, setActiveAd] = useState(0);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [dispatchStatus, setDispatchStatus] = useState('');
  const { user, login } = useContext(AuthContext);

  const ads = [
    {
      id: 1,
      title: 'Free Cardiac Health Screening Camp',
      badge: 'SPECIAL PROMOTION • 20% OFF',
      bgGradient: 'linear-gradient(135deg, rgba(15,23,42,0.9) 0%, rgba(30,58,138,0.9) 50%, rgba(37,99,235,0.85) 100%)',
      icon: <Heart size={26} color="#f43f5e" />,
      description: 'ECG, Lipid Profile & Senior Specialist Consultation included. Book now to save your spot.',
      cta: 'Book Checkup Now',
      actionType: 'book',
      tag: 'Limited Seats Available',
    },
    {
      id: 2,
      title: '24/7 Trauma & Emergency Helpline',
      badge: 'CRITICAL CARE • INSTANT RESPONSE',
      bgGradient: 'linear-gradient(135deg, rgba(6,78,59,0.9) 0%, rgba(6,95,70,0.9) 50%, rgba(5,150,105,0.85) 100%)',
      icon: <PhoneCall size={26} color="#34d399" />,
      description: 'State-of-the-art ICU ambulances & trauma specialists on standby 24/7. Call 1800-MEDCARE.',
      cta: 'Call Emergency Helpline',
      actionType: 'helpline',
      tag: 'Toll-Free: 1800-MEDCARE',
    },
    {
      id: 3,
      title: 'Pediatric Wellness & Vaccination Drive',
      badge: 'CHILD HEALTH CARE',
      bgGradient: 'linear-gradient(135deg, rgba(59,7,100,0.9) 0%, rgba(91,33,182,0.9) 50%, rgba(124,58,237,0.85) 100%)',
      icon: <Award size={26} color="#c084fc" />,
      description: 'Growth tracking, developmental screening & routine immunizations by top pediatric doctors.',
      cta: 'Schedule Child Visit',
      actionType: 'pediatrics',
      tag: 'Walk-ins Welcome',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActiveAd(p => (p + 1) % ads.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const current = ads[activeAd];

  const handleCtaClick = async (ad) => {
    if (ad.actionType === 'helpline') {
      setShowEmergencyModal(true);
      setDispatchStatus('');
    } else if (onBookClick) {
      onBookClick(ad.actionType === 'pediatrics' ? 'pediatrics' : 'cardiology');
    }
  };

  const handleDispatch = () => {
    setDispatchStatus('dispatching');
    setTimeout(() => setDispatchStatus('dispatched'), 1600);
  };

  return (
    <>
      <div style={{
        background: current.bgGradient,
        borderRadius: '16px',
        padding: '1.5rem 2rem',
        color: 'white',
        marginBottom: '1.5rem',
        boxShadow: '0 20px 40px -8px rgba(15,23,42,0.35)',
        border: '1px solid rgba(255,255,255,0.12)',
        backdropFilter: 'blur(16px)',
        transition: 'background 0.6s ease',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)',
              padding: '0.3rem 0.85rem', borderRadius: '20px',
              fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.06em', marginBottom: '0.85rem',
              border: '1px solid rgba(255,255,255,0.2)',
            }}>
              <Sparkles size={13} color="#fef08a" /> {current.badge}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.15)', padding: '0.55rem', borderRadius: '12px', display: 'flex', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                {current.icon}
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>{current.title}</h3>
            </div>

            <p style={{ opacity: 0.9, fontSize: '0.9rem', lineHeight: 1.55, marginBottom: '1.25rem' }}>
              {current.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleCtaClick(current)}
                style={{
                  background: 'white', color: '#0f172a', fontWeight: 800,
                  padding: '0.65rem 1.35rem', borderRadius: '10px', border: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  cursor: 'pointer', fontSize: '0.9rem',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.25)', transition: 'all 0.2s ease',
                }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 28px rgba(0,0,0,0.3)'; }}
                onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.25)'; }}
              >
                {current.cta} <ArrowRight size={15} />
              </button>
              <span style={{ fontSize: '0.73rem', opacity: 0.85, fontWeight: 700, background: 'rgba(0,0,0,0.2)', padding: '0.3rem 0.75rem', borderRadius: '6px' }}>
                {current.tag}
              </span>
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div style={{ display: 'flex', gap: '0.4rem', marginTop: '1.25rem', justifyContent: 'center' }}>
          {ads.map((ad, idx) => (
            <div key={ad.id} onClick={() => setActiveAd(idx)} style={{
              width: idx === activeAd ? '28px' : '8px', height: '8px', borderRadius: '4px',
              background: idx === activeAd ? 'white' : 'rgba(255,255,255,0.3)', cursor: 'pointer', transition: 'all 0.3s',
            }} />
          ))}
        </div>
      </div>

      {/* Emergency Modal */}
      {showEmergencyModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '500px', borderTop: '4px solid #ef4444' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertTriangle size={22} color="#ef4444" />
                <h3 className="modal-title" style={{ color: '#ef4444' }}>24/7 Emergency & Trauma Hotline</h3>
              </div>
              <button className="close-btn" onClick={() => setShowEmergencyModal(false)}><X size={18} /></button>
            </div>

            <div style={{ background: '#fef2f2', padding: '1.1rem', borderRadius: '10px', marginBottom: '1.1rem', border: '1px solid #fecaca' }}>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#991b1b', marginBottom: '0.2rem' }}>
                📞 Hotline: 1800-MEDCARE (1800-633-2273)
              </div>
              <p style={{ fontSize: '0.85rem', color: '#7f1d1d' }}>Immediate 24/7 Medical Response • Trauma Specialist Standby • Critical ICU Transport</p>
            </div>

            {dispatchStatus === 'dispatched' ? (
              <div className="alert alert-success" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={22} color="#16a34a" />
                <div>
                  <div style={{ fontWeight: 800 }}>ICU Ambulance Dispatched!</div>
                  <div style={{ fontSize: '0.8rem' }}>Unit #AMB-402 en route. ETA: 7 minutes.</div>
                </div>
              </div>
            ) : (
              <button
                className="btn btn-danger"
                style={{ width: '100%', fontWeight: 800, fontSize: '1rem' }}
                onClick={handleDispatch}
                disabled={dispatchStatus === 'dispatching'}
              >
                🚑 {dispatchStatus === 'dispatching' ? 'Locating & Dispatching Unit...' : 'Dispatch Emergency Ambulance Now'}
              </button>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
              <button className="btn btn-secondary" onClick={() => setShowEmergencyModal(false)}>Close Window</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

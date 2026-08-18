import React, { useRef } from 'react';

/**
 * TiltCard — wraps any content and applies a real CSS 3D perspective tilt
 * based on the mouse position within the card. Works with any child elements.
 */
export const TiltCard = ({ children, style = {}, className = '', intensity = 12 }) => {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -intensity;
    const rotY = ((x - cx) / cx) * intensity;

    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.04, 1.04, 1.04)`;
    card.style.transition = 'transform 0.08s ease-out';
    card.style.boxShadow = `0 20px 40px -8px rgba(37, 99, 235, 0.3), ${-rotY * 1.2}px ${rotX * 1.2}px 20px rgba(96, 165, 250, 0.15)`;

    // Shine overlay position
    if (glowRef.current) {
      const gX = (x / rect.width) * 100;
      const gY = (y / rect.height) * 100;
      glowRef.current.style.background = `radial-gradient(circle at ${gX}% ${gY}%, rgba(255,255,255,0.18) 0%, transparent 65%)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    card.style.transition = 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.45s ease';
    card.style.boxShadow = '';
    if (glowRef.current) glowRef.current.style.background = 'transparent';
  };

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        willChange: 'transform',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {/* Shine overlay */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute', inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          zIndex: 2,
          transition: 'background 0.1s ease',
        }}
      />
      {children}
    </div>
  );
};

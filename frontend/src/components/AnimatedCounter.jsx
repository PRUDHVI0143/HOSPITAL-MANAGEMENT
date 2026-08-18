import React, { useState, useEffect, useRef } from 'react';

/**
 * AnimatedCounter — counts up from 0 to `value` with easing
 * Supports integer and currency prefixed values (e.g. "$120")
 */
export const AnimatedCounter = ({ value = 0, prefix = '', suffix = '', duration = 1400 }) => {
  const [display, setDisplay] = useState(0);
  const startRef = useRef(null);
  const frameRef = useRef(null);
  const numericValue = parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0;
  const extractedPrefix = prefix || (String(value).match(/^[^0-9]*/) || [''])[0];

  useEffect(() => {
    startRef.current = null;
    const animate = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * numericValue));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [numericValue, duration]);

  return <>{extractedPrefix}{display.toLocaleString()}{suffix}</>;
};

'use client';

import { useEffect, useState } from 'react';

// Time left until midnight, as HH:MM:SS.
function left() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const s = Math.max(0, Math.floor((midnight - now) / 1000));
  const p = (x) => String(x).padStart(2, '0');
  return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
}

export default function Countdown() {
  // Start empty so the server and browser render the same text, then tick in the browser.
  const [t, setT] = useState('--:--:--');
  useEffect(() => {
    setT(left());
    const id = setInterval(() => setT(left()), 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{t}</span>;
}

'use client';

import { ViewTransition, useEffect, useRef, useState } from 'react';

// Wraps a page so it fades and rises in when you navigate to it (React view transitions).
// Put it inside each page, not the layout: layouts persist, so enter/exit would never fire.
export function Page({ children }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="pg">{children}</div>
    </ViewTransition>
  );
}

// Fades and lifts its content in the first time it scrolls into view.
export function Reveal({ children, as: Tag = 'div', className = '', delay = 0, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`rv ${on ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

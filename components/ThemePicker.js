'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useStore } from './StoreProvider';
import { THEMES } from '@/lib/data';

function Swatches({ onPick }) {
  const { S, update, toast } = useStore();
  const pick = (k, label) => {
    update((s) => { s.theme = k; });
    toast(`${label} theme on`);
    onPick?.();
  };
  return (
    <div className="swatches" role="radiogroup" aria-label="Colour theme">
      {THEMES.map(([k, label, c]) => (
        <button key={k} role="radio" aria-checked={S.theme === k} className={S.theme === k ? 'on' : ''}
          onClick={() => pick(k, label)} title={label}>
          <i style={{ background: c }} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

// Inline row of swatches (footer), or a palette button with a popover (header).
export default function ThemePicker({ popover }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  if (!popover) return <Swatches />;
  return (
    <div className="tp" ref={ref}>
      <button className="ib" onClick={() => setOpen((o) => !o)} aria-label="Colour theme" aria-expanded={open}>
        <Icon name="palette" />
      </button>
      <div className={'tp-pop' + (open ? ' on' : '')}>
        <p className="small">Theme</p>
        <Swatches onPick={() => setOpen(false)} />
      </div>
    </div>
  );
}

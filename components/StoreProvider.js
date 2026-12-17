'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { byId, THEMES } from '@/lib/data';

const KEY = 'aurelle-next-v1';

export const freshAnalytics = () => ({
  visits: 0, pviews: 0, adds: 0, checkouts: 0, orders: 0, revenue: 0, signups: 0, src: {}, prod: {}, codes: {},
});

const fresh = () => ({
  cart: [], fav: [], code: '', sub: false, src: 'Instagram', ship: 'std', form: {}, order: null,
  an: freshAnalytics(), mode: 'all', q: '', cat: 'All', sort: 'pop', tab: 'all', theme: 'sand', sel: {},
});

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export default function StoreProvider({ children }) {
  const [S, setS] = useState(fresh);
  const [ready, setReady] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastOn, setToastOn] = useState(false);
  const seen = useRef({}); // funnel steps already counted this visit
  const toastTimer = useRef();

  // Change state with a mutating function on a copy.
  const update = useCallback((fn) => {
    setS((prev) => {
      const next = structuredClone(prev);
      fn(next);
      return next;
    });
  }, []);

  const toast = useCallback((m) => {
    setToastMsg(m);
    setToastOn(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastOn(false), 1800);
  }, []);

  // Count a funnel step once per visit; product views are also counted per product.
  const track = useCallback((k, extra) => {
    const first = !seen.current[k];
    seen.current[k] = true;
    update((s) => {
      if (k === 'pviews' && extra) s.an.prod[extra] = (s.an.prod[extra] || 0) + 1;
      if (!first) return;
      s.an[k] = (s.an[k] || 0) + 1;
      if (k === 'visits') s.an.src[s.src] = (s.an.src[s.src] || 0) + 1;
    });
  }, [update]);

  const resetFunnel = useCallback(() => {
    for (const k in seen.current) if (k !== 'visits') delete seen.current[k];
  }, []);

  const addCart = useCallback((id, s = 0, q = 1) => {
    update((st) => {
      const line = st.cart.find((x) => x.id === id && x.s === s);
      if (line) line.q += q;
      else st.cart.push({ id, s, q });
    });
    track('adds');
    toast(`Added ${byId(id)?.name} to your bag`);
  }, [update, track, toast]);

  const toggleFav = useCallback((id) => {
    update((s) => {
      const i = s.fav.indexOf(id);
      if (i < 0) s.fav.push(id);
      else s.fav.splice(i, 1);
    });
  }, [update]);

  const copy = useCallback((text) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Copied ' + text), () => toast('Code: ' + text));
    else toast('Code: ' + text);
  }, [toast]);

  // Load saved state once, then count this visit.
  useEffect(() => {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
    if (saved) {
      const base = fresh();
      setS({ ...base, ...saved, an: { ...base.an, ...(saved.an || {}) } });
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) track('visits');
  }, [ready, track]);

  // Apply the colour theme to the page, and tint the tab icon to match.
  useEffect(() => {
    if (!ready) return;
    const theme = S.theme || 'sand';
    document.documentElement.dataset.theme = theme;
    const colour = (THEMES.find(([k]) => k === theme) || THEMES[0])[2];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="${colour}"/><g fill="#fff" transform="translate(32 32) scale(1.9) translate(-12 -12)"><circle cx="8" cy="8" r="4.6"/><circle cx="16" cy="8" r="4.6"/><circle cx="8" cy="16" r="4.6"/><circle cx="16" cy="16" r="4.6"/></g></svg>`;
    // Our own link goes last in <head>, so the browser uses it over the default icon.
    let link = document.getElementById('theme-icon');
    if (!link) {
      link = document.createElement('link');
      link.id = 'theme-icon';
      link.rel = 'icon';
      link.type = 'image/svg+xml';
    }
    link.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
    document.head.appendChild(link);
  }, [S.theme, ready]);

  // Save on every change.
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  }, [S, ready]);

  const value = { S, ready, update, track, toast, toastMsg, toastOn, addCart, toggleFav, copy, resetFunnel, seen };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

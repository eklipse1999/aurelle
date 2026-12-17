'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import Header from './Header';
import Countdown from './Countdown';
import ThemePicker from './ThemePicker';
import { useStore } from './StoreProvider';
import { totals } from '@/lib/data';

const TABS = [
  ['/', 'Home', 'home'],
  ['/shop', 'Shop', 'shop'],
  ['/bag', 'Bag', 'bag'],
  ['/insights', 'Insights', 'chart'],
];

function activeTab(path) {
  if (path.startsWith('/product')) return '/shop';
  if (path.startsWith('/checkout') || path.startsWith('/order')) return '/bag';
  return path;
}

export default function Shell({ children }) {
  const { S, ready, toastMsg, toastOn } = useStore();
  const path = usePathname();
  const n = totals(S).n;
  const on = activeTab(path);
  const home = path === '/';
  // Store pages render on the server too, so search engines get the full content in the HTML.
  // Personal pages (bag, checkout, order, insights) wait for the saved cart to load first.
  const pub = home || path === '/shop' || path === '/credits' || path.startsWith('/product/');
  const show = ready || pub;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path]);

  // Give the sticky header a soft glass background once the page scrolls.
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <>
      <div className="promo">
        <span>Code <b>GLOW15</b> takes 15% off today</span>
        <span className="t">Ends in <Countdown /></span>
      </div>

      {!home && <div className={'hdr-bar' + (scrolled ? ' scrolled' : '')}><div className="wrap"><Header /></div></div>}

      <main className={home ? 'wrap home' : 'wrap'}>{show ? children : null}</main>

      {show && (
        <footer className="foot">
          <div className="wrap foot-in">
            <div className="foot-brand">
              <div className="brand"><span className="mark"><Icon name="mark" /></span><span>Aurelle</span></div>
              <p>Gentle, hard-working beauty for every day.</p>
            </div>
            <div className="foot-col">
              <h4>Shop</h4>
              <Link href="/shop">All products</Link>
              <Link href="/bag">Your bag</Link>
              <Link href="/checkout">Checkout</Link>
            </div>
            <div className="foot-col">
              <h4>About</h4>
              <Link href="/insights">Marketing insights</Link>
              <Link href="/credits">Photo credits</Link>
            </div>
            <div className="foot-col">
              <h4>Theme</h4>
              <ThemePicker />
            </div>
          </div>
          <div className="wrap foot-base">
            <span>© {new Date().getFullYear()} Aurelle Beauty. All rights reserved.</span>
            <span>Use GLOW15 for 15% off your first order</span>
          </div>
        </footer>
      )}

      <nav className="tabbar" aria-label="Tabs">
        <div>
          {TABS.map(([href, label, icon]) => (
            <Link key={href} href={href} className={on === href ? 'on' : ''} aria-current={on === href ? 'page' : undefined}>
              <Icon name={icon} />
              <span>{label}</span>
              {href === '/bag' && n > 0 && <span className="badge pop" key={n}>{n}</span>}
            </Link>
          ))}
        </div>
      </nav>

      <p className={'toast' + (toastOn ? ' on' : '')} role="status" aria-live="polite">{toastMsg}</p>
    </>
  );
}

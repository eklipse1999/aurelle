'use client';

import { Page } from '@/components/Motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import TopBar from '@/components/TopBar';
import { useStore } from '@/components/StoreProvider';
import { EXPRESS, FREE, SHIPF, money, totals } from '@/lib/data';

const FIELDS = [
  ['email', 'Email', 'email', 'email'],
  ['name', 'Full name', 'text', 'name'],
  ['addr', 'Address', 'text', 'street-address'],
];

export default function Checkout() {
  const { S, update, track, resetFunnel } = useStore();
  const router = useRouter();
  const T = totals(S);
  const f = S.form;

  useEffect(() => {
    if (S.cart.length) track('checkouts');
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!S.cart.length) {
    return (
      <div className="empty">
        <p style={{ fontSize: 18, color: 'var(--ink)', marginBottom: 6 }}>Your bag is empty</p><br />
        <Link className="pill" href="/shop">Start shopping</Link>
      </div>
    );
  }

  const set = (k, v) => update((s) => { s.form[k] = v; });

  const place = (e) => {
    e.preventDefault();
    const first = (f.name || 'friend').split(' ')[0];
    const order = {
      id: 'AU-' + (1000 + Math.floor(Math.random() * 9000)),
      name: f.name || 'friend',
      email: f.email || '',
      n: T.n,
      tot: T.tot,
      code: S.code,
      ref: 'FRIEND-' + first.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6) + Math.floor(10 + Math.random() * 90),
    };
    update((s) => {
      s.an.orders++;
      s.an.revenue += T.tot;
      if (s.code) s.an.codes[s.code] = (s.an.codes[s.code] || 0) + 1;
      if (f.optin && !s.sub) { s.sub = true; s.an.signups++; }
      s.order = order;
      s.cart = [];
      s.code = '';
      s.form = {};
      s.ship = 'std';
    });
    resetFunnel();
    router.push('/order');
  };

  const stdFree = T.sub >= FREE || S.code === 'FREESHIP';

  return (
    <Page>
      <TopBar title="Checkout" sub="Almost there. Pick a delivery option and place your order." />
      <form className="split" onSubmit={place}>
        <div className="stack">
        {FIELDS.map(([k, label, type, ac]) => (
          <label className="f" key={k}>{label}
            <input type={type} required autoComplete={ac} value={f[k] || ''} onChange={(e) => set(k, e.target.value)} />
          </label>
        ))}
        <div className="two">
          <label className="f">City<input required autoComplete="address-level2" value={f.city || ''} onChange={(e) => set('city', e.target.value)} /></label>
          <label className="f">Postcode<input required autoComplete="postal-code" value={f.zip || ''} onChange={(e) => set('zip', e.target.value)} /></label>
        </div>

        <p className="small" style={{ marginTop: 6 }}>Delivery</p>
        <label className="opt">
          <input type="radio" name="ship" checked={S.ship !== 'exp'} onChange={() => update((s) => { s.ship = 'std'; })} />
          <span>Standard, 3 to 5 days</span><b>{stdFree ? 'Free' : money(SHIPF)}</b>
        </label>
        <label className="opt">
          <input type="radio" name="ship" checked={S.ship === 'exp'} onChange={() => update((s) => { s.ship = 'exp'; })} />
          <span>Express, next day</span><b>{money(EXPRESS)}</b>
        </label>

        <label className="ck">
          <input type="checkbox" checked={!!f.optin} onChange={(e) => set('optin', e.target.checked)} />
          <span>Email me new drops and members-only offers. You can unsubscribe at any time.</span>
        </label>
        <p className="note">No payment is taken online. Your details stay in this browser.</p>
        </div>

        <div className="side-col">
        <div className="sum">
          <div><span>Items ({T.n})</span><span>{money(T.sub)}</span></div>
          {T.disc > 0 && <div className="save"><span>{S.code}</span><span>−{money(T.disc)}</span></div>}
          <div><span>Shipping</span><span>{T.ship ? money(T.ship) : 'Free'}</span></div>
          <div className="tot"><span>Total</span><span>{money(T.tot)}</span></div>
        </div>
        <button className="pill wide" style={{ marginTop: 14 }}>Place order · {money(T.tot)}</button>
        </div>
      </form>
    </Page>
  );
}

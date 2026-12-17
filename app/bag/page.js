'use client';

import { Page } from '@/components/Motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { useStore } from '@/components/StoreProvider';
import { CODES, FREE, byId, img, money, priceOf, totals } from '@/lib/data';

export default function Bag() {
  const { S, update, toast } = useStore();
  const [code, setCode] = useState(S.code);
  const [error, setError] = useState('');
  const T = totals(S);

  if (!S.cart.length) {
    return (
      <>
        <TopBar title="Your bag" />
        <div className="empty">
          <p style={{ fontSize: 18, color: 'var(--ink)', marginBottom: 6 }}>Your bag is empty</p>
          <p>Find something you will love.</p><br />
          <Link className="pill" href="/shop">Start shopping</Link>
        </div>
      </>
    );
  }

  const c = CODES[S.code];
  const freeShip = c && c.t === 'ship';
  const need = Math.max(0, FREE - T.sub);
  const pct = freeShip ? 100 : Math.min(100, (T.sub / FREE) * 100);

  const changeQty = (i, d) => update((s) => {
    s.cart[i].q += d;
    if (s.cart[i].q < 1) s.cart.splice(i, 1);
  });

  const apply = (e) => {
    e.preventDefault();
    const v = code.trim().toUpperCase();
    setError('');
    if (!v) { update((s) => { s.code = ''; }); return; }
    if (CODES[v]) {
      update((s) => { s.code = v; });
      setCode(v);
      toast(CODES[v].d + ' applied');
    } else {
      setError(`${v} is not a valid code`);
    }
  };

  return (
    <Page>
      <TopBar title="Your bag" sub={`${T.n} item${T.n === 1 ? '' : 's'}`} />
      <div className="split">
      <div>
      <div className="list bagl">
        {S.cart.map((l, i) => {
          const p = byId(l.id);
          if (!p) return null;
          return (
            <div className="mini" key={l.id + l.s}>
              <Link className="im" href={`/product/${p.id}`} aria-label={p.name}><Image src={img(p.id)} alt={p.alt} fill sizes="74px" /></Link>
              <div className="tx">
                <h4>{p.name}</h4>
                <span className="small">{p.sizes[l.s]}</span>
                <div className="row" style={{ justifyContent: 'space-between', marginTop: 6 }}>
                  <b>{money(priceOf(p, l.s) * l.q)}</b>
                  <div className="qty">
                    <button onClick={() => changeQty(i, -1)} aria-label="Less"><Icon name="minus" /></button>
                    <span>{l.q}</span>
                    <button onClick={() => changeQty(i, 1)} aria-label="More"><Icon name="plus" /></button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      </div>
      <div className="side-col">
      <div className="ship">
        {need > 0 && !freeShip ? <>Add <b>{money(need)}</b> more for free shipping</> : <b>You have free shipping</b>}
        <div className="track"><i style={{ width: pct + '%' }} /></div>
      </div>

      <form className="cin" onSubmit={apply}>
        <input placeholder="Discount code" aria-label="Discount code" autoComplete="off"
          value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="pill">{S.code ? 'Change' : 'Apply'}</button>
      </form>
      {error ? (
        <p className="msg no">{error}</p>
      ) : c ? (
        <p className="msg ok">
          {S.code} applied: {c.d}.{' '}
          <button className="linkbtn" onClick={() => { update((s) => { s.code = ''; }); setCode(''); }}>Remove</button>
        </p>
      ) : (
        <p className="msg small">Try GLOW15, WELCOME10 or FREESHIP</p>
      )}

      <div className="sum">
        <div><span>Subtotal</span><span>{money(T.sub)}</span></div>
        {T.disc > 0 && <div className="save"><span>Discount</span><span>−{money(T.disc)}</span></div>}
        <div><span>Shipping</span><span>{T.ship ? money(T.ship) : 'Free'}</span></div>
        <div className="tot"><span>Total</span><span>{money(T.tot)}</span></div>
      </div>
      <Link className="pill wide" href="/checkout" style={{ marginTop: 14 }}>Checkout</Link>
      </div>
      </div>
    </Page>
  );
}

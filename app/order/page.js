'use client';

import { Page } from '@/components/Motion';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useStore } from '@/components/StoreProvider';
import { money } from '@/lib/data';

export default function Order() {
  const { S, copy } = useStore();
  const o = S.order;

  if (!o) {
    return (
      <div className="empty">
        <p>No order yet.</p><br />
        <Link className="pill" href="/shop">Start shopping</Link>
      </div>
    );
  }

  return (
    <Page>
    <div className="done">
      <div className="ok"><Icon name="check" /></div>
      <h2 className="pg">Thank you, {o.name.split(' ')[0]}</h2>
      <p style={{ color: 'var(--mute)' }}>Order {o.id} is confirmed. A receipt would go to {o.email} in a real store.</p>
      <div className="sum" style={{ textAlign: 'left' }}>
        <div><span>Items</span><span>{o.n}</span></div>
        {o.code && <div className="save"><span>Code used</span><span>{o.code}</span></div>}
        <div className="tot"><span>Paid</span><span>{money(o.tot)}</span></div>
      </div>
      <section className="news" style={{ textAlign: 'left' }}>
        <h3>Give 15%, get 15%</h3>
        <p>Share your code with a friend. They save 15% on their first order and you get 15% off your next one.</p>
        <div className="code">
          <b>{o.ref}</b>
          <button className="pill lt" style={{ height: 40 }} onClick={() => copy(o.ref)}>Copy</button>
        </div>
      </section>
      <Link className="pill ghost" href="/" style={{ marginTop: 18 }}>Keep shopping</Link>
    </div>
    </Page>
  );
}

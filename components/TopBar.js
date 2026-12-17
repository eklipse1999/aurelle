'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from './Icon';
import { useStore } from './StoreProvider';
import { totals } from '@/lib/data';

// Mobile: back button, centred title, one action on the right (like the Details and Search screens).
// Desktop: a large page title instead (heading, if given, replaces the short title there).
export default function TopBar({ title, heading, back = true, right, sub }) {
  const router = useRouter();
  const { S } = useStore();
  const n = totals(S).n;

  const goBack = () => (window.history.length > 1 ? router.back() : router.push('/'));

  return (
    <>
      <div className="top">
        {back ? (
          <button className="ib" onClick={goBack} aria-label="Back"><Icon name="back" /></button>
        ) : <span className="ib ghost" aria-hidden="true" />}
        <h2>{title}</h2>
        {right || (
          <Link className="ib" href="/bag" aria-label={`Bag (${n})`}>
            <Icon name="cart" />
            {n > 0 && <span className="badge">{n}</span>}
          </Link>
        )}
      </div>
      <div className="pgt">
        <h1>{heading || title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </>
  );
}

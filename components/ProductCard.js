'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useStore } from './StoreProvider';
import { img, money } from '@/lib/data';

// White product card from the designs: photo, big price, name, size and a black pill.
// morph: the photo grows into the product page photo when you open it (one per product on a page).
export default function ProductCard({ p, className = '', sizes = '(max-width: 900px) 50vw, 300px', morph = false, style }) {
  const { S, addCart, toggleFav } = useStore();
  const fav = S.fav.includes(p.id);
  const [added, setAdded] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const add = () => {
    addCart(p.id, 0, 1);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  const photo = <Image src={img(p.id)} alt={p.alt} fill sizes={sizes} />;

  return (
    <div className={'card ' + className} style={{ '--tone': p.tone, ...style }}>
      <Link href={`/product/${p.id}`} className="im" aria-label={p.name}>
        {morph ? <ViewTransition name={`p-${p.id}`} share="morph" default="none"><div className="im-in">{photo}</div></ViewTransition> : photo}
      </Link>
      {p.tag && <span className="tag">{p.tag}</span>}
      <button className={'fav' + (fav ? ' on' : '')} onClick={() => toggleFav(p.id)} aria-label={`Save ${p.name}`} aria-pressed={fav}>
        <Icon name="heart" filled={fav} />
      </button>
      <span className="price">{money(p.price)}</span>
      <Link href={`/product/${p.id}`} className="nm">{p.name}</Link>
      <div className="ft">
        <span className="sz">{p.sizes[0]}{p.sizes[0].includes('ml') ? '' : ' shade'}</span>
        <button className={'pill xs' + (added ? ' done' : '')} onClick={add} aria-label={`Add ${p.name} to bag`}>
          {added ? <><Icon name="check" /> Added</> : 'Add'}
        </button>
      </div>
    </div>
  );
}

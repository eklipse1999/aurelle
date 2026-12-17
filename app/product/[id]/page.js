'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ViewTransition, useEffect, useState } from 'react';
import { Page } from '@/components/Motion';
import Icon from '@/components/Icon';
import { useStore } from '@/components/StoreProvider';
import { PRODUCTS, byId, img, money, priceOf } from '@/lib/data';

export default function Product() {
  const { id } = useParams();
  const router = useRouter();
  const { S, ready, update, track, addCart, toggleFav } = useStore();
  const [qty, setQty] = useState(1);
  const [more, setMore] = useState(false);
  const p = byId(id);

  useEffect(() => {
    setQty(1);
    setMore(false);
  }, [id]);

  // Count the view once saved data has loaded, so the count is not overwritten.
  useEffect(() => {
    if (ready && p) track('pviews', p.id);
  }, [id, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) {
    return (
      <div className="empty">
        <p>That product could not be found.</p><br />
        <Link className="pill" href="/shop">Back to shop</Link>
      </div>
    );
  }

  const si = S.sel[p.id] || 0;
  const fav = S.fav.includes(p.id);

  // Cross-sell: same category first, then fill up from the rest.
  const pair = PRODUCTS.filter((x) => x.id !== p.id && x.cat === p.cat).slice(0, 2);
  if (pair.length < 2) pair.push(...PRODUCTS.filter((x) => x.id !== p.id && !pair.includes(x)).slice(0, 2 - pair.length));

  const back = () => (window.history.length > 1 ? router.back() : router.push('/shop'));
  const heart = (
    <button className={'ib' + (fav ? ' faved' : '')} onClick={() => toggleFav(p.id)} aria-label={`Save ${p.name}`} aria-pressed={fav}>
      <Icon name="heart" filled={fav} />
    </button>
  );

  return (
    <Page>
    <div className="pd" style={{ '--tone': p.tone }}>
      <div className="pd-glow" aria-hidden="true" />
      <div className="top">
        <button className="ib" onClick={back} aria-label="Back"><Icon name="back" /></button>
        <h2>Details</h2>
        {heart}
      </div>
      <button className="crumb" onClick={back}><Icon name="back" /> Back</button>

      <div className="pd-grid">
        <div className="pd-media">
          <ViewTransition name={`p-${p.id}`} share="morph" default="none">
            <div className="im-in">
              <Image src={img(p.id)} alt={p.alt} fill loading="eager" fetchPriority="high" sizes="(max-width: 900px) 100vw, 640px" />
            </div>
          </ViewTransition>
          <div className="pd-fav">{heart}</div>
        </div>

        <div className="pd-info">
          <div className="meta">
            <div className="tags">
              {p.tag && <span className="tag">{p.tag}</span>}
              <span className="tag">{p.cat}</span>
            </div>
            <div className="stars"><Icon name="star" /><b>{p.rating}</b><span>({p.reviews})</span></div>
          </div>
          <h1>{p.name}</h1>
          <p className={'desc' + (more ? ' open' : '')}>{p.desc}</p>
          <button className="linkbtn" onClick={() => setMore((m) => !m)}>{more ? 'Read less' : 'Read more'}</button>

          <p className="small lbl">{p.sizes[0].includes('ml') ? 'Size' : 'Shade'}</p>
          <div className="seg">
            {p.sizes.map((s, i) => (
              <button key={s} className={i === si ? 'on' : ''} onClick={() => update((st) => { st.sel[p.id] = i; })}>{s}</button>
            ))}
          </div>

          <div className="buy">
            <div className="fp">
              <span className="small">Final price</span>
              <b>{money(priceOf(p, si) * qty)}</b>
            </div>
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Less"><Icon name="minus" /></button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="More"><Icon name="plus" /></button>
            </div>
            <button className="pill cartpill" onClick={() => { addCart(p.id, si, qty); setQty(1); }}>
              Add to Cart <span className="ci"><Icon name="cart" /></span>
            </button>
          </div>

          <div className="sec"><h3>Pairs well with</h3></div>
          <div className="list">
            {pair.map((x) => (
              <div className="mini" key={x.id} style={{ '--tone': x.tone }}>
                <Link className="im" href={`/product/${x.id}`} aria-label={x.name}><Image src={img(x.id)} alt={x.alt} fill sizes="74px" /></Link>
                <div className="tx"><h4>{x.name}</h4><span className="small">{x.sizes[0]} · {money(x.price)}</span></div>
                <button className="pill xs" onClick={() => addCart(x.id, 0, 1)} aria-label={`Add ${x.name}`}>Add</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </Page>
  );
}

'use client';

import Image from 'next/image';
import { useRef } from 'react';
import TopBar from '@/components/TopBar';
import ProductCard from '@/components/ProductCard';
import Icon from '@/components/Icon';
import { Page } from '@/components/Motion';
import { useStore } from '@/components/StoreProvider';
import { CATS, CAT_IMG, PRODUCTS, img } from '@/lib/data';

const TABS = [['all', 'Product'], ['new', 'New'], ['saved', 'Saved']];
const SORTS = [['pop', 'Most popular'], ['rate', 'Top rated'], ['lo', 'Price: low'], ['hi', 'Price: high']];

export default function Shop() {
  const { S, update } = useStore();
  const input = useRef(null);
  const q = S.q.toLowerCase();

  const list = PRODUCTS.filter((p) => {
    if (S.tab === 'new' && !p.tag) return false;
    if (S.tab === 'saved' && !S.fav.includes(p.id)) return false;
    if (S.cat !== 'All' && p.cat !== S.cat) return false;
    return !q || `${p.name} ${p.cat} ${p.desc}`.toLowerCase().includes(q);
  });
  if (S.sort === 'lo') list.sort((a, b) => a.price - b.price);
  else if (S.sort === 'hi') list.sort((a, b) => b.price - a.price);
  else if (S.sort === 'rate') list.sort((a, b) => b.rating - a.rating);
  else list.sort((a, b) => b.reviews - a.reviews);

  const set = (k, v) => update((s) => { s[k] = v; });

  return (
    <Page>
      <TopBar title="Search" heading="Shop skincare, makeup and fragrance" sub="Serums, SPF, lip tint, hair oil, body butter and more."
        right={<button className="ib" onClick={() => input.current?.focus()} aria-label="Search"><Icon name="search" /></button>} />

      <div className="tabs" role="tablist">
        {TABS.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={S.tab === k} className={S.tab === k ? 'on' : ''} onClick={() => set('tab', k)}>
            {label}{k === 'saved' && S.fav.length > 0 ? ` (${S.fav.length})` : ''}
          </button>
        ))}
      </div>

      <label className="search">
        <Icon name="search" />
        <input ref={input} type="search" placeholder="Search serum, lip tint, SPF…" aria-label="Search products"
          value={S.q} onChange={(e) => set('q', e.target.value)} />
      </label>

      <div className="circles sm">
        {CATS.map((c) => (
          <button key={c} className={'circ' + (S.cat === c ? ' on' : '')} onClick={() => set('cat', c)} aria-pressed={S.cat === c}>
            <span className="c">
              {c === 'All' ? <span className="allc"><Icon name="shop" /></span> : <Image src={img(CAT_IMG[c])} alt="" fill sizes="72px" />}
            </span>
            {c}
          </button>
        ))}
      </div>

      <div className="chips">
        {SORTS.map(([k, label]) => (
          <button key={k} className={S.sort === k ? 'on' : ''} onClick={() => set('sort', k)}>{label}</button>
        ))}
        <span className="small count">{list.length} products</span>
      </div>

      {list.length ? (
        <div className="grid stag" key={S.tab + S.cat + S.sort}>{list.map((p, i) => <ProductCard key={p.id} p={p} morph style={{ '--d': `${Math.min(i, 8) * 45}ms` }} />)}</div>
      ) : (
        <p className="empty">{S.tab === 'saved' ? 'Tap the heart on a product to save it here.' : 'Nothing matches that search yet.'}</p>
      )}
    </Page>
  );
}

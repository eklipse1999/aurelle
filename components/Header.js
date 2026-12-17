'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Icon from './Icon';
import ThemePicker from './ThemePicker';
import { useStore } from './StoreProvider';
import { totals } from '@/lib/data';

const LINKS = [
  ['/', 'Beauty Space'],
  ['/shop', 'Shop'],
  ['/insights', 'Insights'],
];

// Desktop header. On the home page it sits inside the hero card (onImage).
export default function Header({ onImage }) {
  const { S, update } = useStore();
  const path = usePathname();
  const router = useRouter();
  const n = totals(S).n;

  const openSaved = () => {
    update((s) => { s.tab = 'saved'; s.cat = 'All'; });
    router.push('/shop');
  };

  const active = (href) => (href === '/' ? path === '/' : path.startsWith(href) || (href === '/shop' && path.startsWith('/product')));

  return (
    <header className={'hdr' + (onImage ? ' on-img' : '')} style={onImage ? undefined : { viewTransitionName: 'site-header' }}>
      <div className="hdr-l">
        <Link href="/" className="brand" aria-label="Aurelle home">
          <span className="mark"><Icon name="mark" /></span>
          {!onImage && <span>Aurelle</span>}
        </Link>
        <nav className="links" aria-label="Main">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className={active(href) ? 'on' : ''}>{label}</Link>
          ))}
        </nav>
      </div>
      <div className="hdr-r">
        <ThemePicker popover />
        <button className="ib" onClick={openSaved} aria-label={`Saved items (${S.fav.length})`}>
          {S.fav.length > 0 && <span className="cnt pop" key={S.fav.length}>{S.fav.length}</span>}
          <Icon name="heart" />
        </button>
        <Link className="ib" href="/bag" aria-label={`Bag (${n})`}>
          <Icon name="cart" />
          {n > 0 && <span className="badge pop" key={n}>{n}</span>}
        </Link>
        <Link className="ib me" href="/insights" aria-label="Insights">
          <Icon name="user" />
        </Link>
      </div>
    </header>
  );
}

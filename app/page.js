'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Header from '@/components/Header';
import Icon from '@/components/Icon';
import ProductCard from '@/components/ProductCard';
import Countdown from '@/components/Countdown';
import WelcomeCode from '@/components/WelcomeCode';
import { Page, Reveal } from '@/components/Motion';
import { useStore } from '@/components/StoreProvider';
import { CATS, CAT_IMG, PERKS, REVIEWS, ROUTINE, byId, img, money } from '@/lib/data';

const TRENDING = ['velvet-tint', 'cloud-cream', 'santal-bloom', 'bare-glow', 'sun-milk', 'repair-oil', 'dew-cleanser', 'silk-foundation'];
const FLOAT_L = ['sun-milk', 'cloud-cream'];
const FLOAT_R = 'santal-bloom';
const FACES = ['sun-milk', 'cloud-cream', 'velvet-tint'];
const PERK_ICONS = ['truck', 'refresh', 'heart', 'leaf'];

function Faces() {
  return (
    <span className="faces" aria-hidden="true">
      {FACES.map((f) => <span key={f}><Image src={img(f)} alt="" fill sizes="52px" /></span>)}
    </span>
  );
}

function Stars({ n }) {
  return (
    <span className="rstars" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => <span key={i} className={i <= n ? 'on' : ''}><Icon name="star" /></span>)}
    </span>
  );
}

export default function Home() {
  const { S, update, track, toast, addCart, toggleFav, copy } = useStore();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const hero = byId('golden-serum');
  const fav = S.fav.includes(hero.id);
  const routine = ROUTINE.map(([step, id]) => [step, byId(id)]);
  const routineTotal = routine.reduce((t, [, p]) => t + p.price, 0);

  const join = (e) => {
    e.preventDefault();
    update((s) => { s.sub = true; });
    track('signups');
    toast('Welcome to the list');
  };

  const openCat = (c) => {
    update((s) => { s.cat = c; s.tab = 'all'; });
    router.push('/shop');
  };

  const addRoutine = () => {
    routine.forEach(([, p]) => addCart(p.id, 0, 1));
    toast('Routine added to your bag');
  };

  return (
    <Page>
      <section className="hero">
        <div className="hero-img">
          <Image src={img('hero')} alt="Woman holding a serum dropper" fill loading="eager" fetchPriority="high"
            sizes="(max-width: 900px) 100vw, 1320px" />
        </div>
        <div className="shade" />

        <div className="d ent" style={{ '--i': 0 }}><Header onImage /></div>

        {/* Mobile: creator row, like the video screen */}
        <div className="creator m ent" style={{ '--i': 0 }}>
          <span className="av"><Image src={img('sun-milk')} alt="" fill sizes="40px" /></span>
          <div className="who"><b>Aurelle Studio</b><small>@aurelle.beauty</small></div>
          <Faces />
        </div>

        <div className="hero-in">
          <div className="hero-l">
            <div className="copy">
              <h1>
                <span className="ln"><span style={{ '--i': 1 }}>Flourish in</span></span>
                <span className="ln"><span style={{ '--i': 2 }}>Your Glow</span></span>
              </h1>
              <p className="ent" style={{ '--i': 3 }}>Gentle, hard-working formulas that bring out your skin&apos;s natural light. Made for the few quiet minutes that are just yours.</p>
              <Link className="pill lt d ent" style={{ '--i': 4 }} href="/shop">Shop the collection <Icon name="arrow" /></Link>
              <div className="progress m" aria-hidden="true"><i /></div>
            </div>
            <div className="floats d">
              {FLOAT_L.map((id, i) => (
                <div key={id} className="ent bob" style={{ '--i': 5 + i, '--b': `${i * 1.3}s` }}>
                  <ProductCard p={byId(id)} className="float" sizes="200px" />
                </div>
              ))}
            </div>
          </div>

          <div className="hero-r d">
            <div className="proof ent" style={{ '--i': 3 }}>
              <Faces />
              <b>12K+</b>
              <span>happy customers</span>
            </div>
            <div className="feat ent" style={{ '--i': 4 }}>
              <p>{hero.name}<br />Vitamin C brightening</p>
              <button className="pill lt cartpill" onClick={() => addCart(hero.id, 0, 1)}>
                Add to Cart <span className="ci"><Icon name="cart" /></span>
              </button>
            </div>
            <div className="ent bob" style={{ '--i': 6, '--b': '.7s' }}>
              <ProductCard p={byId(FLOAT_R)} className="float" sizes="200px" />
            </div>
          </div>
        </div>

        {/* Mobile: side actions and the shoppable product strip */}
        <div className="side m">
          <button className="ib glass ent" style={{ '--i': 3 }} onClick={() => copy('GLOW15')} aria-label="Save code GLOW15"><Icon name="bookmark" /></button>
          <button className="ib glass ent" style={{ '--i': 4 }} onClick={() => copy(window.location.origin)} aria-label="Share"><Icon name="share" /></button>
          <button className={'ib glass ent' + (fav ? ' faved' : '')} style={{ '--i': 5 }} onClick={() => toggleFav(hero.id)} aria-label="Save Golden Hour Serum" aria-pressed={fav}>
            <Icon name="heart" filled={fav} />
            <span className="cnt">{74 + (fav ? 1 : 0)}</span>
          </button>
        </div>
        <div className="strip m ent" style={{ '--i': 5 }}>
          <Link href={`/product/${hero.id}`} className="thumb" aria-label={hero.name} tabIndex={-1}><Image src={img(hero.id)} alt="" fill sizes="44px" /></Link>
          <Link href={`/product/${hero.id}`} className="who"><b>{hero.name}</b><small>0:23 · @aurelle.beauty</small></Link>
          <b className="pr">{money(hero.price)}</b>
          <button className="pill sm" onClick={() => addCart(hero.id, 0, 1)}>Add</button>
        </div>
      </section>

      <Reveal className="perks">
        {PERKS.map(([t, d], i) => (
          <div key={t} className="perk" style={{ '--d': `${i * 70}ms` }}>
            <span className="pi"><Icon name={PERK_ICONS[i]} /></span>
            <div><b>{t}</b><span>{d}</span></div>
          </div>
        ))}
      </Reveal>

      <Reveal>
        <div className="sec"><h3>Shop by category</h3><Link href="/shop">See all <Icon name="arrow" /></Link></div>
        <div className="circles">
          {CATS.slice(1).map((c, i) => (
            <button key={c} className="circ" onClick={() => openCat(c)} style={{ '--d': `${i * 60}ms` }}>
              <span className="c"><Image src={img(CAT_IMG[c])} alt="" fill sizes="150px" /></span>
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="sec"><h3>Trending this week</h3><Link href="/shop">See all <Icon name="arrow" /></Link></div>
        <div className="trend">
          {TRENDING.map((id, i) => <ProductCard key={id} p={byId(id)} morph style={{ '--d': `${i * 60}ms` }} />)}
        </div>
      </Reveal>

      <Reveal className="routine">
        <div className="rt-img">
          <Image src={img('makeup-flatlay')} alt="Makeup brushes and products laid out on a table" fill sizes="(max-width: 900px) 100vw, 640px" />
          <span className="tag lt">Bundle</span>
        </div>
        <div className="rt-body">
          <p className="eyebrow">Your 3-step routine</p>
          <h3>Glow in three simple steps</h3>
          <p className="small">Everything you need for clear, protected skin. Add the full routine and you are past the free-shipping line.</p>
          <ol className="steps">
            {routine.map(([step, p], i) => (
              <li key={p.id}>
                <span className="n">{i + 1}</span>
                <Link href={`/product/${p.id}`} className="st-im" style={{ '--tone': p.tone }} aria-label={p.name} tabIndex={-1}><Image src={img(p.id)} alt="" fill sizes="64px" /></Link>
                <div className="st-tx"><small>{step}</small><Link href={`/product/${p.id}`}>{p.name}</Link></div>
                <b>{money(p.price)}</b>
              </li>
            ))}
          </ol>
          <div className="rt-buy">
            <div><span className="small">Routine total</span><b>{money(routineTotal)}</b></div>
            <button className="pill cartpill" onClick={addRoutine}>Add routine <span className="ci"><Icon name="cart" /></span></button>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="sec"><h3>Loved by our community</h3><span className="small">What our customers say</span></div>
        <div className="reviews">
          {REVIEWS.map(([who, id, n, text], i) => {
            const p = byId(id);
            return (
              <figure key={who} className="review" style={{ '--d': `${i * 90}ms` }}>
                <Stars n={n} />
                <blockquote>{text}</blockquote>
                <figcaption>
                  <span className="rv-av">{who[0]}</span>
                  <span><b>{who}</b><small>Verified buyer · <Link href={`/product/${id}`}>{p.name}</Link></small></span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="duo">
        <section className="offer">
          <span className="tag lt">Today only</span>
          <h3>15% off everything with code GLOW15</h3>
          <div className="clock"><Countdown /></div>
          <div className="row">
            <button className="pill lt" onClick={() => copy('GLOW15')}>Copy code</button>
            <Link className="pill ghost-lt" href="/shop">Shop now</Link>
          </div>
        </section>
        <section className="news">
          {S.sub ? <WelcomeCode /> : (
            <>
              <span className="tag lt">Newsletter</span>
              <h3>Get 10% off your first order</h3>
              <p>Join the Aurelle list for skincare tips, early access to new drops and a welcome code.</p>
              <form className="field" onSubmit={join}>
                <input type="email" required placeholder="Your email" aria-label="Email address" autoComplete="email"
                  value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className="pill">Join</button>
              </form>
            </>
          )}
        </section>
      </Reveal>
    </Page>
  );
}

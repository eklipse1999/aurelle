'use client';

import { Page } from '@/components/Motion';
import TopBar from '@/components/TopBar';
import { freshAnalytics, useStore } from '@/components/StoreProvider';
import { BASE, CONCEPTS, SOURCES, byId, money } from '@/lib/data';

function Bars({ rows, funnel }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <div className="bars">
      {rows.map(([k, n], i) => (
        <div className={'br' + (funnel ? ' f' : '')} key={k}>
          <div className="l">
            <b style={{ fontWeight: 500 }}>{k}</b>
            <span>
              {n.toLocaleString()}
              {funnel && i > 0 && ` · ${rows[i - 1][1] ? Math.round((n / rows[i - 1][1]) * 100) : 0}%`}
            </span>
          </div>
          <div className="t"><i style={{ width: (n / max) * 100 + '%' }} /></div>
        </div>
      ))}
    </div>
  );
}

export default function Insights() {
  const { S, update, toast, seen } = useStore();
  const a = S.an;
  const all = S.mode === 'all';

  const g = (k) => (all ? BASE[k] : 0) + (a[k] || 0);
  const merged = (k) => {
    const o = all ? { ...BASE[k] } : {};
    for (const x in a[k]) o[x] = (o[x] || 0) + a[k][x];
    return o;
  };

  const visits = g('visits');
  const orders = g('orders');
  const revenue = g('revenue');
  const cr = visits ? (orders / visits) * 100 : 0;
  const aov = orders ? revenue / orders : 0;

  const funnel = [
    ['Visits', visits],
    ['Viewed a product', g('pviews')],
    ['Added to bag', g('adds')],
    ['Started checkout', g('checkouts')],
    ['Purchased', orders],
  ];
  const sources = Object.entries(merged('src')).sort((x, y) => y[1] - x[1]);
  const products = Object.entries(merged('prod')).sort((x, y) => y[1] - x[1]).slice(0, 5).map(([k, n]) => [byId(k)?.name || k, n]);
  const codes = Object.entries(merged('codes')).sort((x, y) => y[1] - x[1]);

  const reset = () => {
    update((s) => { s.an = freshAnalytics(); });
    seen.current = { visits: true };
    toast('Your clicks were reset');
  };

  return (
    <Page>
      <TopBar title="Insights" sub="How shoppers move through the store, where they come from and which offers work." />
      <div className="chips">
        <button className={all ? 'on' : ''} onClick={() => update((s) => { s.mode = 'all'; })}>Sample + your clicks</button>
        <button className={all ? '' : 'on'} onClick={() => update((s) => { s.mode = 'live'; })}>Your clicks only</button>
      </div>
      <h3 style={{ fontSize: 22, margin: '6px 0 12px' }}>{cr.toFixed(1)}% of visits turn into orders</h3>
      <div className="kpis">
        <div className="kpi hi"><b>{money(revenue)}</b><span>Revenue</span></div>
        <div className="kpi"><b>{orders}</b><span>Orders</span></div>
        <div className="kpi"><b>{money(aov)}</b><span>Average order value</span></div>
        <div className="kpi"><b>{g('signups')}</b><span>Newsletter signups</span></div>
      </div>

      <div className="boxes">
      <div className="box">
        <h3>Conversion funnel</h3>
        <p className="small" style={{ margin: '-6px 0 12px' }}>Percent shows how many moved on from the step above.</p>
        <Bars rows={funnel} funnel />
      </div>

      <div className="box">
        <h3>Where visits come from</h3>
        {sources.length ? <Bars rows={sources} /> : <p className="small">No visits yet.</p>}
        <label className="row" style={{ marginTop: 14, justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <span className="small">Count new visits as coming from</span>
          <select value={S.src} onChange={(e) => {
            const v = e.target.value;
            update((s) => { s.src = v; });
            toast(`Reload the page to count a visit from ${v}`);
          }}>
            {SOURCES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>

      <div className="box">
        <h3>Most viewed products</h3>
        {products.length ? <Bars rows={products} /> : <p className="small">Open a product to see it here.</p>}
      </div>

      <div className="box">
        <h3>Discount code use</h3>
        {codes.length ? <Bars rows={codes} /> : <p className="small">Apply a code at checkout to see it here.</p>}
      </div>

      <div className="box">
        <h3>Marketing tools in this demo</h3>
        <div className="concepts">
          {CONCEPTS.map(([k, d]) => <div key={k}><b>{k}</b><span>{d}</span></div>)}
        </div>
      </div>
      </div>

      <p className="note-foot">
        Sample baseline numbers are illustrative. Your clicks in this browser are added live.<br />
        <button className="linkbtn" style={{ marginTop: 6 }} onClick={reset}>Reset my clicks</button>
      </p>
    </Page>
  );
}

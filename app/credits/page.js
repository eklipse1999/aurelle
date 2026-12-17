'use client';

import { Page } from '@/components/Motion';
import Image from 'next/image';
import TopBar from '@/components/TopBar';
import { CREDITS, img } from '@/lib/data';

export default function Credits() {
  return (
    <Page>
      <TopBar title="Photo credits" />
      <p className="small" style={{ marginBottom: 14 }}>
        All photos are free CC0 (public domain) images from StockSnap.io. Aurelle and its products are a fictional brand created for this project.
      </p>
      <div className="credits list">
        {CREDITS.map(([file, use, author, url]) => (
          <div className="mini" key={file}>
            <span className="im"><Image src={img(file)} alt="" fill sizes="74px" /></span>
            <div className="tx">
              <h4>{use}</h4>
              <span className="small">Photo by {author} · <a href={url} target="_blank" rel="noreferrer">StockSnap</a></span>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}

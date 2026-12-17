import { notFound } from 'next/navigation';
import { PRODUCTS, byId, img } from '@/lib/data';
import { SITE_NAME, SITE_URL, ld } from '@/lib/site';

// Build every product page ahead of time; any other id is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = byId(id);
  if (!p) return {};
  const title = `${p.name} | ${p.cat}`;
  const description = `${p.desc} From $${p.price}.`;
  return {
    title,
    description,
    alternates: { canonical: `/product/${p.id}` },
    openGraph: {
      type: 'website',
      url: `/product/${p.id}`,
      title: `${p.name} | ${SITE_NAME}`,
      description,
      images: [{ url: img(p.id), alt: p.alt }],
    },
    twitter: { card: 'summary_large_image', title: `${p.name} | ${SITE_NAME}`, description, images: [img(p.id)] },
  };
}

export default async function ProductLayout({ children, params }) {
  const { id } = await params;
  const p = byId(id);
  if (!p) notFound();
  const url = `${SITE_URL}/product/${p.id}`;

  // Product details for search results. Ratings are left out on purpose: they are not from real buyers.
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: p.name,
        description: p.desc,
        image: `${SITE_URL}${img(p.id)}`,
        category: p.cat,
        brand: { '@type': 'Brand', name: SITE_NAME },
        url,
        offers: { '@type': 'Offer', price: p.price.toFixed(2), priceCurrency: 'USD', url },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
          { '@type': 'ListItem', position: 3, name: p.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(data) }} />
      {children}
    </>
  );
}

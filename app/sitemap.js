import { PRODUCTS } from '@/lib/data';
import { SITE_URL } from '@/lib/site';

// Lists every public page so search engines can find them.
export default function sitemap() {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/shop`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...PRODUCTS.map((p) => ({
      url: `${SITE_URL}/product/${p.id}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${SITE_URL}/images/${p.id}.jpg`],
    })),
    { url: `${SITE_URL}/credits`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];
}

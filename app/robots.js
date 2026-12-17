import { SITE_URL } from '@/lib/site';

// Let crawlers in everywhere. The personal pages (bag, checkout, order, insights) carry
// their own noindex tag, which crawlers can only see if they are allowed to fetch them.
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

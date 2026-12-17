import { Outfit } from 'next/font/google';
import StoreProvider from '@/components/StoreProvider';
import Shell from '@/components/Shell';
import { KEYWORDS, SITE_DESC, SITE_NAME, SITE_TITLE, SITE_URL, ld } from '@/lib/site';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s | Aurelle' },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  keywords: KEYWORDS,
  category: 'beauty',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESC,
    url: '/',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESC },
  // Proves to Google Search Console that we own the site.
  verification: { google: 'r_DGckDAZV93T52MNJ0fEwfhhoJlgkgbrutQirVHn9k' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#efedea' };

// Tells search engines who runs the site.
const siteLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/apple-icon.png` },
    {
      '@type': 'WebSite', '@id': `${SITE_URL}/#site`, name: SITE_NAME, url: SITE_URL, publisher: { '@id': `${SITE_URL}/#org` },
    },
  ],
};

// Set the saved colour theme before the first paint, so the page never flashes the default.
const themeScript = `try{var t=(JSON.parse(localStorage.getItem('aurelle-next-v1')||'{}').theme)||'sand';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="sand" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld(siteLd) }} />
      </head>
      <body className={outfit.className}>
        <StoreProvider>
          <Shell>{children}</Shell>
        </StoreProvider>
      </body>
    </html>
  );
}

import { Outfit } from 'next/font/google';
import StoreProvider from '@/components/StoreProvider';
import Shell from '@/components/Shell';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] });

export const metadata = {
  title: 'Aurelle beauty store',
  description: 'A demo beauty store for a digital marketing class project.',
};

export const viewport = { width: 'device-width', initialScale: 1 };

// Set the saved colour theme before the first paint, so the page never flashes the default.
const themeScript = `try{var t=(JSON.parse(localStorage.getItem('aurelle-next-v1')||'{}').theme)||'sand';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="sand" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={outfit.className}>
        <StoreProvider>
          <Shell>{children}</Shell>
        </StoreProvider>
      </body>
    </html>
  );
}

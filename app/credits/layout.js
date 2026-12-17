export const metadata = {
  title: 'Photo credits',
  description: 'Credits for the public-domain photography used on the Aurelle store.',
  alternates: { canonical: '/credits' },
  openGraph: { url: '/credits', title: 'Photo credits | Aurelle', images: ['/opengraph-image.jpg'] },
};

export default function CreditsLayout({ children }) {
  return children;
}

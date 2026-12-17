// Personal page: keep it out of search results.
export const metadata = {
  title: 'Your bag',
  robots: { index: false, follow: true },
  alternates: { canonical: '/bag' },
};

export default function BagLayout({ children }) {
  return children;
}

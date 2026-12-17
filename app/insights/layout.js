// Personal page: keep it out of search results.
export const metadata = {
  title: 'Marketing insights',
  robots: { index: false, follow: true },
  alternates: { canonical: '/insights' },
};

export default function InsightsLayout({ children }) {
  return children;
}

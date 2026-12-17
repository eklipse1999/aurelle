// Personal page: keep it out of search results.
export const metadata = {
  title: 'Order confirmed',
  robots: { index: false, follow: true },
  alternates: { canonical: '/order' },
};

export default function OrderLayout({ children }) {
  return children;
}

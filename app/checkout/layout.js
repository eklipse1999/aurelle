// Personal page: keep it out of search results.
export const metadata = {
  title: 'Checkout',
  robots: { index: false, follow: true },
  alternates: { canonical: '/checkout' },
};

export default function CheckoutLayout({ children }) {
  return children;
}

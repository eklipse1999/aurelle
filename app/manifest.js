import { SITE_DESC, SITE_NAME } from '@/lib/site';

export default function manifest() {
  return {
    name: `${SITE_NAME} beauty store`,
    short_name: SITE_NAME,
    description: SITE_DESC,
    start_url: '/',
    display: 'standalone',
    background_color: '#efedea',
    theme_color: '#efedea',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}

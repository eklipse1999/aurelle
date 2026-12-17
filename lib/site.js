// Site-wide settings used for SEO: page titles, canonical links, the sitemap and structured data.

export const SITE_URL = 'https://aurelle-delta-nine.vercel.app';
export const SITE_NAME = 'Aurelle';
export const SITE_TITLE = 'Aurelle | Gentle skincare, makeup and fragrance';
export const SITE_DESC =
  'Shop Aurelle for gentle, hard-working skincare, makeup, hair care and fragrance. Vitamin C serum, SPF 50 sun milk, lip tint and more, with free shipping over $50.';
export const KEYWORDS = [
  'skincare', 'makeup', 'beauty store', 'vitamin C serum', 'SPF 50 sunscreen', 'lip tint',
  'gentle cleanser', 'moisturiser for sensitive skin', 'hair oil', 'body butter', 'perfume', 'Aurelle',
];

// Turn an object into a JSON-LD script body, escaping "<" so it can't close the script tag.
export const ld = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

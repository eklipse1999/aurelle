// Sample catalogue and marketing settings for the Aurelle demo store.
// Products, prices and ratings are made up for the class project.

export const PRODUCTS = [
  { id: 'golden-serum', tone: '#a3a79f', name: 'Golden Hour Serum', cat: 'Skincare', price: 42, rating: 4.8, reviews: 212, tag: 'Bestseller', sizes: ['30 ml', '50 ml'], alt: 'Small glass bottle of golden serum beside a sliced kiwi', desc: 'A lightweight vitamin C and niacinamide serum that brightens dull skin and fades dark spots. Three drops every morning before moisturiser.' },
  { id: 'cloud-cream', tone: '#e7d7cd', name: 'Cloud Calming Cream', cat: 'Skincare', price: 36, rating: 4.7, reviews: 168, tag: 'New', sizes: ['50 ml', '100 ml'], alt: 'Woman with fresh, hydrated skin', desc: 'A whipped centella and ceramide moisturiser that soothes redness and keeps sensitive skin comfortable all day.' },
  { id: 'dew-cleanser', tone: '#d2cfcc', name: 'Dew Drop Gel Cleanser', cat: 'Skincare', price: 24, rating: 4.6, reviews: 140, sizes: ['150 ml', '300 ml'], alt: 'Natural soap bars and a glass bottle on white linen', desc: 'A gentle low-pH gel that removes sunscreen and makeup without leaving skin tight.' },
  { id: 'velvet-tint', tone: '#cabaad', name: 'Velvet Lip Tint', cat: 'Makeup', price: 18, rating: 4.5, reviews: 301, tag: 'Trending', sizes: ['Terracotta', 'Rose', 'Mocha'], alt: 'Woman applying a lip product', desc: 'A soft-matte tint that blurs onto lips and lasts through coffee. Build from a sheer stain to full colour.' },
  { id: 'silk-foundation', tone: '#8a7d72', name: 'Silk Veil Foundation', cat: 'Makeup', price: 38, rating: 4.4, reviews: 96, sizes: ['Light', 'Medium', 'Deep'], alt: 'Hands applying makeup with a brush', desc: 'A serum foundation with medium coverage and a natural satin finish, made for everyday wear.' },
  { id: 'sun-milk', tone: '#ad8160', name: 'Daily Sun Milk SPF 50', cat: 'Skincare', price: 28, rating: 4.7, reviews: 255, sizes: ['50 ml'], alt: 'Woman with glowing skin against a warm beige background', desc: 'A weightless mineral-chemical sunscreen with no white cast. Sits well under makeup.' },
  { id: 'bare-glow', tone: '#7a6d66', name: 'Bare Glow Highlighter', cat: 'Makeup', price: 26, rating: 4.6, reviews: 88, tag: 'Limited edition', sizes: ['Champagne', 'Bronze'], alt: 'Powder compact and makeup brush', desc: 'A finely milled powder that catches light on cheekbones without glitter.' },
  { id: 'santal-bloom', tone: '#a37b78', name: 'Santal Bloom Eau de Parfum', cat: 'Fragrance', price: 72, rating: 4.9, reviews: 64, tag: 'New', sizes: ['30 ml', '50 ml'], alt: 'Amber perfume bottle against soft glowing lights', desc: 'Warm sandalwood, fig leaf and a touch of rose. Close to the skin and long lasting.' },
  { id: 'repair-oil', tone: '#efe6d6', name: 'Repair Hair Oil', cat: 'Hair', price: 30, rating: 4.6, reviews: 121, sizes: ['50 ml'], alt: 'Glass bottle of oil with orange calendula flowers', desc: 'Argan and camellia oils smooth frizz and add shine to dry ends. Two drops on damp or dry hair.' },
  { id: 'body-butter', tone: '#cdc6c1', name: 'Whipped Body Butter', cat: 'Body', price: 22, rating: 4.7, reviews: 177, sizes: ['200 ml'], alt: 'Natural body care bars on soft white fabric', desc: 'Shea and oat butter for very dry skin. Melts in quickly with no greasy film.' },
];

export const img = (id) => `/images/${id}.jpg`;
export const byId = (id) => PRODUCTS.find((p) => p.id === id);

// Colour pulled from the edge of each photo, used to tint cards and the product page.
export const toneOf = (id) => byId(id)?.tone || '#c9bcb1';

export const CATS = ['All', 'Skincare', 'Makeup', 'Hair', 'Body', 'Fragrance'];
export const CAT_IMG = { Skincare: 'golden-serum', Makeup: 'makeup-flatlay', Hair: 'repair-oil', Body: 'body-butter', Fragrance: 'santal-bloom' };

export const CODES = {
  GLOW15: { t: 'pct', v: 15, d: '15% off your order' },
  WELCOME10: { t: 'pct', v: 10, d: '10% off for new subscribers' },
  FREESHIP: { t: 'ship', v: 0, d: 'Free shipping' },
};
export const FREE = 50; // free-shipping threshold
export const SHIPF = 5; // standard shipping fee
export const EXPRESS = 12;

export const SOURCES = ['Instagram', 'TikTok', 'Email', 'Google', 'Direct'];

// Illustrative baseline numbers for the Insights page.
export const BASE = {
  visits: 1240, pviews: 640, adds: 186, checkouts: 92, orders: 54, revenue: 3478, signups: 87,
  src: { Instagram: 410, TikTok: 325, Email: 180, Google: 215, Direct: 110 },
  prod: { 'golden-serum': 142, 'velvet-tint': 118, 'cloud-cream': 96, 'sun-milk': 78, 'santal-bloom': 64, 'bare-glow': 52, 'silk-foundation': 38, 'repair-oil': 24, 'body-butter': 16, 'dew-cleanser': 12 },
  codes: { GLOW15: 23, WELCOME10: 17, FREESHIP: 9 },
};

export const CONCEPTS = [
  ['Countdown promo', 'Urgency and a time-limited offer'],
  ['Discount codes', 'Sales promotion you can track by code'],
  ['Newsletter signup', 'Lead capture with a welcome incentive'],
  ['Free-shipping bar', 'Nudges a higher average order value'],
  ['Pairs well with', 'Cross-selling on the product page'],
  ['Email opt-in box', 'Consent-based email marketing'],
  ['Referral code', 'Word of mouth and customer advocacy'],
  ['Insights funnel', 'Conversion tracking and attribution'],
];

// All photos are CC0 (public domain) from StockSnap.io, found through Openverse.
export const CREDITS = [
  ['hero', 'Home banner', 'Authentic Stock', 'https://stocksnap.io/photo/beauty-skincare-0Q23V7QFR8'],
  ['golden-serum', 'Golden Hour Serum', 'Marina Pershina', 'https://stocksnap.io/photo/cosmeticoil-essentialoil-W3LQTILJNT'],
  ['cloud-cream', 'Cloud Calming Cream', 'Authentic Stock', 'https://stocksnap.io/photo/beauty-skincare-CC9TYE8VJY'],
  ['dew-cleanser', 'Dew Drop Gel Cleanser', 'Healthy Living', 'https://stocksnap.io/photo/bath-soap-BAP2TUBT3D'],
  ['velvet-tint', 'Velvet Lip Tint', 'Matthew Henry', 'https://stocksnap.io/photo/face-makeup-TNAA2L3GTI'],
  ['silk-foundation', 'Silk Veil Foundation', 'Matt Moloney', 'https://stocksnap.io/photo/makeup-brush-KOGR7JW66X'],
  ['sun-milk', 'Daily Sun Milk SPF 50', 'Authentic Stock', 'https://stocksnap.io/photo/beauty-skincare-LRSAT4NCLS'],
  ['bare-glow', 'Bare Glow Highlighter', 'Matt Moloney', 'https://stocksnap.io/photo/cosmetics-makeup-J5SNYQ3FQK'],
  ['santal-bloom', 'Santal Bloom Eau de Parfum', 'Ahmed Aqtai', 'https://stocksnap.io/photo/bottle-perfume-CV6AI5T3K5'],
  ['repair-oil', 'Repair Hair Oil', 'Marina Pershina', 'https://stocksnap.io/photo/essentialoil-cosmeticoil-YWGBUF1QKI'],
  ['body-butter', 'Whipped Body Butter', 'Healthy Living', 'https://stocksnap.io/photo/bath-soap-BXMC5UNN4G'],
  ['makeup-flatlay', 'Makeup category', 'Beauty and Fashion', 'https://stocksnap.io/photo/makeup-products-I8SLDUOMYC'],
];

export const money = (n) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, '');

// Larger ml sizes cost 1.6x the base price.
export const priceOf = (p, si) => (p.sizes[0].includes('ml') && si > 0 ? Math.round(p.price * 1.6) : p.price);

export function totals(S) {
  const sub = S.cart.reduce((t, l) => {
    const p = byId(l.id);
    return p ? t + priceOf(p, l.s) * l.q : t;
  }, 0);
  const c = CODES[S.code];
  const disc = c && c.t === 'pct' ? Math.round(sub * c.v) / 100 : 0;
  let ship = sub === 0 || sub >= FREE || (c && c.t === 'ship') ? 0 : SHIPF;
  if (S.ship === 'exp' && sub > 0) ship = EXPRESS;
  return { sub, disc, ship, tot: Math.max(0, sub - disc + ship), n: S.cart.reduce((t, l) => t + l.q, 0) };
}

// Colour themes. The first one is the default.
export const THEMES = [
  ['sand', 'Sand', '#c9a27e'],
  ['rose', 'Rose', '#c98f8a'],
  ['sage', 'Sage', '#8e9e82'],
  ['noir', 'Noir', '#1d1a18'],
];

export const PERKS = [
  ['Free shipping', 'On orders over $50'],
  ['30-day returns', 'Change your mind, no fuss'],
  ['Cruelty free', 'Never tested on animals'],
  ['Clean formulas', 'No parabens or sulphates'],
];

// Three-step routine used as a bundle (cross-sell) on the home page.
export const ROUTINE = [
  ['Cleanse', 'dew-cleanser'],
  ['Treat', 'golden-serum'],
  ['Protect', 'sun-milk'],
];

// Sample reviews for the demo (social proof). Not real customers.
export const REVIEWS = [
  ['Ama K.', 'golden-serum', 5, 'My dark spots faded in about a month. It sinks in fast and layers well under sunscreen.'],
  ['Daniel O.', 'sun-milk', 5, 'Finally an SPF with no white cast on my skin. I wear it every single day now.'],
  ['Sena A.', 'velvet-tint', 4, 'Lovely soft-matte finish and it lasted through lunch. I want every shade.'],
];

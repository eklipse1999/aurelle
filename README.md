# Aurelle beauty store (Next.js)

A beauty store built for a digital marketing group project. It shows marketing tools working inside a real shopping flow.

## Run it

You need Node.js 20 or newer.

```powershell
cd aurelle-store
npm install
npm run dev
```

Then open http://localhost:3000.

## Design

The site is responsive. The look follows two Dribbble shots by Nixtio:

- Mobile (under 900px) follows **Beauty E-Commerce Mobile App**: a full-screen creator-style hero, the Search screen (tabs, circle categories, chips, staggered grid) and the Details screen (tags, rating, Read more, Final price and Add to Cart pill).
- Desktop (900px and up) follows **Skincare E-Commerce Web Design**: a large rounded hero card with the header inside, floating product cards, social-proof avatars and an Add to Cart pill.

### Themes and motion

- **Four colour themes**: Sand (default), Rose, Sage and Noir (dark). Pick one from the palette button in the desktop header or in the footer. The choice is saved and applied before the page paints.
- **Colours matched to photos**: each product has a tone taken from its photo. It tints the card while the photo loads, the card's hover glow, and the glow behind the product page.
- **Motion**: hero entrance, gently floating hero cards, sections that fade up as you scroll, page transitions, a product photo that grows from its card into the product page (React view transitions), and small touches like badge pops and an "Added" state on buttons. Everything turns off when the system asks for reduced motion.

## What to try

- **Countdown promo** on the home page, with code GLOW15
- **Newsletter signup** gives the code WELCOME10
- **Discount codes** in the bag: GLOW15, WELCOME10, FREESHIP
- **Free-shipping bar** fills up as the bag reaches $50
- **Pairs well with** cross-sell on every product page
- **Email opt-in** box at checkout
- **Referral code** on the order confirmation page
- **Insights** page: conversion funnel, traffic sources (pick a source, then reload to count a visit from it), most viewed products and code use

Everything is saved in the browser (localStorage). No real orders or payments.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/shop` | Catalogue with search, categories and sorting |
| `/product/[id]` | Product page |
| `/bag` | Bag, discount codes, shipping bar |
| `/checkout` | Checkout (no payment is taken) |
| `/order` | Order confirmation and referral code |
| `/insights` | Marketing analytics |
| `/credits` | Photo credits |

## Search engine optimisation (SEO)

Live site: https://aurelle-delta-nine.vercel.app

- **Titles and descriptions**: every page has its own title, description and canonical link (`app/layout.js`, `app/*/layout.js`). Product pages build theirs from the product data.
- **Server-rendered content**: the home, shop and product pages send their full text in the first HTML, so search engines can read it without running JavaScript. All 10 product pages are built ahead of time.
- **Sitemap and robots**: `/sitemap.xml` lists every public page and product image; `/robots.txt` points crawlers to it.
- **Structured data (JSON-LD)**: Organization and WebSite on every page; Product and breadcrumb data on each product page. Ratings are left out on purpose, as they are not from real buyers.
- **Social sharing**: Open Graph and Twitter tags, with a 1200×630 share image (`app/opengraph-image.jpg`) and product photos for product links.
- **Private pages**: bag, checkout, order and insights are marked `noindex`.
- **Google Search Console**: the site is verified (meta tag in `app/layout.js`, do not remove it) and the sitemap is submitted.

## Photos

All product photos are free CC0 images from [StockSnap.io](https://stocksnap.io), stored in `public/images`. See the `/credits` page for each photographer.

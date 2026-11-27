# Zaylan Landing Page

A React + Vite landing page for Zaylan desserts.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Menu and ordering

- The product catalogue is maintained in `src/data/products.js`.
- Product names and prices follow the supplied Zaylan menu poster.
- Each unique product is listed once, even when it appears under multiple menu groups.
- Category filters mirror the menu headings: Salankatiya, Koushari, Lou'a, Qashtutah, Hebba Cake, Kabsa, Cheese Bomb, Shakes, Signature and New Arrivals.
- Product order buttons open WhatsApp with the selected product and its price.
- The WhatsApp number is configured in `src/lib/config.js` as `919024614068`.

## Product photos

Original product photos are preserved in `originals/products/`. Optimised website images are in `public/products/`. The individual Pistachio and Kabsa photos were cropped from the supplied menu reference because separate original product photos for those two items were not present in the project assets.

## Brand styling

The site uses the locally bundled Figtree variable font, with Zaylan burgundy, warm cream and pistachio brand colours. Product cards, filters and ordering actions are responsive and animated.

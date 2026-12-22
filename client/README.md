# Client storefront

A React + Vite storefront showcase.

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Showcase behavior

- Product cards, category tiles, audience/occasion cards, promotional panels, footer links, and recommendation cards navigate to their relevant pages.
- Search submits to the shop page.
- Wishlist, add-to-cart, quantity, size, promo, and profile controls provide frontend interactions and feedback.
- Checkout completes locally with a demo order when `VITE_API_URL` is not configured. Configure a backend API to use the live order/payment flow.

The project intentionally does not include `node_modules` or build output. Run `npm install` after extracting.

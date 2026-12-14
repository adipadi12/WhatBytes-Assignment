# WhatBytes storefront

Frontend hiring assignment built with Next.js App Router, strict TypeScript, Tailwind CSS, Zustand, Lucide React and Next Image.

**Live deployment** — Pending. Replace this line with the production URL after deploying.

![Desktop product listing](docs/desktop.png)

[Mobile listing](docs/mobile.png) · [Product gallery](docs/detail.png) · [Shopping cart](docs/cart.png)

## Run locally

Use Node.js 22 and npm. No environment variables or external services are required.

```bash
git clone https://github.com/adipadi12/WhatBytes-Assignment.git
cd WhatBytes-Assignment
npm install
npm run dev
```

Open [localhost on port 3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the source with ESLint |
| `npx tsc --noEmit` | Check types |
| `npm test` | Compile business logic into the ignored .test-build directory and run Node tests |
| `npm run build` | Build production pages |
| `npm start` | Serve the production build |

## Storefront and architecture

- `src/app` defines the listing, shared layout, custom 404, cart and product routes. The server generates product pages and metadata from the catalog. Invalid IDs return 404.
- `src/data/products.ts` and `src/types/product.ts` define 18 mock products in USD. The original AI-generated WebP assets live in `public/images/products`. The first six products have alternate views.
- `src/components` contains the responsive grid, collapsible filters, search, gallery and cart controls. The product detail view accounts for units already in the cart.
- `src/lib/filters.ts` parses URL values and applies case-insensitive matching to title, category and brand. Multiple choices within a group match any selection. All active groups must match. Price endpoints are inclusive.
- `src/lib/navigation.ts` updates browser history. Next.js useSearchParams reads the URL inside Suspense. Category and brand changes add history entries. Typing and price adjustments replace the current entry. Refresh or share [this example](http://localhost:3000/?category=electronics,clothing&price=0-700&search=phone) to restore a selection.
- `src/stores/cartStore.ts` uses Zustand persist to store product IDs and quantities in localStorage under `whatbytes-cart`. Restoration checks stock against the current catalog. Line totals, unique products, the badge and subtotal are derived from quantities. Zustand uses its initial snapshot for server rendering and hydration.
- `src/tests/shop.test.mjs` covers combined and malformed filters, cart updates, stock limits, totals and storage restoration.

## Scope

The layout follows the supplied screenshots. The second filter block offers brand selection. The expanded product view has its own route. The profile icon is decorative and social icons link to platform homepages. Checkout displays a demo message. Inventory is static and cart data stays in the current browser.

## Deploy with Vercel

1. From the completed local workspace, run `git push -u origin main` to publish the commits to GitHub.
2. In Vercel, choose **Add New → Project** and import **adipadi12/WhatBytes-Assignment**.
3. Select the repository root and Next.js preset. Keep the default install, build and output settings. Leave environment variables empty.
4. Choose **Deploy**. Open the production URL, refresh a filtered listing, visit `/product/1` and verify that an item added to `/cart` survives refresh.
5. Replace the pending deployment line above with the verified URL and commit the update.

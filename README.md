# ASNA JOYERIA storefront

The Next.js storefront exports to static files for GitHub Pages. WooCommerce remains the product catalog and commerce backend. Product and category pages are rendered from WooCommerce during the Pages build; the browser uses WooCommerce Store API for live cart, shipping, and cash-on-delivery checkout.

## Run locally

```sh
npm ci
npm run dev
```

The default Store API is `https://asnajoyeria.com/wp-json/wc/store/v1`. To use another WooCommerce site, set both `WC_STORE_API_URL` and `NEXT_PUBLIC_WC_STORE_API_URL` in `.env.local`.

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the `out/` static export whenever changes reach `main`. In the repository’s **Settings → Pages**, set the publishing source to **GitHub Actions**. The workflow handles GitHub Pages project-site base paths automatically and keeps Next.js assets available with `.nojekyll`.

The product catalog is fetched at build time. Push a new commit to `main` to refresh the exported product and category pages.

## WooCommerce cart and checkout

- The public Store API is called directly from the browser; no WooCommerce admin keys are included in the site.
- Cart tokens are stored in browser local storage and sent through the Store API `Cart-Token` header with cross-origin credentials disabled.
- WooCommerce calculates cart totals and shipping rates and processes COD orders.
- Product and variation details are exported into static product pages during the build.

The published GitHub Pages origin must be allowed to call the WooCommerce Store API. The Store API must expose its `Cart-Token` response header for cross-origin requests; WooCommerce 9.8 and later supports this. The browser checkout submits orders directly to WooCommerce.

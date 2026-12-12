# 3DP3

Storefront for 3D-printed Nissan Silvia S14 / 240SX interior parts (1995–1998).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `STRIPE_SECRET_KEY` to a test key (`sk_test_...`) before checkout. Live keys are refused unless `ALLOW_LIVE_STRIPE=true`.

Catalog rows live in `src/data/products.json`. Column names match a future master-sheet CSV export. `src/data/catalog.ts` validates that file and is the typed catalog the storefront reads. Checkout prices come from that catalog, not from the browser.

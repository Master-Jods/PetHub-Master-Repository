# WOOF campaign image catalog

Send `GET /api/woof/catalog` to PetHub’s Backend-Admin HTTPS origin with `Authorization: Bearer <WOOF_CATALOG_TOKEN>`. For example, if the API stays on its existing host, use `https://pethub-customer-api.onrender.com/api/woof/catalog` after deployment.

Each entry has a stable `id`, a `type`, the displayed item `name`, and a direct `image_url`. Use `(type, id)` as the identity. Pet Shop and Pet Menu use inventory IDs. Pet Café uses menu item IDs. Grooming services use fixed IDs from the customer grooming page. An example item from `items` follows.

```json
{
  "id": "5dc10175-962b-4446-b7e3-7dd59f567333",
  "type": "pet_shop",
  "name": "Pet Single Grooming Stainless Dematting/Deshedding Comb",
  "image_url": "https://pethub-customer-api.onrender.com/api/woof/catalog-images/shop/id15.jpg"
}
```

The response also contains `coverage` keyed by type, with `total`, `with_image`, and `missing_image` counts. It covers active inventory, Café items in active categories, and the grooming packages and à la carte services displayed by the customer app. Café menu items sold for pets through PetHub inventory use `pet_menu`. The Café ordering menu uses `pet_cafe`. Rows with no verified photo are counted and omitted from `items`. Generic Café icons and grooming gallery photos are excluded.

Fetch each image with an ordinary HTTPS GET and omit the catalog authorization header. Legacy links serve the same bundled raster files used by the customer app. Stored photos retain their direct URLs after the API verifies a successful image response. Public HTTPS media should support a direct image GET, including GETs that specify a byte range. The API checks storage on the configured Supabase origin and any additional origins configured by PetHub. Inline and site-relative Café image references need to be published as direct HTTPS URLs to be included.

## Deployment

1. Deploy Backend-Admin from the PetHub monorepo. Keep `Frontend-Customer/src` and `Frontend-Customer/public/src/assets` in the checkout or container, since the API imports the display mappings and serves the original frontend image files from disk. Start the API from Backend-Admin with `npm start`. No database migration is required. The existing `cafe` schema must be exposed to PostgREST, as it is for the Café app.
2. Keep `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in PetHub’s backend. Add `WOOF_CATALOG_PUBLIC_ORIGIN` with the public HTTPS API origin, and `WOOF_CATALOG_TOKEN` with a dedicated random bearer token distinct from other integration credentials. Optionally set `WOOF_CATALOG_IMAGE_ORIGINS` to a comma-separated list of trusted HTTPS media origins outside the Supabase project.
3. Set the catalog endpoint and bearer token in WOOF’s server-side configuration. The Supabase service-role key stays with PetHub.
4. From WOOF’s deployed runtime, verify the authenticated endpoint and fetch the image URLs without credentials. From a checkout, run `node scripts/verify-woof-catalog.mjs` in Backend-Admin with the same public origin and catalog token. The script checks every returned URL with a full GET and reports coverage, content types, and sample names without logging credentials or image URLs.

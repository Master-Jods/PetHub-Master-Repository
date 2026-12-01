import { createHash, timingSafeEqual } from 'node:crypto';
import { readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';
import { assetEntries, resolveMenuItemImageFile } from '../../../Frontend-Customer/src/cafe/utils/menuImageFiles.js';
import { groomingCatalog } from '../../../Frontend-Customer/src/pages/groomingCatalog.js';

export const CATALOG_PATH = '/api/woof/catalog';
export const CATALOG_IMAGES_PATH = '/api/woof/catalog-images';
const customerSrc = fileURLToPath(new URL('../../../Frontend-Customer/src/', import.meta.url));
const publicAssets = join(customerSrc, '../public/src/assets');
const imageExtension = /\.(avif|gif|jpe?g|png|webp)$/i;
const cafePlaceholders = new Set([
  'coffee.png', 'frappe.png', 'hot.png', 'ricemeal.png', 'sandwiches.png', 'soda.png',
  'husky-logo.jpg', 'logo.png', 'pattern.png', 'pet1.jpg', 'pet2.jpg', 'pet3.jpg',
  'profile.png', 'BDO.webp', 'GCASH.webp', 'MARIBANK.webp', 'QRPH.webp',
]);

const files = new Map();
for (const entry of readdirSync(join(customerSrc, 'assets'), { withFileTypes: true })) {
  if (entry.isFile() && imageExtension.test(extname(entry.name)) &&
      statSync(join(publicAssets, entry.name), { throwIfNoEntry: false })?.isFile()) {
    files.set(`shop/${entry.name}`, join(customerSrc, 'assets', entry.name));
  }
}
for (const { url: file } of assetEntries) {
  if (!cafePlaceholders.has(file) && imageExtension.test(extname(file))) {
    const path = join(customerSrc, 'cafe/assets', file);
    if (statSync(path, { throwIfNoEntry: false })?.isFile()) files.set(`cafe/${file}`, path);
  }
}

const digest = (value) => createHash('sha256').update(value).digest();
const matches = (req, token) => Boolean(token) && timingSafeEqual(
  digest(req.get('authorization') || ''), digest(`Bearer ${token}`),
);
const getCatalogToken = () => process.env.WOOF_CATALOG_TOKEN;

export function catalogCredentialScope(getToken = getCatalogToken) {
  return (req, res, next) => {
    if (req.path !== CATALOG_PATH && req.path !== `${CATALOG_PATH}/` && matches(req, getToken())) {
      return res.status(403).json({ error: 'catalog_read_only' });
    }
    next();
  };
}

export function createCatalogImagesRouter() {
  const router = Router();
  router.get('/*file', (req, res) => {
    const file = files.get(req.params.file.join('/'));
    if (!file) return res.sendStatus(404);
    return res.sendFile(file, { maxAge: '5m', headers: { 'X-Content-Type-Options': 'nosniff' } });
  });
  return router;
}

function httpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url;
  } catch {
    // Filenames and malformed URLs are resolved separately.
  }
  return null;
}

async function readAll(query) {
  const rows = [];
  while (true) {
    const { data, error } = await query().order('id').range(rows.length, rows.length + 499);
    if (error || !Array.isArray(data)) throw new Error('Catalog query failed');
    rows.push(...data);
    if (data.length < 500) return rows;
  }
}

const types = {
  'Pet Shop': 'pet_shop',
  'Pet Menu': 'pet_menu',
  Services: 'service',
};

async function readCatalog(db) {
  const cafe = db.schema('cafe');
  const [inventory, menu, categories] = await Promise.all([
    readAll(() => db.from('inventory_items').select('id,name,product_type,image_url')
      .eq('is_active', true).in('product_type', Object.keys(types))),
    readAll(() => cafe.from('menu_items').select('id,name,image_url,category_id')),
    readAll(() => cafe.from('menu_categories').select('id,name,is_active')),
  ]);
  const activeCategories = new Map(categories.filter((row) => row.is_active !== false)
    .map((row) => [row.id, row.name]));
  return [
    ...inventory.map((row) => ({
      id: row.id, type: types[row.product_type], name: row.name, image: row.image_url?.trim(),
    })),
    ...menu.filter((row) => activeCategories.has(row.category_id)).map((row) => ({
      id: row.id, type: 'pet_cafe', name: row.name, image: row.image_url?.trim(),
      cafeFile: resolveMenuItemImageFile(row.name, activeCategories.get(row.category_id)),
    })),
    ...Object.values(groomingCatalog).map(({ id, name, file }) => ({ id, type: 'service', name, image: file })),
  ];
}

function bundledUrl(origin, key) {
  if (!files.has(key)) return null;
  return `${origin}${CATALOG_IMAGES_PATH}/${key.split('/').map(encodeURIComponent).join('/')}`;
}

function createRemoteImageCheck(fetchImage) {
  const cache = new Map();
  return async (url) => {
    const cached = cache.get(url.href);
    if (cached?.expires > Date.now()) return cached.result;
    const result = (async () => {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const response = await fetchImage(url, {
            redirect: 'manual',
            headers: { Range: 'bytes=0-255' },
            signal: AbortSignal.timeout(12_000),
          });
          const image = response.ok && /^image\//i.test(response.headers.get('content-type') || '');
          await response.body?.cancel();
          if (response.status !== 429 && response.status < 500) return image;
        } catch {
          // Retry transient network failures before marking the image missing.
        }
      }
      return false;
    })();
    if (cache.size >= 2048) cache.clear();
    const entry = { result, expires: Date.now() + 60_000 };
    cache.set(url.href, entry);
    if (!await result && cache.get(url.href) === entry) cache.delete(url.href);
    return result;
  };
}

export function createWoofCatalogRouter({
  db,
  getToken = getCatalogToken,
  getOrigin = () => process.env.WOOF_CATALOG_PUBLIC_ORIGIN,
  getRemoteOrigins = () => [process.env.SUPABASE_URL, ...(process.env.WOOF_CATALOG_IMAGE_ORIGINS || '').split(',')],
  fetchImage = fetch,
} = {}) {
  const router = Router();
  const checkRemoteImage = createRemoteImageCheck(fetchImage);
  router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (!getToken() || !httpsUrl(getOrigin())) return res.status(503).json({ error: 'catalog_unconfigured' });
    if (!matches(req, getToken())) {
      res.set('WWW-Authenticate', 'Bearer');
      return res.status(401).json({ error: 'unauthorized' });
    }
    if (req.method !== 'GET') {
      res.set('Allow', 'GET');
      return res.status(405).json({ error: 'method_not_allowed' });
    }
    next();
  });
  router.get('/', async (_req, res) => {
    try {
      const origin = httpsUrl(getOrigin()).origin;
      const remoteOrigins = new Set(getRemoteOrigins().map(httpsUrl).filter(Boolean).map((url) => url.origin));
      const rows = await readCatalog(db);
      const coverage = Object.fromEntries(['pet_shop', 'pet_menu', 'pet_cafe', 'service']
        .map((type) => [type, { total: 0, with_image: 0, missing_image: 0 }]));
      const items = [];
      const resolve = async ({ id, type, name, image, cafeFile }) => {
        let imageUrl = null;
        const remote = httpsUrl(image);
        if (remote && remoteOrigins.has(remote.origin) && await checkRemoteImage(remote)) {
          imageUrl = remote.href;
        } else if (type === 'pet_cafe') {
          // The menu uses its bundled item photo only when it has no usable image reference.
          if (!image || !/^(https?:|\/|data:image\/)/i.test(image)) {
            imageUrl = bundledUrl(origin, `cafe/${cafeFile}`);
          }
        } else if (image) {
          const file = image.replace(/^\.?\/*src\/assets\//, '').replace(/^\.?\/*assets\//, '');
          imageUrl = bundledUrl(origin, `shop/${file}`);
        }
        const counts = coverage[type];
        counts.total++;
        if (imageUrl) {
          counts.with_image++;
          return { id, type, name, image_url: imageUrl };
        }
        counts.missing_image++;
        return null;
      };
      // Bound upstream traffic while checking uncached storage URLs.
      for (let offset = 0; offset < rows.length; offset += 16) {
        items.push(...(await Promise.all(rows.slice(offset, offset + 16).map(resolve))).filter(Boolean));
      }
      return res.json({ items, coverage });
    } catch {
      return res.status(503).json({ error: 'catalog_unavailable' });
    }
  });
  return router;
}

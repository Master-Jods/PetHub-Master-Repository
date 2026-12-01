import 'dotenv/config';

const origin = process.env.WOOF_CATALOG_PUBLIC_ORIGIN;
const token = process.env.WOOF_CATALOG_TOKEN;
if (!origin || !token) throw new Error('Set WOOF_CATALOG_PUBLIC_ORIGIN and WOOF_CATALOG_TOKEN.');

const endpoint = new URL('/api/woof/catalog', origin);
const request = (url, options = {}) => fetch(url, {
  redirect: 'error', signal: AbortSignal.timeout(90_000), ...options,
});
const anonymous = await request(endpoint);
if (anonymous.status !== 401) throw new Error(`Anonymous catalog request returned ${anonymous.status}.`);
const auth = { headers: { Authorization: `Bearer ${token}` } };
const scoped = await request(new URL('/api/health', origin), auth);
if (scoped.status !== 403) throw new Error(`Catalog token accessed another route (${scoped.status}).`);
const catalogResponse = await request(endpoint, auth);
if (!catalogResponse.ok) throw new Error(`Catalog request returned ${catalogResponse.status}.`);
const { items, coverage } = await catalogResponse.json();

const samples = new Map();
let failures = 0;
for (let offset = 0; offset < items.length; offset += 12) {
  await Promise.all(items.slice(offset, offset + 12).map(async (item) => {
    try {
      const url = new URL(item.image_url);
      if (url.protocol !== 'https:') throw new Error('Expected HTTPS');
      const response = await request(url);
      const contentType = response.headers.get('content-type');
      const bytes = response.ok && /^image\//i.test(contentType || '')
        ? (await response.arrayBuffer()).byteLength : 0;
      if (!bytes) {
        await response.body?.cancel();
        throw new Error('Empty or non-image response');
      }
      const kind = item.type === 'pet_shop'
        ? (url.origin === endpoint.origin ? 'legacy Pet Shop' : 'storage Pet Shop')
        : item.type;
      if (!samples.has(kind) || url.pathname.endsWith('/id15.jpg')) {
        samples.set(kind, { name: item.name, status: response.status, contentType, bytes });
      }
    } catch {
      failures++;
      console.error(`Image GET failed for ${item.type} ${item.id}.`);
    }
  }));
}
console.log(JSON.stringify({ coverage, checked: items.length, failures, samples: Object.fromEntries(samples) }, null, 2));
for (const kind of ['legacy Pet Shop', 'storage Pet Shop', 'pet_cafe', 'service']) {
  if (!samples.has(kind)) {
    console.error(`No verified sample for ${kind}.`);
    failures++;
  }
}
if (failures) process.exitCode = 1;

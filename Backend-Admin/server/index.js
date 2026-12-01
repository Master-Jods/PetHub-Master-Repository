import express from 'express';
import cors from 'cors';
import bookingsRouter from './routes/bookings.js';
import customersRouter from './routes/customers.js';
import ordersRouter from './routes/orders.js';
import reviewsRouter from './routes/reviews.js';
import ridersRouter from './routes/riders.js';
import inventoryRouter from './routes/inventory.js';
import analyticsRouter from './routes/analytics.js';
import settingsRouter from './routes/settings.js';
import dashboardRouter from './routes/dashboard.js';
import announcementsRouter from './routes/announcements.js';
import campaignsRouter from './routes/campaigns.js';
import woofBackfillRouter from './routes/woofBackfill.js';
import {
  CATALOG_PATH, CATALOG_IMAGES_PATH, catalogCredentialScope, createCatalogImagesRouter, createWoofCatalogRouter,
} from './routes/woofCatalog.js';
import { supabaseAdmin } from './lib/supabaseAdmin.js';

const app = express();
app.use(catalogCredentialScope());
app.use(CATALOG_PATH, createWoofCatalogRouter({ db: supabaseAdmin }));
app.use(CATALOG_IMAGES_PATH, createCatalogImagesRouter());

const allowedOrigins = (process.env.CORS_ORIGINS || [
  'https://pethub-customer.vercel.app',
  'https://pethub-admin-three.vercel.app',
  'https://pethub-lemon.vercel.app',
].join(','))
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error(`CORS blocked for origin: ${origin}`));
  },
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use('/api/bookings', bookingsRouter);
app.use('/api/customers', customersRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/riders', ridersRouter);
app.use('/api/inventory', inventoryRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/announcements', announcementsRouter);
app.use('/api/campaigns', campaignsRouter);
app.use('/api/woof/backfill', woofBackfillRouter);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

const port = process.env.PORT || 4000;
const server = app.listen(port, () => {
  console.log(`Bookings API running on port ${port}`);
});
let isShuttingDown = false;

server.on('error', (error) => {
  console.error('Backend-Admin server failed:', error);
  process.exit(1);
});

const shutdown = () => {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;
  server.close(() => {
    process.exit(0);
  });
};

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);

// Keep the process attached in environments that aggressively exit after startup.
process.stdin.resume();

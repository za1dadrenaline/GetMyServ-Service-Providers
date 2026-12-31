import express from 'express';
import { providers } from '../shared/providers.js';
import { fileURLToPath } from 'node:url';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/providers', (_req, res) => {
    res.json(providers);
  });

  // API errors remain JSON rather than returning a frontend HTML page.
  app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found' }));

  // In production the same server serves the Vite build.
  const dist = fileURLToPath(new URL('../dist/', import.meta.url));
  app.use(express.static(dist));
  return app;
}

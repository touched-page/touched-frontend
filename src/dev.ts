import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { serve } from '@hono/node-server';
import { createVercelBlogApp } from './index.js';

const localEnv = resolve(import.meta.dirname, '../.env');
if (existsSync(localEnv) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(localEnv);
}

const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const app = createVercelBlogApp();

serve(
  {
    fetch: app.fetch,
    port,
  },
  (info) => {
    console.log(`[touched.page/vercel-blog] Running at http://127.0.0.1:${info.port}`);
  },
);

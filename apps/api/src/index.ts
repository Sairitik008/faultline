import { Hono } from 'hono';
import type { Health } from '@faultline/shared';
const app = new Hono();
app.get('/api/health', (c) => c.json<Health>({ status: 'ok', service: 'faultline-api' }));
export default app;


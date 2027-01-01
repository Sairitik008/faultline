import { describe, expect, it } from 'vitest';
import { healthSchema } from '@faultline/shared';
import app from './index';
describe('GET /api/health', () => {
  it('matches the shared contract', async () => {
    const res = await app.request('/api/health');
    expect(res.status).toBe(200);
    expect(healthSchema.parse(await res.json()).status).toBe('ok');
  });
});


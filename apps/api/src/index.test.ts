import { describe, expect, it } from 'vitest';
import { app } from './index.js';

describe('API entry point', () => {
  it('exports a working Hono app', async () => {
    const res = await app.request('/v1/openapi.json');
    expect(res.status).toBe(200);
  });
});

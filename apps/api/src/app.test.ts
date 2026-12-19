import { describe, expect, it } from 'vitest';
import { createApp } from './app.js';

describe('createApp', () => {
  it('publishes the OpenAPI 3.1 document at GET /v1/openapi.json', async () => {
    const app = createApp({ webOrigin: 'https://app.example.com' });
    const res = await app.request('/v1/openapi.json');
    expect(res.status).toBe(200);
    const body = (await res.json()) as { openapi: string };
    expect(body.openapi).toBe('3.1.0');
  });

  it('only allows the configured web origin via CORS', async () => {
    const app = createApp({ webOrigin: 'https://app.example.com' });
    const res = await app.request('/v1/openapi.json', {
      headers: { Origin: 'https://app.example.com' },
    });
    expect(res.headers.get('access-control-allow-origin')).toBe('https://app.example.com');
  });

  it('does not reflect a different origin', async () => {
    const app = createApp({ webOrigin: 'https://app.example.com' });
    const res = await app.request('/v1/openapi.json', {
      headers: { Origin: 'https://evil.example.com' },
    });
    expect(res.headers.get('access-control-allow-origin')).toBeNull();
  });
});

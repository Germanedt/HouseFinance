import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { ApiError, InvalidApiResponseError, createApiClient } from './apiClient.js';

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('createApiClient', () => {
  it('adds the Authorization header when there is an access token', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, { value: 1 }));
    const client = createApiClient({
      baseUrl: 'https://api.example.com',
      getAccessToken: () => 'token-123',
      fetch: fetchMock,
    });

    await client.request({
      method: 'GET',
      path: '/v1/example',
      responseSchema: z.object({ value: z.number() }),
    });

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const headers = init.headers as Headers;
    expect(headers.get('Authorization')).toBe('Bearer token-123');
  });

  it('omits the Authorization header without an access token', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, { value: 1 }));
    const client = createApiClient({
      baseUrl: 'https://api.example.com',
      getAccessToken: () => null,
      fetch: fetchMock,
    });

    await client.request({
      method: 'GET',
      path: '/v1/example',
      responseSchema: z.object({ value: z.number() }),
    });

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const headers = init.headers as Headers;
    expect(headers.has('Authorization')).toBe(false);
  });

  it('parses and returns a validated success response', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, { value: 42 }));
    const client = createApiClient({
      baseUrl: 'https://api.example.com',
      getAccessToken: () => null,
      fetch: fetchMock,
    });

    const result = await client.request({
      method: 'GET',
      path: '/v1/example',
      responseSchema: z.object({ value: z.number() }),
    });

    expect(result).toEqual({ value: 42 });
  });

  it('returns undefined for a 204 response with no response schema', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    const client = createApiClient({
      baseUrl: 'https://api.example.com',
      getAccessToken: () => null,
      fetch: fetchMock,
    });

    await expect(
      client.request({ method: 'DELETE', path: '/v1/example', responseSchema: null }),
    ).resolves.toBeUndefined();
  });

  it('throws ApiError with the catalog code on an error response', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        jsonResponse(409, {
          error: { code: 'PRINCIPAL_EXCEEDS_BALANCE', details: { outstandingBalanceCents: 100 } },
        }),
      );
    const client = createApiClient({
      baseUrl: 'https://api.example.com',
      getAccessToken: () => null,
      fetch: fetchMock,
    });

    await expect(
      client.request({ method: 'POST', path: '/v1/example', responseSchema: null }),
    ).rejects.toSatisfy((error: unknown) => {
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).code).toBe('PRINCIPAL_EXCEEDS_BALANCE');
      expect((error as ApiError).details).toEqual({ outstandingBalanceCents: 100 });
      return true;
    }, 'rejects with ApiError');
  });

  it('throws InvalidApiResponseError when the success body breaks the contract', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, { value: 'not-a-number' }));
    const client = createApiClient({
      baseUrl: 'https://api.example.com',
      getAccessToken: () => null,
      fetch: fetchMock,
    });

    await expect(
      client.request({
        method: 'GET',
        path: '/v1/example',
        responseSchema: z.object({ value: z.number() }),
      }),
    ).rejects.toBeInstanceOf(InvalidApiResponseError);
  });

  it('falls back to INTERNAL_ERROR when an error response body is not JSON', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('not json', { status: 502 }));
    const client = createApiClient({
      baseUrl: 'https://api.example.com',
      getAccessToken: () => null,
      fetch: fetchMock,
    });

    await expect(
      client.request({ method: 'GET', path: '/v1/example', responseSchema: null }),
    ).rejects.toSatisfy((error: unknown) => {
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).code).toBe('INTERNAL_ERROR');
      return true;
    });
  });
});

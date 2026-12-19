import { DomainError, NotFoundError, ValidationError } from '@hf/domain';
import { OpenAPIHono, createRoute } from '@hono/zod-openapi';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { errorHandler } from './error-handler.middleware.js';
import { buildValidationError } from './validation.js';

class FakeConflictError extends DomainError<'OBLIGATION_HAS_NO_BALANCE', undefined> {
  constructor() {
    super('OBLIGATION_HAS_NO_BALANCE', undefined);
  }
}

const zodValidatedRoute = createRoute({
  method: 'post',
  path: '/zod-validated',
  request: {
    body: { content: { 'application/json': { schema: z.object({ name: z.string() }) } } },
  },
  responses: { 200: { description: 'ok' } },
});

function buildTestApp(): OpenAPIHono {
  const app = new OpenAPIHono({
    defaultHook: (result) => {
      if (!result.success) {
        throw buildValidationError(result.error);
      }
    },
  });
  app.onError(errorHandler);

  app.get('/not-found', () => {
    throw new NotFoundError('obligation');
  });
  app.get('/validation', () => {
    throw new ValidationError([{ path: 'amountCents', code: 'MUST_BE_POSITIVE' }]);
  });
  app.get('/conflict', () => {
    throw new FakeConflictError();
  });
  app.post('/malformed', async (c) => {
    await c.req.json();
    return c.json({ ok: true });
  });
  app.get('/boom', () => {
    throw new Error('unexpected');
  });
  app.openapi(zodValidatedRoute, (c) => c.json({ ok: true }));

  return app;
}

describe('errorHandler', () => {
  it('translates NotFoundError to 404 with its details', async () => {
    const app = buildTestApp();
    const res = await app.request('/not-found');
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({
      error: { code: 'NOT_FOUND', details: { resource: 'obligation' } },
    });
  });

  it('translates ValidationError to 422 with its fields', async () => {
    const app = buildTestApp();
    const res = await app.request('/validation');
    expect(res.status).toBe(422);
    expect(await res.json()).toEqual({
      error: {
        code: 'VALIDATION_ERROR',
        fields: [{ path: 'amountCents', code: 'MUST_BE_POSITIVE' }],
      },
    });
  });

  it('translates any other DomainError to 409 with its code', async () => {
    const app = buildTestApp();
    const res = await app.request('/conflict');
    expect(res.status).toBe(409);
    expect(await res.json()).toEqual({ error: { code: 'OBLIGATION_HAS_NO_BALANCE' } });
  });

  it('translates malformed JSON to 400 MALFORMED_REQUEST', async () => {
    const app = buildTestApp();
    const res = await app.request('/malformed', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{not json',
    });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: { code: 'MALFORMED_REQUEST' } });
  });

  it('translates any other error to 500 INTERNAL_ERROR without leaking its message', async () => {
    const app = buildTestApp();
    const res = await app.request('/boom');
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: { code: 'INTERNAL_ERROR' } });
  });

  it('translates a Zod request-validation failure to 422 with field codes', async () => {
    const app = buildTestApp();
    const res = await app.request('/zod-validated', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    expect(res.status).toBe(422);
    const body = (await res.json()) as {
      error: { code: string; fields: { path: string; code: string }[] };
    };
    expect(body.error.code).toBe('VALIDATION_ERROR');
    expect(body.error.fields).toContainEqual({ path: 'name', code: 'REQUIRED' });
  });
});

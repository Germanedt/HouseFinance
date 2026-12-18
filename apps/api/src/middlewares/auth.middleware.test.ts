import { FakeAuthService } from '@hf/application/testing';
import { UnauthenticatedError } from '@hf/domain';
import { Hono } from 'hono';
import { describe, expect, it } from 'vitest';
import { errorHandler } from './error-handler.middleware.js';
import type { AuthVariables } from './auth.middleware.js';
import { createAuthMiddleware } from './auth.middleware.js';

function buildTestApp(authService: FakeAuthService): Hono<{ Variables: AuthVariables }> {
  const app = new Hono<{ Variables: AuthVariables }>();
  app.onError(errorHandler);
  app.use('/private', createAuthMiddleware(authService));
  app.get('/private', (c) => c.json({ userId: c.get('userId') }));
  return app;
}

describe('createAuthMiddleware', () => {
  it('returns 401 UNAUTHENTICATED without an Authorization header', async () => {
    const app = buildTestApp(new FakeAuthService());
    const res = await app.request('/private');
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: { code: 'UNAUTHENTICATED' } });
  });

  it('returns 401 UNAUTHENTICATED with an invalid token', async () => {
    const app = buildTestApp(new FakeAuthService());
    const res = await app.request('/private', {
      headers: { Authorization: 'Bearer not-a-real-token' },
    });
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: { code: 'UNAUTHENTICATED' } });
  });

  it('sets userId in the context and continues with a valid token', async () => {
    const authService = new FakeAuthService([
      { id: 'user-1', email: 'ana@example.com', password: 'secret' },
    ]);
    const session = await authService.signIn({ email: 'ana@example.com', password: 'secret' });

    const app = buildTestApp(authService);
    const res = await app.request('/private', {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    });

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ userId: session.user.id });
  });

  it('propagates UnauthenticatedError as thrown by the port, not a generic 500', async () => {
    const authService: { verifyAccessToken: () => Promise<string> } = {
      verifyAccessToken: () => Promise.reject(new UnauthenticatedError()),
    };
    const app = buildTestApp(authService as unknown as FakeAuthService);
    const res = await app.request('/private', { headers: { Authorization: 'Bearer x' } });
    expect(res.status).toBe(401);
  });
});

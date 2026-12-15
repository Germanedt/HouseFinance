// Valida el token Bearer con el puerto `AuthService` y deja el `userId` en el contexto.
// El adaptador real (`SupabaseAuthService`) llega en F1-01; aquí solo se depende del puerto.
import type { AuthService } from '@hf/application';
import { UnauthenticatedError } from '@hf/domain';
import type { MiddlewareHandler } from 'hono';

export type AuthVariables = {
  userId: string;
};

const BEARER_PREFIX = 'Bearer ';

/** Crea el middleware de autenticación a partir de una implementación de `AuthService`. */
export function createAuthMiddleware(
  authService: AuthService,
): MiddlewareHandler<{ Variables: AuthVariables }> {
  return async (c, next) => {
    const header = c.req.header('Authorization');
    if (!header?.startsWith(BEARER_PREFIX)) {
      throw new UnauthenticatedError();
    }

    const accessToken = header.slice(BEARER_PREFIX.length);
    const userId = await authService.verifyAccessToken(accessToken);
    c.set('userId', userId);
    await next();
  };
}

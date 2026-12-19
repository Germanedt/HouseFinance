// Traduce cada error a su respuesta HTTP, en un solo sitio (`claude/contratos-api.md`, paso 2.2
// y paso 3). La API nunca devuelve texto: solo `code`, `fields` y `details`.
import {
  DomainError,
  InvalidCredentialsError,
  InvalidRefreshTokenError,
  NotFoundError,
  UnauthenticatedError,
  ValidationError,
  type ErrorDetails,
} from '@hf/domain';
import type { ErrorHandler } from 'hono';

/** Errores de sesión del catálogo (paso 3.4): siempre 401, no el 409 genérico de `DomainError`. */
const AUTHENTICATION_ERRORS = [
  UnauthenticatedError,
  InvalidCredentialsError,
  InvalidRefreshTokenError,
];

export const errorHandler: ErrorHandler = (error, c) => {
  if (error instanceof NotFoundError) {
    return c.json({ error: { code: error.code, details: error.details } }, 404);
  }

  if (error instanceof ValidationError) {
    return c.json({ error: { code: error.code, fields: error.fields } }, 422);
  }

  if (AUTHENTICATION_ERRORS.some((ErrorClass) => error instanceof ErrorClass)) {
    return c.json({ error: { code: (error as DomainError).code } }, 401);
  }

  if (error instanceof DomainError) {
    const domainError = error as DomainError;
    const details: ErrorDetails | undefined = domainError.details;
    return c.json(
      { error: { code: domainError.code, ...(details === undefined ? {} : { details }) } },
      409,
    );
  }

  if (error instanceof SyntaxError) {
    // `c.req.json()` lanza SyntaxError cuando el cuerpo no es JSON válido.
    return c.json({ error: { code: 'MALFORMED_REQUEST' } }, 400);
  }

  // Error inesperado: se registra para depurar, pero nunca se expone su texto.
  console.error(error);
  return c.json({ error: { code: 'INTERNAL_ERROR' } }, 500);
};

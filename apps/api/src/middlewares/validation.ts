// Traduce un error de validación de Zod (de @hono/zod-openapi) al formato del catálogo
// (`claude/contratos-api.md`, paso 3.3). Se usa desde el `defaultHook` de la app: convierte el
// resultado de validar la petición en un `ValidationError` de dominio, que el gestor de errores
// traduce después a 422.
import type { FieldError, FieldErrorCode } from '@hf/domain';
import { ValidationError } from '@hf/domain';
import type { z } from 'zod';

type ZodIssueLike = {
  readonly code: string;
  readonly path: readonly PropertyKey[];
  readonly origin?: string;
  readonly input?: unknown;
};

/** Código de campo del catálogo para una `issue` de Zod. Aproximación razonable: los casos de
 * uso añadirán sus propias reglas de negocio sobre el resultado cuando lo necesiten. */
function toFieldErrorCode(issue: ZodIssueLike): FieldErrorCode {
  switch (issue.code) {
    case 'invalid_type':
      return issue.input === undefined ? 'REQUIRED' : 'INVALID_TYPE';
    case 'too_small':
      return issue.origin === 'string' ? 'TOO_SHORT' : 'MUST_BE_POSITIVE';
    case 'too_big':
      return issue.origin === 'string' ? 'TOO_LONG' : 'OUT_OF_RANGE';
    case 'invalid_format':
      return 'INVALID_FORMAT';
    case 'invalid_value':
    case 'invalid_union':
    case 'invalid_enum_value':
      return 'INVALID_VALUE';
    default:
      return 'INVALID_VALUE';
  }
}

/** Convierte un `ZodError` en el `ValidationError` de dominio que espera el gestor de errores. */
export function buildValidationError(error: z.ZodError): ValidationError {
  const fields = error.issues.map(
    (issue): FieldError => ({
      path: issue.path.join('.'),
      code: toFieldErrorCode(issue as ZodIssueLike),
    }),
  );
  const [first, ...rest] = fields;
  if (first === undefined) {
    // Un ZodError siempre trae al menos una `issue`; esta rama es solo para el tipo.
    return new ValidationError([{ path: '', code: 'INVALID_VALUE' }]);
  }
  return new ValidationError([first, ...rest]);
}

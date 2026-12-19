import { z } from 'zod';
import { FIELD_ERROR_CODES } from '../errors/error-codes.js';

/** Error de un campo concreto (`fields[]`), siempre con `VALIDATION_ERROR`. */
export const FieldErrorSchema = z.object({
  path: z.string(),
  code: z.enum(FIELD_ERROR_CODES),
});
export type FieldErrorResponse = z.infer<typeof FieldErrorSchema>;

/**
 * Cuerpo de todo error de la API (`claude/contratos-api.md`, paso 2.2).
 * `code` es texto libre a propósito: la API puede añadir códigos y la web los trata
 * como `errors.UNKNOWN` si no los conoce.
 */
export const ErrorResponseSchema = z.object({
  error: z.object({
    code: z.string(),
    fields: z.array(FieldErrorSchema).optional(),
    details: z.record(z.string(), z.unknown()).optional(),
  }),
});
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

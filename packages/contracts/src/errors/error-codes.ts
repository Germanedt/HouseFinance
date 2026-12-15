import { z } from 'zod';
import {
  BillDirectionSchema,
  BillStatusSchema,
  ObligationStatusSchema,
  ObligationTypeSchema,
} from '../shared/enums.schema.js';
import { CentsSchema, IdSchema } from '../shared/primitives.schema.js';

/**
 * Catálogo de códigos de error (`claude/contratos-api.md`, paso 3).
 * Cada código de error general o de dominio lleva el esquema de su `details`
 * (`null` si no lleva). La API solo devuelve códigos y datos; los textos viven en la web.
 */
export const ERROR_CATALOG = {
  // Generales (paso 3.2)
  MALFORMED_REQUEST: null,
  UNAUTHENTICATED: null,
  NOT_FOUND: z.object({
    resource: z.enum(['obligation', 'bill', 'movement', 'income', 'actor', 'notice']),
  }),
  VALIDATION_ERROR: null,
  INTERNAL_ERROR: null,

  // Sesión (paso 3.4)
  INVALID_CREDENTIALS: null,
  INVALID_REFRESH_TOKEN: null,

  // Actores (paso 3.5)
  ACTOR_NOT_FOUND: z.object({ field: z.string() }),

  // Obligaciones (paso 3.6)
  OBLIGATION_NOT_EDITABLE: z.object({ status: ObligationStatusSchema }),
  OBLIGATION_NOT_DELETABLE: z.object({ status: ObligationStatusSchema }),
  OBLIGATION_NOT_CANCELLABLE: z.object({ status: ObligationStatusSchema }),
  OBLIGATION_HAS_UNSETTLED_BILLS: z.object({
    billIds: z.array(IdSchema),
    count: z.int().nonnegative(),
    totalCents: CentsSchema,
  }),
  OBLIGATION_HAS_NO_BALANCE: null,

  // Recibos (paso 3.7)
  BILL_ALREADY_SETTLED: z.object({ status: BillStatusSchema }),
  BILL_DIRECTION_MISMATCH: z.object({ direction: BillDirectionSchema }),
  PRINCIPAL_EXCEEDS_AMOUNT: z.object({ amountCents: CentsSchema }),
  PRINCIPAL_EXCEEDS_BALANCE: z.object({ outstandingBalanceCents: CentsSchema }),
  AMOUNT_EXCEEDS_BALANCE: z.object({ outstandingBalanceCents: CentsSchema }),
  BILL_NOT_SETTLED: z.object({ status: BillStatusSchema }),

  // Movimientos (paso 3.8)
  BALANCE_ADJUSTMENT_ONLY_FOR_CREDIT_CARD: z.object({ obligationType: ObligationTypeSchema }),
  EXTRA_PAYMENT_EXCEEDS_BALANCE: z.object({ outstandingBalanceCents: CentsSchema }),
  USED_CREDIT_EXCEEDS_LIMIT: z.object({ creditLimitCents: CentsSchema }),
  MOVEMENT_VOIDED: null,
} as const;

/** Códigos de error que puede devolver la API (`error.code`). */
export type ErrorCode = keyof typeof ERROR_CATALOG;

/** Códigos de error por campo (`fields[].code`, paso 3.3); siempre van con `VALIDATION_ERROR`. */
export const FIELD_ERROR_CODES = [
  'REQUIRED',
  'NOT_APPLICABLE',
  'INVALID_TYPE',
  'INVALID_VALUE',
  'INVALID_FORMAT',
  'INVALID_DATE',
  'NOT_INTEGER',
  'MUST_BE_POSITIVE',
  'OUT_OF_RANGE',
  'TOO_SHORT',
  'TOO_LONG',
  'EMPTY_UPDATE',
] as const;

export type FieldErrorCode = (typeof FIELD_ERROR_CODES)[number];

/** Forma de `details` de un código de error, o `undefined` si el código no lleva datos. */
export type ErrorDetails<TCode extends ErrorCode> =
  (typeof ERROR_CATALOG)[TCode] extends z.ZodType
    ? z.infer<(typeof ERROR_CATALOG)[TCode]>
    : undefined;

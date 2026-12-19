import { z } from 'zod';

/** Enumeraciones del glosario (`claude/contratos-api.md`, paso 0), en snake_case. */
export const ObligationTypeSchema = z.enum(['loan', 'service', 'receivable', 'credit_card']);
export type ObligationType = z.infer<typeof ObligationTypeSchema>;

export const ObligationStatusSchema = z.enum([
  'pending_confirmation',
  'active',
  'closed',
  'cancelled',
]);
export type ObligationStatus = z.infer<typeof ObligationStatusSchema>;

export const BillDirectionSchema = z.enum(['payable', 'receivable']);
export type BillDirection = z.infer<typeof BillDirectionSchema>;

export const BillStatusSchema = z.enum(['pending', 'overdue', 'paid', 'collected']);
export type BillStatus = z.infer<typeof BillStatusSchema>;

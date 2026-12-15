import { describe, expect, it } from 'vitest';
import { ErrorResponseSchema } from './error-response.schema.js';

describe('ErrorResponseSchema', () => {
  it('accepts an error with only a code', () => {
    const result = ErrorResponseSchema.safeParse({ error: { code: 'NOT_FOUND' } });
    expect(result.success).toBe(true);
  });

  it('accepts an error with fields and details', () => {
    const result = ErrorResponseSchema.safeParse({
      error: {
        code: 'VALIDATION_ERROR',
        fields: [{ path: 'amountCents', code: 'MUST_BE_POSITIVE' }],
        details: { outstandingBalanceCents: 931_864 },
      },
    });
    expect(result.success).toBe(true);
  });

  it('accepts a code outside the known catalog, since the web falls back to errors.UNKNOWN', () => {
    const result = ErrorResponseSchema.safeParse({ error: { code: 'SOME_FUTURE_CODE' } });
    expect(result.success).toBe(true);
  });

  it('rejects a field error with an unknown field code', () => {
    const result = ErrorResponseSchema.safeParse({
      error: {
        code: 'VALIDATION_ERROR',
        fields: [{ path: 'amountCents', code: 'NOT_A_REAL_CODE' }],
      },
    });
    expect(result.success).toBe(false);
  });

  it('rejects a body without an error wrapper', () => {
    expect(ErrorResponseSchema.safeParse({ code: 'NOT_FOUND' }).success).toBe(false);
  });
});

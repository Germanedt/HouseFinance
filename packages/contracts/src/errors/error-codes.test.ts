import { describe, expect, it } from 'vitest';
import { ERROR_CATALOG, FIELD_ERROR_CODES } from './error-codes.js';

describe('ERROR_CATALOG', () => {
  it('has the 23 error.code entries defined by claude/contratos-api.md (paso 3.10)', () => {
    expect(Object.keys(ERROR_CATALOG)).toHaveLength(23);
  });

  it('validates the details of a code that carries them', () => {
    const schema = ERROR_CATALOG.OBLIGATION_HAS_UNSETTLED_BILLS;
    const result = schema.safeParse({
      billIds: ['123e4567-e89b-12d3-a456-426614174000'],
      count: 1,
      totalCents: 500,
    });
    expect(result.success).toBe(true);
  });

  it('has null details for codes that never carry any', () => {
    expect(ERROR_CATALOG.MALFORMED_REQUEST).toBeNull();
    expect(ERROR_CATALOG.UNAUTHENTICATED).toBeNull();
  });
});

describe('FIELD_ERROR_CODES', () => {
  it('has the 12 field-error codes from claude/contratos-api.md (paso 3.10)', () => {
    expect(FIELD_ERROR_CODES).toHaveLength(12);
  });
});

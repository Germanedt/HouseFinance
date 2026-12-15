import { describe, expect, it } from 'vitest';
import { CentsSchema, IdSchema, LocalDateSchema, YearMonthSchema } from './primitives.schema.js';

describe('IdSchema', () => {
  it('accepts a UUID', () => {
    expect(IdSchema.safeParse('123e4567-e89b-12d3-a456-426614174000').success).toBe(true);
  });

  it('rejects a non-UUID string', () => {
    expect(IdSchema.safeParse('not-a-uuid').success).toBe(false);
  });
});

describe('CentsSchema', () => {
  it('accepts a non-negative integer', () => {
    expect(CentsSchema.safeParse(0).success).toBe(true);
    expect(CentsSchema.safeParse(243_117).success).toBe(true);
  });

  it('rejects negative numbers and decimals', () => {
    expect(CentsSchema.safeParse(-1).success).toBe(false);
    expect(CentsSchema.safeParse(1.5).success).toBe(false);
  });
});

describe('LocalDateSchema', () => {
  it('accepts a valid calendar date', () => {
    expect(LocalDateSchema.safeParse('2026-10-30').success).toBe(true);
  });

  it('rejects a nonexistent date', () => {
    expect(LocalDateSchema.safeParse('2026-02-30').success).toBe(false);
  });

  it('rejects a malformed string', () => {
    expect(LocalDateSchema.safeParse('30-10-2026').success).toBe(false);
  });
});

describe('YearMonthSchema', () => {
  it('accepts a valid year-month', () => {
    expect(YearMonthSchema.safeParse('2026-11').success).toBe(true);
    expect(YearMonthSchema.safeParse('2026-01').success).toBe(true);
    expect(YearMonthSchema.safeParse('2026-12').success).toBe(true);
  });

  it('rejects an out-of-range month', () => {
    expect(YearMonthSchema.safeParse('2026-00').success).toBe(false);
    expect(YearMonthSchema.safeParse('2026-13').success).toBe(false);
  });

  it('rejects a malformed string', () => {
    expect(YearMonthSchema.safeParse('2026-1').success).toBe(false);
  });
});

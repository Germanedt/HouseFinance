import { describe, expect, it } from 'vitest';
import { isValidCalendarDate } from './isValidCalendarDate.js';

describe('isValidCalendarDate', () => {
  it('acepta una fecha real', () => {
    expect(isValidCalendarDate(2026, 10, 30)).toBe(true);
  });

  it('rechaza un mes fuera de rango', () => {
    expect(isValidCalendarDate(2026, 0, 1)).toBe(false);
    expect(isValidCalendarDate(2026, 13, 1)).toBe(false);
  });

  it('rechaza un día fuera de rango', () => {
    expect(isValidCalendarDate(2026, 1, 0)).toBe(false);
    expect(isValidCalendarDate(2026, 2, 30)).toBe(false);
  });

  it('distingue los años bisiestos', () => {
    expect(isValidCalendarDate(2024, 2, 29)).toBe(true);
    expect(isValidCalendarDate(2026, 2, 29)).toBe(false);
    expect(isValidCalendarDate(2000, 2, 29)).toBe(true);
    expect(isValidCalendarDate(1900, 2, 29)).toBe(false);
  });

  it('rechaza valores no enteros', () => {
    expect(isValidCalendarDate(2026.5, 10, 30)).toBe(false);
  });
});

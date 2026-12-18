import { describe, expect, it } from 'vitest';
import { formatDate } from './formatDate.js';

describe('formatDate', () => {
  it('convierte una fecha ISO al formato de pantalla', () => {
    expect(formatDate('2026-10-30')).toBe('30-10-2026');
  });

  it('acepta el 29 de febrero de un año bisiesto', () => {
    expect(formatDate('2024-02-29')).toBe('29-02-2024');
  });

  it('lanza un error con un formato inválido', () => {
    expect(() => formatDate('30-10-2026')).toThrow();
  });

  it('lanza un error con un día que no existe', () => {
    expect(() => formatDate('2026-02-30')).toThrow();
  });
});

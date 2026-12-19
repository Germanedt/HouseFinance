import { describe, expect, it } from 'vitest';
import { parseDisplayDate } from './parseDisplayDate.js';

describe('parseDisplayDate', () => {
  it('convierte una fecha de pantalla a ISO', () => {
    expect(parseDisplayDate('30-10-2026')).toBe('2026-10-30');
  });

  it('acepta el 29 de febrero de un año bisiesto', () => {
    expect(parseDisplayDate('29-02-2024')).toBe('2024-02-29');
  });

  it('devuelve null con un formato inválido', () => {
    expect(parseDisplayDate('2026-10-30')).toBeNull();
  });

  it('devuelve null con un día que no existe', () => {
    expect(parseDisplayDate('30-02-2026')).toBeNull();
  });

  it('devuelve null con un 29 de febrero fuera de año bisiesto', () => {
    expect(parseDisplayDate('29-02-2026')).toBeNull();
  });

  it('devuelve null con un texto vacío', () => {
    expect(parseDisplayDate('')).toBeNull();
  });
});

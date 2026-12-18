import { describe, expect, it } from 'vitest';
import { parseAmountToCents } from './parseAmountToCents.js';

describe('parseAmountToCents', () => {
  it('acepta la coma decimal', () => {
    expect(parseAmountToCents('243,17')).toBe(24_317);
  });

  it('acepta el punto decimal', () => {
    expect(parseAmountToCents('243.17')).toBe(24_317);
  });

  it('acepta un importe entero, sin decimales', () => {
    expect(parseAmountToCents('243')).toBe(24_300);
  });

  it('completa un único decimal con un cero', () => {
    expect(parseAmountToCents('243,1')).toBe(24_310);
  });

  it('acepta 0 €', () => {
    expect(parseAmountToCents('0')).toBe(0);
    expect(parseAmountToCents('0,00')).toBe(0);
  });

  it('rechaza más de dos decimales', () => {
    expect(parseAmountToCents('243,175')).toBeNull();
  });

  it('rechaza un texto vacío', () => {
    expect(parseAmountToCents('')).toBeNull();
  });

  it('rechaza un separador decimal sin dígitos detrás', () => {
    expect(parseAmountToCents('243,')).toBeNull();
  });

  it('rechaza un texto que no es un número', () => {
    expect(parseAmountToCents('abc')).toBeNull();
  });

  it('rechaza un importe negativo', () => {
    expect(parseAmountToCents('-243,17')).toBeNull();
  });
});

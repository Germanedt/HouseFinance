import { describe, expect, it } from 'vitest';
import { formatCents } from './formatCents.js';

// `Intl.NumberFormat('es-ES', { style: 'currency' })` separa el símbolo con un espacio
// irrompible (U+00A0), no con un espacio normal (U+0020): se usa aquí para que las
// comparaciones coincidan con lo que devuelve `formatCents`.
const NBSP = '\u00A0';

describe('formatCents', () => {
  it('formatea céntimos con separador de miles y coma decimal', () => {
    expect(formatCents(243_117)).toBe(`2.431,17${NBSP}€`);
  });

  it('agrupa los miles también en cifras de cuatro dígitos', () => {
    expect(formatCents(225_000)).toBe(`2.250,00${NBSP}€`);
  });

  it('formatea 0 € con dos decimales', () => {
    expect(formatCents(0)).toBe(`0,00${NBSP}€`);
  });

  it('formatea importes de menos de un euro', () => {
    expect(formatCents(5)).toBe(`0,05${NBSP}€`);
  });
});

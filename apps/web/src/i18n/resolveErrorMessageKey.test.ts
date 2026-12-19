import { describe, expect, it } from 'vitest';
import { resolveErrorMessageKey } from './resolveErrorMessageKey.js';

describe('resolveErrorMessageKey', () => {
  it('devuelve el propio código para uno del catálogo', () => {
    expect(resolveErrorMessageKey('NOT_FOUND')).toBe('NOT_FOUND');
    expect(resolveErrorMessageKey('OBLIGATION_HAS_UNSETTLED_BILLS')).toBe(
      'OBLIGATION_HAS_UNSETTLED_BILLS',
    );
  });

  it('devuelve UNKNOWN para un código que no está en el catálogo', () => {
    expect(resolveErrorMessageKey('ALGO_QUE_NO_EXISTE')).toBe('UNKNOWN');
  });
});

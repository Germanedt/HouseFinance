import { ERROR_CATALOG, FIELD_ERROR_CODES } from '@hf/contracts';
import { describe, expect, it } from 'vitest';
import messages from '../../messages/es.json';

/**
 * F0-16 (criterio de aceptación): el catálogo de mensajes falla si a alguno de los códigos de
 * error o de campo de `@hf/contracts` le falta su texto en `errors` / `errors.fields`.
 */
describe('messages/es.json — cobertura de errors.*', () => {
  it('tiene un texto para cada código de ERROR_CATALOG', () => {
    const errorCodes = Object.keys(ERROR_CATALOG);
    const missing = errorCodes.filter(
      (code) => typeof messages.errors[code as keyof typeof messages.errors] !== 'string',
    );

    expect(missing).toStrictEqual([]);
  });

  it('tiene un texto para cada FIELD_ERROR_CODE', () => {
    const missing = FIELD_ERROR_CODES.filter(
      (code) => typeof messages.errors.fields[code] !== 'string',
    );

    expect(missing).toStrictEqual([]);
  });

  it('tiene un texto de respaldo para un código desconocido', () => {
    expect(typeof messages.errors.UNKNOWN).toBe('string');
  });
});

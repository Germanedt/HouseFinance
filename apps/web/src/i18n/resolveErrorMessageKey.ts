import { ERROR_CATALOG } from '@hf/contracts';

const KNOWN_ERROR_CODES = new Set<string>(Object.keys(ERROR_CATALOG));

/**
 * Traduce el `code` de un `ApiError` (F0-18) a la clave de `messages/es.json` (espacio de
 * nombres `errors`) que lo traduce: el propio código para uno del catálogo de
 * `@hf/contracts`, o `"UNKNOWN"` si la API devuelve un código que esta versión de la web
 * todavía no conoce. Uso típico: `useTranslations('errors')` y luego
 * `t(resolveErrorMessageKey(error.code))`.
 */
export function resolveErrorMessageKey(code: string): string {
  return KNOWN_ERROR_CODES.has(code) ? code : 'UNKNOWN';
}

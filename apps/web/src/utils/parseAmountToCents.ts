const CENTS_PER_UNIT = 100;
const MAX_DECIMAL_DIGITS = 2;

/** Un entero, opcionalmente seguido de coma o punto decimal y hasta dos decimales. */
const AMOUNT_PATTERN = /^(\d+)(?:[.,](\d{1,2}))?$/;

/**
 * Convierte lo que escribe el usuario (coma o punto decimal: `"243,17"` o `"243.17"`) a
 * céntimos enteros: `parseAmountToCents("243,17")` → `24317`. Devuelve `null` si el texto no
 * es un importe válido (vacío, con más de dos decimales, o con cualquier otro carácter).
 */
export function parseAmountToCents(input: string): number | null {
  const match = AMOUNT_PATTERN.exec(input.trim());
  if (match === null) {
    return null;
  }

  const integerPart = match[1] ?? '';
  const decimalPart = (match[2] ?? '').padEnd(MAX_DECIMAL_DIGITS, '0');

  return Number.parseInt(integerPart, 10) * CENTS_PER_UNIT + Number.parseInt(decimalPart, 10);
}

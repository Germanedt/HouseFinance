const CENTS_PER_UNIT = 100;

const CURRENCY_FORMATTER = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  // El CLDR de es-ES solo agrupa los miles a partir de cinco cifras enteras ("auto"); el
  // criterio de aceptación exige agruparlos ya en cifras de cuatro, así que se fuerza.
  useGrouping: 'always',
});

/**
 * Convierte céntimos enteros (lo que viaja en los contratos, `Cents`) al importe que ve el
 * usuario: `formatCents(243117)` → `"2.431,17 €"`. La agrupación de miles se fuerza también en
 * cifras de cuatro dígitos: `formatCents(225000)` → `"2.250,00 €"`.
 */
export function formatCents(cents: number): string {
  return CURRENCY_FORMATTER.format(cents / CENTS_PER_UNIT);
}

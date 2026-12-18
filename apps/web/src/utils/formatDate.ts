import { isValidCalendarDate } from './isValidCalendarDate.js';

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Convierte una fecha `LocalDate` de los contratos (`YYYY-MM-DD`) al formato que ve el
 * usuario: `formatDate("2026-10-30")` → `"30-10-2026"`. Los contratos ya garantizan una fecha
 * de calendario real, pero se valida igual por si llega un valor fuera de contrato.
 */
export function formatDate(isoDate: string): string {
  const match = ISO_DATE_PATTERN.exec(isoDate);
  if (match === null) {
    throw new Error(`Fecha ISO inválida: "${isoDate}"`);
  }

  const year = match[1] ?? '';
  const month = match[2] ?? '';
  const day = match[3] ?? '';

  if (
    !isValidCalendarDate(
      Number.parseInt(year, 10),
      Number.parseInt(month, 10),
      Number.parseInt(day, 10),
    )
  ) {
    throw new Error(`Fecha ISO inválida: "${isoDate}"`);
  }

  return `${day}-${month}-${year}`;
}

import { isValidCalendarDate } from './isValidCalendarDate.js';

const DISPLAY_DATE_PATTERN = /^(\d{2})-(\d{2})-(\d{4})$/;

/**
 * Convierte una fecha en el formato de pantalla (`DD-MM-YYYY`) a la `LocalDate` de los
 * contratos (`YYYY-MM-DD`): inversa de `formatDate`. Devuelve `null` si el texto no es una
 * fecha de calendario real (formato inválido o un día que no existe, como el 30 de febrero).
 */
export function parseDisplayDate(displayDate: string): string | null {
  const match = DISPLAY_DATE_PATTERN.exec(displayDate.trim());
  if (match === null) {
    return null;
  }

  const day = match[1] ?? '';
  const month = match[2] ?? '';
  const year = match[3] ?? '';

  if (
    !isValidCalendarDate(
      Number.parseInt(year, 10),
      Number.parseInt(month, 10),
      Number.parseInt(day, 10),
    )
  ) {
    return null;
  }

  return `${year}-${month}-${day}`;
}

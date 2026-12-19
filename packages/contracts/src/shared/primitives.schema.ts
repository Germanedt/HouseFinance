import { z } from 'zod';

/** Identificador UUID (ids de todas las entidades). */
export const IdSchema = z.uuid();
export type Id = z.infer<typeof IdSchema>;

/** Importe en céntimos de euro: entero mayor o igual que 0. */
export const CentsSchema = z.int().nonnegative();
export type Cents = z.infer<typeof CentsSchema>;

/** Fecha de calendario `YYYY-MM-DD`; rechaza fechas inexistentes como `2026-02-30`. */
export const LocalDateSchema = z.iso.date();
export type LocalDate = z.infer<typeof LocalDateSchema>;

/** Mes `YYYY-MM`, con el mes entre 01 y 12. */
export const YearMonthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, {
  message: 'Expected YYYY-MM',
});
export type YearMonth = z.infer<typeof YearMonthSchema>;

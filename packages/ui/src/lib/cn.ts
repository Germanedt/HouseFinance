import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Combina clases condicionales y resuelve conflictos de Tailwind (último valor gana). */
export function cn(...inputs: readonly ClassValue[]): string {
  return twMerge(clsx(inputs));
}

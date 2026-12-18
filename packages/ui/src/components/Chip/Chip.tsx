import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn.js';

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  readonly selected?: boolean;
};

/** Chip seleccionable: filtros de tipo (Actores, Obligaciones), chips de responsable, etc. */
export function Chip({
  selected = false,
  className,
  type = 'button',
  ...props
}: ChipProps): React.JSX.Element {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        selected
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground hover:bg-muted',
        className,
      )}
      {...props}
    />
  );
}

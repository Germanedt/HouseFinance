import { cn } from '../../lib/cn.js';

export type ProgressBarProps = {
  /** 0 a 100. Fuera de rango se recorta. */
  readonly percent: number;
  /** Texto accesible, p. ej. "62% pagado". */
  readonly label: string;
  readonly className?: string;
};

export function ProgressBar({ percent, label, className }: ProgressBarProps): React.JSX.Element {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width]"
        style={{ width: `${String(clamped)}%` }}
      />
    </div>
  );
}

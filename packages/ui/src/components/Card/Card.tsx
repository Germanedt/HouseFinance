import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn.js';

export type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps): React.JSX.Element {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-sm',
        className,
      )}
      {...props}
    />
  );
}

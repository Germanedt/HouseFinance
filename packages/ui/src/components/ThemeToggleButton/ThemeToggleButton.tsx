'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '../../lib/cn.js';

const STORAGE_KEY = 'hf-theme';

type Theme = 'light' | 'dark';

function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

function readStoredTheme(): Theme | null {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === 'light' || stored === 'dark' ? stored : null;
}

export type ThemeToggleButtonProps = {
  /** Texto accesible cuando el botón pasa a modo claro. */
  readonly switchToLightLabel: string;
  /** Texto accesible cuando el botón pasa a modo oscuro. */
  readonly switchToDarkLabel: string;
  readonly className?: string;
};

/** Botón flotante para cambiar entre modo claro y oscuro; recuerda la elección (F0-14, F0-15). */
export function ThemeToggleButton({
  switchToLightLabel,
  switchToDarkLabel,
  className,
}: ThemeToggleButtonProps): React.JSX.Element {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const stored = readStoredTheme();
    const initial: Theme =
      stored ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(initial);
    applyTheme(initial);
  }, []);

  function toggle(): void {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? switchToLightLabel : switchToDarkLabel}
      className={cn(
        'fixed bottom-20 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      {theme === 'dark' ? (
        <Sun aria-hidden="true" size={20} />
      ) : (
        <Moon aria-hidden="true" size={20} />
      )}
    </button>
  );
}

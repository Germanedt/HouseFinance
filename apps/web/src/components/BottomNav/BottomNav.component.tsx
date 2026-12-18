'use client';

import { cn } from '@hf/ui';
import { Calendar, House, Landmark, PiggyBank, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentType } from 'react';
import styles from './BottomNav.style.module.css';

type NavItem = {
  readonly href: string;
  readonly messageKey: 'home' | 'today' | 'obligations' | 'incomes' | 'actors';
  readonly Icon: ComponentType<{ readonly size?: number; readonly 'aria-hidden'?: boolean }>;
};

const ITEMS: readonly NavItem[] = [
  { href: '/home', messageKey: 'home', Icon: House },
  { href: '/today', messageKey: 'today', Icon: Calendar },
  { href: '/obligations', messageKey: 'obligations', Icon: Landmark },
  { href: '/incomes', messageKey: 'incomes', Icon: PiggyBank },
  { href: '/actors', messageKey: 'actors', Icon: Users },
];

/**
 * Barra inferior con las cinco pantallas privadas (F0-15). Ejemplo de Client Component con
 * next-intl (F0-16): `useTranslations` lee `common.nav` a través del `NextIntlClientProvider`
 * del layout raíz, al contrario que un Server Component, que no lo necesita.
 */
export function BottomNav(): React.JSX.Element {
  const t = useTranslations('common.nav');
  const pathname = usePathname();

  return (
    <nav className={styles['nav']} aria-label={t('label')}>
      {ITEMS.map(({ href, messageKey, Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(styles['item'], active && styles['itemActive'])}
          >
            <Icon aria-hidden size={22} />
            <span>{t(messageKey)}</span>
          </Link>
        );
      })}
    </nav>
  );
}

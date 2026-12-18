'use client';

import { BottomNav } from '@/components/BottomNav';
import { getStoredRefreshToken } from '@/session/tokenStorage';
import { ThemeToggleButton } from '@hf/ui';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';

export type PrivateLayoutProps = {
  readonly children: ReactNode;
};

/**
 * `localStorage` no avisa de sus propios cambios en la misma pestaña, pero `useSyncExternalStore`
 * exige una función de suscripción: el evento `storage` cubre el caso de otra pestaña cerrando
 * sesión, y el snapshot se reevalúa en cada render para el caso de la misma pestaña.
 */
function subscribeToStoredSession(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
  };
}

function getStoredSessionSnapshot(): boolean {
  return getStoredRefreshToken() !== null;
}

function getServerSessionSnapshot(): boolean {
  return false;
}

/**
 * Protege las pantallas privadas (F0-15): sin un token de refresco guardado, redirige a
 * `/login`. Es una comprobación provisional en el cliente; F1-05 la sustituye por la
 * comprobación real contra la sesión.
 */
export default function PrivateLayout({ children }: PrivateLayoutProps): React.JSX.Element | null {
  const router = useRouter();
  const t = useTranslations('common.theme');
  const hasSession = useSyncExternalStore(
    subscribeToStoredSession,
    getStoredSessionSnapshot,
    getServerSessionSnapshot,
  );

  useEffect(() => {
    if (!hasSession) {
      router.replace('/login');
    }
  }, [hasSession, router]);

  if (!hasSession) {
    return null;
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background pb-16">
      <main className="flex-1">{children}</main>
      <BottomNav />
      <ThemeToggleButton
        switchToLightLabel={t('switchToLight')}
        switchToDarkLabel={t('switchToDark')}
      />
    </div>
  );
}

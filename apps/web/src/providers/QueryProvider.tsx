'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import type { ReactNode } from 'react';

export type QueryProviderProps = {
  readonly children: ReactNode;
};

/**
 * Proveedor de TanStack Query de toda la web (F0-18). El cliente se crea con `useState` (no
 * como una constante de módulo) para que cada visitante tenga el suyo: una constante de
 * módulo compartiría la caché entre peticiones distintas si este árbol llegara a
 * renderizarse en el servidor.
 */
export function QueryProvider({ children }: QueryProviderProps): React.JSX.Element {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Los datos de HouseFinance cambian con lo que el propio usuario registra, no
            // con eventos externos: evita refetches en cada cambio de pestaña.
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

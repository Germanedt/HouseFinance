/**
 * Fábrica central de claves de caché de TanStack Query (F0-18). Cada feature que añada
 * datos a la caché define aquí su rama, como `session` de ejemplo: así ninguna pantalla
 * construye un array de clave a mano, y una clave usada para leer y para invalidar nunca se
 * desincroniza. Las fases siguientes (actores, obligaciones, recibos…) añaden las suyas.
 */
export const queryKeys = {
  session: {
    current: () => ['session', 'current'] as const,
  },
} as const;

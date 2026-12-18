import { createApiClient, type ApiClient } from '@hf/contracts';
import { getAccessToken } from '../session/accessTokenStore.js';

/**
 * Instancia única del cliente de `@hf/contracts` para toda la web (F0-18): cada
 * `*.service.ts` de cada feature lo importa de aquí en vez de crear el suyo. Toma el token
 * de acceso del almacén en memoria en cada petición (nunca una copia fija), así que recoge
 * sin más el token que deje `SignIn` o `RefreshSession` (fase 1). `apps/web` no tiene una
 * carpeta `api/` en la estructura de la skill; se crea aquí porque es la única pieza
 * compartida entre todas las features que no encaja en `session/`, `utils/` ni `components/`.
 */
// Next.js solo sustituye una variable NEXT_PUBLIC_ por su valor en el código que llega al
// navegador cuando se accede con notación de punto (lo reemplaza en el propio código fuente
// al compilar); con corchetes el valor nunca llega al bundle del cliente. Choca con
// `noPropertyAccessFromIndexSignature`, así que este acceso concreto lo necesita con punto.
// @ts-expect-error -- ver el comentario de arriba: el acceso debe ser con punto, no con corchetes.
const apiBaseUrl: string | undefined = process.env.NEXT_PUBLIC_API_BASE_URL;

export const apiClient: ApiClient = createApiClient({
  baseUrl: apiBaseUrl ?? '',
  getAccessToken,
});

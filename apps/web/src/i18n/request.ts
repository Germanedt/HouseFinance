// Configuración de next-intl (F0-16). Idioma único "es", sin prefijo en la URL: no hay
// enrutado por idioma (`routing.ts`), solo esta función que da el idioma y los textos de
// cada petición. `messages/es.json` es la única fuente de textos: ningún componente lleva
// texto fijo.
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  const messages = (await import('../../messages/es.json')).default;
  return {
    locale: 'es',
    messages,
  };
});

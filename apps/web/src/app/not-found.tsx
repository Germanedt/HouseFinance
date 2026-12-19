import { getTranslations } from 'next-intl/server';

// Ejemplo de Server Component con next-intl (F0-16): `getTranslations` lee el namespace
// `notFound` de `messages/es.json` sin pasar por el proveedor de cliente, y `t('body', { page })`
// interpola el valor en el texto (`"No encontramos \"{page}\"…"`).
export default async function NotFoundPage(): Promise<React.JSX.Element> {
  const t = await getTranslations('notFound');

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2 p-6 text-center">
      <h1 className="text-xl font-semibold text-foreground">{t('title')}</h1>
      <p className="text-muted-foreground">{t('body', { page: 'esa página' })}</p>
    </main>
  );
}

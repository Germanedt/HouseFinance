import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { Manrope } from 'next/font/google';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { QueryProvider } from '../providers/QueryProvider';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Finanzas del hogar',
};

export type RootLayoutProps = {
  readonly children: ReactNode;
};

export default async function RootLayout({
  children,
}: RootLayoutProps): Promise<React.JSX.Element> {
  // `getLocale`/`getMessages` leen la configuración de `i18n/request.ts` (F0-16): como solo hay
  // un idioma, siempre son "es" y `messages/es.json`. El proveedor los deja disponibles para los
  // Client Components (`useTranslations`); los Server Components los leen sin él (`getTranslations`).
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={manrope.variable}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <QueryProvider>{children}</QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // @hf/ui se publica como TypeScript sin transpilar; Next debe compilarlo igual que el código propio.
  transpilePackages: ['@hf/ui'],
};

export default withNextIntl(nextConfig);

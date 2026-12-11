import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      // Force the non-www apex as the canonical host (Google sees both www and
      // non-www; this collapses them to one URL to avoid duplicate indexing).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.mokotowskiepark.com' }],
        destination: 'https://mokotowskiepark.com/:path*',
        permanent: true,
      },
      // Redirect plain HTTP to HTTPS at the edge equivalent.
      {
        source: '/:path*',
        has: [
          { type: 'host', value: 'mokotowskiepark.com' },
          { type: 'header', key: 'x-forwarded-proto', value: 'http' },
        ],
        destination: 'https://mokotowskiepark.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);

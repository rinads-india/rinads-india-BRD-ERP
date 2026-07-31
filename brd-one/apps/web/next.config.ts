import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@brd-one/domain-crm',
    '@brd-one/domain-customercare',
    '@brd-one/domain-sales',
    '@brd-one/shared',
    '@brd-one/ui',
  ],
};

export default nextConfig;

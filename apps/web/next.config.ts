import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // argon2 ships prebuilt native bindings resolved via node-gyp-build at
  // runtime; bundling it into the webpack server chunk breaks the relative
  // path lookup for its `prebuilds/` directory, so keep it a real
  // `require()` against node_modules instead.
  serverExternalPackages: ['argon2'],
  transpilePackages: [
    '@brd-one/auth',
    '@brd-one/config',
    '@brd-one/dealer-network',
    '@brd-one/domain-billing',
    '@brd-one/domain-assets',
    '@brd-one/domain-ai',
    '@brd-one/domain-crm',
    '@brd-one/domain-customercare',
    '@brd-one/domain-delivery',
    '@brd-one/domain-finance',
    '@brd-one/domain-hr',
    '@brd-one/domain-insurance',
    '@brd-one/domain-marketing',
    '@brd-one/domain-platform',
    '@brd-one/domain-procurement',
    '@brd-one/domain-rto',
    '@brd-one/domain-sales',
    '@brd-one/domain-stock',
    '@brd-one/domain-workshop',
    '@brd-one/events',
    '@brd-one/shared',
    '@brd-one/ui',
    '@brd-one/workflow',
  ],
  webpack: (config) => {
    config.resolve.extensionAlias = {
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.jsx': ['.tsx', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
      '.cjs': ['.cts', '.cjs'],
    };
    return config;
  },
};

export default nextConfig;

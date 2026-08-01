import type { NextConfig } from 'next';

const basePath = process.env.NEXT_BASE_PATH || '';

const nextConfig: NextConfig = {
  basePath,
  transpilePackages: ['@brd-one/dealer-network'],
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

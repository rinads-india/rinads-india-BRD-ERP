import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const root = fileURLToPath(new URL('.', import.meta.url));
const aliases = {
  '@brd-one/auth': `${root}packages/auth/src/index.ts`,
  '@brd-one/database': `${root}packages/database/src/index.ts`,
  '@brd-one/domain-crm': `${root}packages/domain-crm/src/index.ts`,
  '@brd-one/domain-customercare': `${root}packages/domain-customercare/src/index.ts`,
  '@brd-one/domain-sales': `${root}packages/domain-sales/src/index.ts`,
  '@brd-one/events': `${root}packages/events/src/index.ts`,
  '@brd-one/shared': `${root}packages/shared/src/index.ts`,
  '@': `${root}apps/web/src`,
};

export default defineConfig({
  resolve: {
    alias: aliases,
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
    projects: [
      {
        resolve: {
          alias: aliases,
        },
        test: {
          name: 'unit',
          include: ['tests/unit/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        resolve: {
          alias: aliases,
        },
        test: {
          name: 'integration',
          include: ['tests/integration/**/*.test.ts'],
          environment: 'node',
        },
      },
    ],
  },
});

import { afterEach, describe, expect, it } from 'vitest';

import { createCompositionRoot } from '../../apps/web/src/server/composition-root';

const originalDatabaseUrl = process.env.DATABASE_URL;

describe('composition root mode selection', () => {
  afterEach(() => {
    if (originalDatabaseUrl === undefined) {
      delete process.env.DATABASE_URL;
    } else {
      process.env.DATABASE_URL = originalDatabaseUrl;
    }
  });

  it('uses in-memory adapters when DATABASE_URL is not configured', () => {
    delete process.env.DATABASE_URL;

    const root = createCompositionRoot();

    expect(root.mode).toBe('memory');
  });
});

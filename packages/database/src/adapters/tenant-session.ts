import { sql } from "drizzle-orm";

import type { Database } from "../client.js";

export async function setTenantSession(db: Database, tenantId: string): Promise<void> {
  await db.execute(sql`select set_config('app.tenant_id', ${tenantId}, true)`);
}

export async function runWithTenantSession<T>(
  db: Database,
  tenantId: string,
  fn: (db: Database) => Promise<T>,
): Promise<T> {
  return db.transaction(async (transaction) => {
    await setTenantSession(transaction as unknown as Database, tenantId);
    return fn(transaction as unknown as Database);
  });
}

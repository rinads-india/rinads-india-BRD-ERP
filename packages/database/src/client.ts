import "dotenv/config";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema/index.js";

const createQueryClient = (databaseUrl: string) =>
  postgres(databaseUrl, {
    prepare: false,
  });

const createDatabase = (databaseUrl: string) =>
  drizzle(createQueryClient(databaseUrl), {
    schema,
  });

export type Database = ReturnType<typeof createDatabase>;

let queryClient: postgres.Sql | undefined;
let database: Database | undefined;

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getDb(): Database {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required to initialize the database client");
  }

  if (!database || !queryClient) {
    queryClient = createQueryClient(databaseUrl);
    database = drizzle(queryClient, {
      schema,
    });
  }

  return database;
}

export const db = new Proxy({} as Database, {
  get(_target, property, receiver) {
    return Reflect.get(getDb() as object, property, receiver);
  },
});

export async function withTenantContext<T>(
  tenantId: string,
  fn: (db: Database) => Promise<T>,
): Promise<T> {
  return getDb().transaction(async (transaction) => {
    await transaction.execute(sql`select set_config('app.tenant_id', ${tenantId}, true)`);
    return fn(transaction as unknown as Database);
  });
}

export async function closeDatabase(): Promise<void> {
  if (!queryClient) {
    return;
  }

  await queryClient.end();
  queryClient = undefined;
  database = undefined;
}

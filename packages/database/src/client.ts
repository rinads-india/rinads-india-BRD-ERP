import "dotenv/config";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema/index.js";

type RuntimeSchema = Record<string, never>;
const runtimeSchema = schema as unknown as RuntimeSchema;

const createQueryClient = (databaseUrl: string) =>
  postgres(databaseUrl, {
    prepare: false,
  });

const createDatabase = (client: postgres.Sql) =>
  drizzle<RuntimeSchema>(client, {
    schema: runtimeSchema,
  });

export type Database = PostgresJsDatabase<RuntimeSchema> & { $client: postgres.Sql };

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
    database = createDatabase(queryClient);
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
  return getDb().transaction(async (transaction: unknown) => {
    const tenantTransaction = transaction as Database;
    await tenantTransaction.execute(sql`select set_config('app.tenant_id', ${tenantId}, true)`);
    return fn(tenantTransaction);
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

import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema/index.js";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to initialize the database client");
}

export const queryClient = postgres(databaseUrl, {
  prepare: false,
});

export const db = drizzle(queryClient, {
  schema,
});

export type Database = typeof db;

export async function closeDatabase(): Promise<void> {
  await queryClient.end();
}

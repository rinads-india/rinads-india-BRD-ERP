import "dotenv/config";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to run migrations");
}

const migrationClient = postgres(databaseUrl, {
  max: 1,
});

try {
  await migrate(drizzle(migrationClient), {
    migrationsFolder: process.env.DRIZZLE_MIGRATIONS_FOLDER ?? "drizzle",
  });
} finally {
  await migrationClient.end();
}

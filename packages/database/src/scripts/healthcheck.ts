import "dotenv/config";
import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required for database readiness checks");
}

const sql = postgres(databaseUrl, {
  max: 1,
  prepare: false,
});

try {
  const [result] = await sql<{ ready: number }[]>`select 1 as ready`;

  if (result?.ready !== 1) {
    throw new Error("Database readiness check returned an unexpected result");
  }

  console.info("Database readiness check passed.");
} finally {
  await sql.end();
}

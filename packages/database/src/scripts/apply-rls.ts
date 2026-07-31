import "dotenv/config";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to apply RLS policies");
}

const rlsDirectory = fileURLToPath(new URL("../../sql/rls", import.meta.url));
const sqlClient = postgres(databaseUrl, {
  max: 1,
  prepare: false,
});

try {
  const files = (await readdir(rlsDirectory))
    .filter((fileName) => fileName.endsWith(".sql"))
    .sort();

  if (files.length === 0) {
    console.info(`No RLS SQL files found in ${rlsDirectory}`);
  }

  for (const fileName of files) {
    const filePath = `${rlsDirectory}/${fileName}`;
    const statement = await readFile(filePath, "utf8");

    console.info(`Applying RLS SQL: ${fileName}`);
    await sqlClient.unsafe(statement);
  }

  console.info(`Applied ${files.length} RLS SQL file(s).`);
} finally {
  await sqlClient.end();
}

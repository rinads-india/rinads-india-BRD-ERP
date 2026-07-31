#!/usr/bin/env node
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schemaDir = path.join(rootDir, 'packages', 'database', 'src', 'schema');

/** Count real table definitions (pgTable + domain table helpers that wrap pgTable). */
const TABLE_PATTERNS = [
  /\bpgTable\s*\(/g,
  /\bprocurementTable\s*\(/g,
  /\bassetTable\s*\(/g,
];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.ts')) {
      files.push(fullPath);
    }
  }

  return files;
}

const files = (await walk(schemaDir)).sort();
let total = 0;

for (const file of files) {
  const source = await readFile(file, 'utf8');
  // Helpers define a wrapper that contains one pgTable( template — don't double-count
  // the wrapper's internal pgTable when the file only exports the factory.
  const isHelperFactory = /_helpers\.ts$/.test(file);
  let count = 0;

  for (const pattern of TABLE_PATTERNS) {
    pattern.lastIndex = 0;
    const matches = source.match(pattern)?.length ?? 0;
    if (pattern.source.includes('pgTable') && isHelperFactory) {
      // Factory file's internal pgTable is not a business table.
      continue;
    }
    if (pattern.source.includes('pgTable') && !isHelperFactory) {
      count += matches;
    } else if (!pattern.source.includes('pgTable')) {
      count += matches;
    }
  }

  if (count > 0) {
    total += count;
    console.log(`${path.relative(rootDir, file)}: ${count}`);
  }
}

console.log(`Total table definitions: ${total}`);

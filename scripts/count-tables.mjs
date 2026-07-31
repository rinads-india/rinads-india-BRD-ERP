#!/usr/bin/env node
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schemaDir = path.join(rootDir, 'packages', 'database', 'src', 'schema');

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
  const count = source.match(/\bpgTable\s*\(/g)?.length ?? 0;

  if (count > 0) {
    total += count;
    console.log(`${path.relative(rootDir, file)}: ${count}`);
  }
}

console.log(`Total pgTable definitions: ${total}`);

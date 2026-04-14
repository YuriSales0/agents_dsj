import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { pool } from '../src/index.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const migrationsDir = join(__dirname, '..', 'migrations');

async function run(): Promise<void> {
  const files = (await readdir(migrationsDir)).filter((f) => f.endsWith('.sql')).sort();
  for (const file of files) {
    const path = join(migrationsDir, file);
    const sql = await readFile(path, 'utf8');
    // eslint-disable-next-line no-console
    console.log(`[migrate] aplicando ${file}`);
    await pool.query(sql);
  }
  // eslint-disable-next-line no-console
  console.log('[migrate] concluido');
  await pool.end();
}

run().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[migrate] erro:', err);
  process.exit(1);
});

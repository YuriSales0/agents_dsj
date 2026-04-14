import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { pool } from '../src/index.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedsDir = join(__dirname, '..', 'seeds');

async function run(): Promise<void> {
  const files = (await readdir(seedsDir)).filter((f) => f.endsWith('.sql')).sort();
  for (const file of files) {
    const path = join(seedsDir, file);
    const sql = await readFile(path, 'utf8');
    // eslint-disable-next-line no-console
    console.log(`[seed] aplicando ${file}`);
    await pool.query(sql);
  }
  // eslint-disable-next-line no-console
  console.log('[seed] concluido');
  await pool.end();
}

run().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[seed] erro:', err);
  process.exit(1);
});

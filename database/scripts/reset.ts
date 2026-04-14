import { pool } from '../src/index.js';

async function run(): Promise<void> {
  // eslint-disable-next-line no-console
  console.log('[reset] dropando tabelas...');
  await pool.query(`
    DROP VIEW IF EXISTS v_store_gate_open;
    DROP TABLE IF EXISTS approval_queue CASCADE;
    DROP TABLE IF EXISTS rules CASCADE;
    DROP TABLE IF EXISTS decisions CASCADE;
    DROP TABLE IF EXISTS store_gate CASCADE;
  `);
  // eslint-disable-next-line no-console
  console.log('[reset] concluido');
  await pool.end();
}

run().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[reset] erro:', err);
  process.exit(1);
});

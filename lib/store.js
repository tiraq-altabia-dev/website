/**
 * Persistence. With DATABASE_URL (Neon Postgres) every collection is one jsonb row in app_state.
 * Without it, falls back to data/db.json (local dev). Only changed collections are written.
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const DB_FILE = path.join(__dirname, '..', 'data', 'db.json');
let pool = null, snap = {}, chain = Promise.resolve(), lastError = null;

function mkPool() {
  const { Pool } = require('pg');
  const url = new URL(process.env.DATABASE_URL);
  url.searchParams.delete('sslmode'); url.searchParams.delete('channel_binding');
  const local = /^(localhost|127\.0\.0\.1)$/.test(url.hostname);
  return new Pool({ connectionString: url.toString(), ssl: local ? false : { rejectUnauthorized: true }, max: 4, idleTimeoutMillis: 20000, connectionTimeoutMillis: 15000 });
}
async function init() {
  if (!process.env.DATABASE_URL) return 'file';
  pool = global.__TEST_PG_POOL || mkPool();
  await pool.query('CREATE TABLE IF NOT EXISTS app_state (key text PRIMARY KEY, value jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())');
  return 'postgres';
}
async function load() {
  if (pool) {
    const r = await pool.query('SELECT key, value FROM app_state');
    if (!r.rows.length) return null;
    const db = {}; r.rows.forEach(x => { db[x.key] = x.value; snap[x.key] = JSON.stringify(x.value); });
    return db;
  }
  return fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) : null;
}
function save(db) {
  if (!pool) { try { fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2)); } catch (e) { lastError = e; } return Promise.resolve(); }
  // serialize snapshots now (sync) so later mutations do not race with the write
  const changed = [];
  for (const k of Object.keys(db)) { const s = JSON.stringify(db[k]); if (snap[k] !== s) changed.push([k, s]); }
  if (!changed.length) return chain;
  changed.forEach(([k, s]) => { snap[k] = s; });
  chain = chain.then(async () => {
    for (const [k, s] of changed) await pool.query('INSERT INTO app_state(key,value,updated_at) VALUES($1,$2::jsonb,now()) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value, updated_at=now()', [k, s]);
    lastError = null;
  }).catch(e => { lastError = e; changed.forEach(([k]) => { delete snap[k]; }); console.error('[store] save failed:', e.message); try { require('./monitor').capture(e); } catch {} });
  return chain;
}
async function ping() { if (!pool) return { mode: 'file', ok: true }; try { await pool.query('SELECT 1'); return { mode: 'postgres', ok: !lastError }; } catch (e) { return { mode: 'postgres', ok: false }; } }
module.exports = { init, load, save, ping, flush: () => chain, mode: () => (pool ? 'postgres' : 'file') };

// src/db/dbService.js
// Compatível com dois modos de export do index.js:
// 1) { pool } (modo simples)
// 2) { master, slaves } (modo replicação)
const db = require('./index');
const LOG = String(process.env.DB_LOG_QUERIES || '').toLowerCase() === 'true';

function getPoolInfo(pool) {
  const opts = pool && pool.options ? pool.options : {};
  return {
    host: opts.host,
    database: opts.database,
    port: opts.port,
    user: opts.user,
    ssl: Boolean(opts.ssl),
  };
}

let slaveIndex = 0;

function getReadPool() {
  if (db.pool) return db.pool; // modo simples
  if (db.slaves && db.slaves.length > 0) {
    const pool = db.slaves[slaveIndex % db.slaves.length];
    slaveIndex = (slaveIndex + 1) % db.slaves.length;
    return pool;
  }
  // fallback para master
  return db.master;
}

function getWritePool() {
  if (db.pool) return db.pool; // modo simples
  return db.master; // replicação
}

const queryRead = async (sql, params) => {
  const pool = getReadPool();
  if (!pool) throw new Error('Database read pool not configured');
  if (LOG) {
    const info = getPoolInfo(pool);
    console.log('[DB READ]', { ...info });
  }
  return pool.query(sql, params);
};

const queryWrite = async (sql, params) => {
  const pool = getWritePool();
  if (!pool) throw new Error('Database write pool not configured');
  if (LOG) {
    const info = getPoolInfo(pool);
    console.log('[DB WRITE]', { ...info });
  }
  return pool.query(sql, params);
};

module.exports = { queryRead, queryWrite };

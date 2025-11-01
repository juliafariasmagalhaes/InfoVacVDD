// src/db/index.js
const { Pool } = require('pg');
require('dotenv').config();

// Constrói a configuração do Pool com SSL dinâmico (modo simples)
function buildPool(prefix, fallbackConnectionStringEnv) {
  const connectionString = process.env[fallbackConnectionStringEnv];

  // Se houver uma connection string completa (ex.: Render DATABASE_URL), usa ela
  if (connectionString) {
    // Decide SSL baseado em DB_SSL (true/false) ou infere pelo host contido na URL
    const sslEnv = (process.env[`${prefix}_SSL`] ?? process.env.DB_SSL ?? '').toString().toLowerCase();
    const inferredSsl = /(render|aws|amazonaws|gcp|googleapis|azure)/.test(connectionString.toLowerCase());
    const useSsl = sslEnv === 'true' || (sslEnv === '' && inferredSsl);

    return new Pool({
      connectionString,
      ssl: useSsl ? { rejectUnauthorized: false } : false,
    });
  }

  // Caso sem connection string, usa campos separados e garante que sejam strings
  const cfg = {
    user: String(process.env[`${prefix}_USER`] ?? ''),
    host: String(process.env[`${prefix}_HOST`] ?? ''),
    database: String(process.env[`${prefix}_NAME`] ?? ''),
    password: String(process.env[`${prefix}_PASSWORD`] ?? ''),
    port: Number(process.env[`${prefix}_PORT`] || 5432),
  };

  // Decide SSL: prioridade para variável específica do prefixo, depois DB_SSL geral,
  // senão tenta inferir pelo host (Render/AWS/GCP/Azure costumam exigir SSL)
  const sslEnv = (process.env[`${prefix}_SSL`] ?? process.env.DB_SSL ?? '').toString().toLowerCase();
  const host = (cfg.host || '').toLowerCase();
  const inferredSsl = /(render|aws|amazonaws|gcp|googleapis|azure)/.test(host);
  const useSsl = sslEnv === 'true' || (sslEnv === '' && inferredSsl);

  cfg.ssl = useSsl ? { rejectUnauthorized: false } : false;

  return new Pool(cfg);
}

// MODO OBRIGATÓRIO: REPLICAÇÃO (master + slaves)
// Se DB_REPLICATION !== true, falhamos explicitamente para evitar cair em modo simples
const replicationEnabled = String(process.env.DB_REPLICATION || '').toLowerCase() === 'true';
if (!replicationEnabled) {
  throw new Error('DB_REPLICATION deve ser true. Configure o .env para replicação (master + slaves).');
}

// Master: usa DATABASE_URL_MASTER ou variáveis DB_MASTER_*
const master = buildPool('DB_MASTER', 'DATABASE_URL_MASTER');

// Slaves: suportamos até 2 via variáveis DB_SLAVE1_* e DB_SLAVE2_* ou URLs DATABASE_URL_SLAVE1/2
const slave1 = buildPool('DB_SLAVE1', 'DATABASE_URL_SLAVE1');
const slave2 = buildPool('DB_SLAVE2', 'DATABASE_URL_SLAVE2');

// Apenas inclui pools válidos (quando host/credenciais foram fornecidas)
const slaves = [slave1, slave2].filter(Boolean);

if (!master) {
  throw new Error('Pool master não configurado. Defina DATABASE_URL_MASTER ou DB_MASTER_* no .env');
}
if (!slaves.length) {
  throw new Error('Nenhum slave configurado. Defina ao menos DATABASE_URL_SLAVE1 (ou DB_SLAVE1_*) no .env');
}

module.exports = { master, slaves };



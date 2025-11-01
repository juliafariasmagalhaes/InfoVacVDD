const { queryWrite } = require('../db/dbService');

/**
 * Atualiza ou insere status de vacina em uma UBS (upsert).
 * @param {Object} params
 * @param {number} params.ubsId - ID da UBS
 * @param {number} params.vacinaId - ID da vacina
 * @param {string} params.status - Novo status
 */
const vacinasUpdateStatusRepository = async ({ ubsId, vacinaId, status }) => {
  const sql = `
    INSERT INTO disponibilidade_vacinas (id_ubs, id_vacina, status)
    VALUES ($1, $2, $3)
    ON CONFLICT (id_ubs, id_vacina)
    DO UPDATE SET status = EXCLUDED.status
    RETURNING *
  `;
  const updated = await queryWrite(sql, [ubsId, vacinaId, status]);
  return updated.rows[0];
};

module.exports = { vacinasUpdateStatusRepository };

const { queryWrite } = require('../db/dbService');

/**
 * Insere um novo registro no histórico de atualizações.
 * @param {Object} params
 * @param {number} params.ubsId
 * @param {number} params.vacinaId
 * @param {number} params.funcionarioId
 * @param {string} params.statusAnterior
 * @param {string} params.statusAtual
 */
const historicoInsertRepository = async ({ ubsId, vacinaId, funcionarioId, statusAnterior, statusAtual }) => {
  const sql = `
    INSERT INTO historico_atualizacoes
      (id_funcionario, id_ubs, id_vacina, status_anterior, status_atual, data, hora)
    VALUES ($1, $2, $3, $4, $5, CURRENT_DATE, CURRENT_TIME)
    RETURNING id
  `;
  const result = await queryWrite(sql, [funcionarioId, ubsId, vacinaId, statusAnterior, statusAtual]);
  return result.rows[0];
};

module.exports = { historicoInsertRepository };

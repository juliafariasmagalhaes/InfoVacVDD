const { queryRead } = require('../db/dbService');

/**
 * Retorna o histórico de atualizações de uma UBS com paginação.
 * @param {number} ubsId - ID da UBS
 * @param {number} limit - Quantidade de registros por página (padrão: 20)
 * @param {number} offset - Deslocamento (padrão: 0)
 */
const historicoGetByUBSRepository = async (ubsId, limit = 20, offset = 0) => {
  const sql = `
    SELECT 
      ha.id,
      f.nome AS nome_funcionario,
      v.nome AS nome_vacina,
      ha.status_anterior,
      ha.status_atual,
      ha.data,
      ha.hora
    FROM historico_atualizacoes ha
    JOIN funcionarios f ON ha.id_funcionario = f.id
    JOIN vacinas v ON ha.id_vacina = v.id
    WHERE ha.id_ubs = $1
    ORDER BY ha.data DESC, ha.hora DESC
    LIMIT $2 OFFSET $3
  `;
  const result = await queryRead(sql, [ubsId, limit, offset]);
  return result.rows;
};

module.exports = { historicoGetByUBSRepository };

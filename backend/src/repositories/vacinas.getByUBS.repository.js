const { queryRead } = require('../db/dbService');

/**
 * Retorna vacinas disponíveis em uma UBS com paginação opcional.
 * @param {number} ubsId - ID da UBS
 * @param {number} limit - Quantidade por página (padrão: 50)
 * @param {number} offset - Deslocamento
 */
const vacinasGetByUBSRepository = async (ubsId, limit = 50, offset = 0) => {
  const sql = `
    SELECT 
      v.id, 
      v.nome, 
      dv.status
    FROM vacinas v
    JOIN disponibilidade_vacinas dv ON v.id = dv.id_vacina
    WHERE dv.id_ubs = $1
    ORDER BY v.nome
    LIMIT $2 OFFSET $3
  `;
  const result = await queryRead(sql, [ubsId, limit, offset]);
  return result.rows;
};

module.exports = { vacinasGetByUBSRepository };

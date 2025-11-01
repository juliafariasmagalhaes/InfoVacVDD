const { queryRead } = require('../db/dbService');

/**
 * Lista os funcionários de uma UBS específica com paginação.
 * @param {number} ubsId - ID da UBS
 * @param {number} limit - Quantidade por página
 * @param {number} offset - Deslocamento
 */
const funcionariosGetByUBSRepository = async (ubsId, limit = 20, offset = 0) => {
  const sql = `
    SELECT 
        id, 
        nome, 
        cpf
    FROM funcionarios
    WHERE id_ubs = $1
    ORDER BY nome
    LIMIT $2 OFFSET $3
  `;
  const result = await queryRead(sql, [ubsId, limit, offset]);
  return result.rows;
};

module.exports = { funcionariosGetByUBSRepository };

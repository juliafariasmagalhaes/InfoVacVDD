const { queryRead } = require('../db/dbService');

/**
 * Retorna todas as UBS com paginação opcional e filtro por cidade.
 * @param {number} limit - Quantidade máxima de registros por página (padrão: 20)
 * @param {number} offset - Quantidade de registros a pular (padrão: 0)
 * @param {string|null} cidade - Filtro opcional por cidade
 */
const ubsGetAllRepository = async (limit = 20, offset = 0, cidade = null) => {
  let sql = `
    SELECT 
      id,
      nome,
      CONCAT(rua, ', ', COALESCE(numero::text, ''), ' - ', bairro, ' - ', cidade, '/', estado, ' - ', cep) AS endereco,
      hora_abertura,
      hora_fechamento,
      CASE 
        WHEN CURRENT_TIME BETWEEN '07:00:00' AND '18:00:00' THEN 'aberto'
        ELSE 'fechado'
      END AS status
    FROM ubs
  `;

  const params = [];
  if (cidade) {
    sql += ' WHERE cidade = $1';
    params.push(cidade);
  }

  sql += ' ORDER BY nome LIMIT $2 OFFSET $3';
  params.push(limit, offset);

  const result = await queryRead(sql, params);
  return result.rows;
};

module.exports = { ubsGetAllRepository };

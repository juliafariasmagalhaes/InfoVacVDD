const { queryRead } = require('../db/dbService');
const ubsGetByIdRepository = async (ubsId) => {
  const sql = `
    SELECT 
      id, 
      nome,
      rua, 
      numero, 
      bairro, 
      cidade, 
      estado, 
      cep, 
      hora_abertura, 
      hora_fechamento
    FROM ubs 
    WHERE id = $1`;
  const result = await queryRead(sql, [ubsId]);
  return result.rows[0] || null;
};
module.exports = { ubsGetByIdRepository };
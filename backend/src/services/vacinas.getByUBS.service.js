const { ubsGetByIdRepository } = require('../repositories/ubs.getById.repository');
const { vacinasGetByUBSRepository } = require('../repositories/vacinas.getByUBS.repository');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../utils/constants');

const vacinasGetByUBSService = async (ubsId) => {
  const ubs = await ubsGetByIdRepository(ubsId);
  if (!ubs) {
    const error = new Error(ERROR_MESSAGES.UBS_NOT_FOUND);
    error.statusCode = HTTP_STATUS.NOT_FOUND;
    throw error;
  }
  const vacinas = await vacinasGetByUBSRepository(ubsId);
  return vacinas;
};
module.exports = { vacinasGetByUBSService };  

const { ubsGetByIdRepository } = require('../repositories/ubs.getById.repository');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../utils/constants');

const ubsGetByIdService = async (id) => {
  const ubs = await ubsGetByIdRepository(id);
  if (!ubs) {
    const error = new Error(ERROR_MESSAGES.UBS_NOT_FOUND);
    error.statusCode = HTTP_STATUS.NOT_FOUND;
    throw error;
  }
  return ubs;
};
module.exports = { ubsGetByIdService };
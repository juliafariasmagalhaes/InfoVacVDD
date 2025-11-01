const { ubsGetAllRepository } = require('../repositories/ubs.getAll.repository');
const ubsGetAllService = async () => {
  const ubsList = await ubsGetAllRepository();
  return ubsList;
};
module.exports = { ubsGetAllService };
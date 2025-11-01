const { ubsGetAllService } = require('../services/ubs.getAll.service');

const ubsGetAllController = async (req, res) => {
  const ubsList = await ubsGetAllService();
  return res.status(200).json(ubsList);
};

module.exports = { ubsGetAllController };

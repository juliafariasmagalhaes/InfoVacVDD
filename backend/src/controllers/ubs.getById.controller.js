const { ubsGetByIdService } = require('../services/ubs.getById.service');

const ubsGetByIdController = async (req, res) => {
  const { id } = req.params;
  const ubs = await ubsGetByIdService(id);
  return res.status(200).json(ubs);
};

module.exports = { ubsGetByIdController };

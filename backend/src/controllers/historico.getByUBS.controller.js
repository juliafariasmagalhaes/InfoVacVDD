const { historicoGetByUBSService } = require('../services/historico.getByUBS.service');

const historicoGetByUBSController = async (req, res) => {
  const { ubsId } = req.params;
  const historico = await historicoGetByUBSService(ubsId);
  return res.status(200).json(historico);
};

module.exports = { historicoGetByUBSController };

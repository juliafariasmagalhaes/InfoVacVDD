const { vacinasGetByUBSService } = require('../services/vacinas.getByUBS.service');

const vacinasGetByUBSController = async (req, res) => {
  const { ubsId } = req.params;
  const vacinas = await vacinasGetByUBSService(ubsId);
  return res.status(200).json(vacinas);
};

module.exports = { vacinasGetByUBSController };

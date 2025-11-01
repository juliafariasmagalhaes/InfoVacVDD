const { vacinasUpdateStatusService } = require('../services/vacinas.updateStatus.service');
const { historicoInsertService } = require('../services/historico.insert.service');
const { SUCCESS_MESSAGES } = require('../utils/constants');

const vacinasUpdateStatusController = async (req, res) => {
  const { ubsId, vacinaId } = req.params;
  const { novoStatus, funcionarioId } = req.body;
  
  const { statusAnterior, statusAtual } = await vacinasUpdateStatusService({
    ubsId,
    vacinaId,
    novoStatus,
    funcionarioId,
  });
  
  await historicoInsertService({
    funcionarioId,
    ubsId,
    vacinaId,
    statusAnterior,
    statusAtual,
  });
  
  return res.status(200).json({
    message: SUCCESS_MESSAGES.STATUS_UPDATED,
    statusAnterior,
    statusAtual,
  });
};

module.exports = { vacinasUpdateStatusController };

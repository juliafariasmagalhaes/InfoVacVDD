const express = require('express');
const { vacinasUpdateStatusController } = require('../controllers/vacinas.updateStatus.controller');
const router = express.Router();
router.patch('/ubs/:ubsId/vacinas/:vacinaId', vacinasUpdateStatusController);
module.exports = router;

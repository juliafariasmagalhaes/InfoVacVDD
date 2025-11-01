const express = require('express');
const { ubsGetAllController } = require('../controllers/ubs.getAll.controller');
const { ubsGetByIdController } = require('../controllers/ubs.getById.controller');
const { vacinasGetByUBSController } = require('../controllers/vacinas.getByUBS.controller');
const router = express.Router();
router.get('/', ubsGetAllController);
router.get('/:id', ubsGetByIdController);
// Alinha com o controller que espera req.params.ubsId
router.get('/:ubsId/vacinas', vacinasGetByUBSController);
module.exports = router;

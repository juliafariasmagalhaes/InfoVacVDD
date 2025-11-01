const express = require('express');
const { historicoGetByUBSController } = require('../controllers/historico.getByUBS.controller');
const router = express.Router();
router.get('/:ubsId', historicoGetByUBSController);
module.exports = router;

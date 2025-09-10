const express = require('express');
const router = express.Router();
const financeController = require('../controllers/financeController');

router.post('/', financeController.addFinances);
router.get('/:userId', financeController.getFinances);
router.put('/:userId', financeController.updateFinances);

module.exports = router;

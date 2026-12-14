const express = require('express');
const ctrl = require('../controllers/orders');
const router = express.Router();

router.get('/', ctrl.list);
router.get('/:id', ctrl.getOne);
router.post('/:id/cancel', ctrl.cancel);
router.post('/:id/ship', ctrl.ship);

module.exports = router;

const express = require('express');
const ctrl = require('../controllers/products');
const router = express.Router();

router.get('/', ctrl.list);
router.get('/low-stock', ctrl.lowStock);   // debe ir antes de /:id
router.get('/:id', ctrl.getOne);
router.post('/:id/restock', ctrl.restock);

module.exports = router;

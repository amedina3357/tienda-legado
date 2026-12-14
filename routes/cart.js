const express = require('express');
const cartCtrl = require('../controllers/cart');
const checkoutCtrl = require('../controllers/checkout');
const router = express.Router();

router.post('/cart/quote', cartCtrl.quote);
router.post('/checkout', checkoutCtrl.checkout);

module.exports = router;

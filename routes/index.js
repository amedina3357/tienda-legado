const express = require('express');
const router = express.Router();

router.get('/health', function (req, res) {
  res.json({ ok: true, version: require('../package.json').version });
});

router.use('/products', require('./products'));
router.use('/orders', require('./orders'));
router.use('/', require('./cart'));   // /cart/quote y /checkout

module.exports = router;

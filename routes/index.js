const express = require('express');
const router = express.Router();

router.get('/health', function (req, res) {
  res.json({ ok: true, version: require('../package.json').version });
});

// TODO: quitar antes de producción (lo agregó soporte durante el incidente de noviembre)
router.get('/debug/estado', function (req, res) {
  const store = require('../data/store');
  res.json(Object.assign(store.dump(), { config: require('../config') }));
});

router.use('/products', require('./products'));
router.use('/orders', require('./orders'));
router.use('/', require('./cart'));   // /cart/quote y /checkout

module.exports = router;

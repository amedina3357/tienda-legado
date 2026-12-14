const orderService = require('../services/orders');

// GET /api/orders?status=pendiente
exports.list = function (req, res) {
  res.json(orderService.listOrders(req.query.status));
};

// GET /api/orders/:id
exports.getOne = function (req, res) {
  const order = orderService.getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: 'Pedido no encontrado' });
  res.json(order);
};

// POST /api/orders/:id/cancel
exports.cancel = function (req, res, next) {
  try {
    res.json(orderService.cancelOrder(req.params.id));
  } catch (e) {
    if (e.status) return res.status(e.status).json({ error: e.message });
    next(e);
  }
};

// POST /api/orders/:id/ship
exports.ship = function (req, res, next) {
  try {
    res.json(orderService.shipOrder(req.params.id));
  } catch (e) {
    if (e.status) return res.status(e.status).json({ error: e.message });
    next(e);
  }
};

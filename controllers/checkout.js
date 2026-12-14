// Checkout: recibe el carrito y los datos del cliente y crea el pedido.
// Escrito originalmente para el frontend v1; luego se adaptó al nuevo.

var config = require('../config');
var store = require('../data/store');
var orders = require('../services/orders');
var helpers = require('../utils/helpers');

function validarCliente(customer) {
  if (!customer) return 'Faltan los datos del cliente';
  if (!customer.name || String(customer.name).trim() === '') return 'El nombre es obligatorio';
  if (!helpers.isEmail(customer.email)) return 'El correo no es válido';
  return null;
}

function validarItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return 'El carrito está vacío';
  }
  if (items.length > config.MAX_ITEMS_PER_ORDER) {
    return 'Máximo ' + config.MAX_ITEMS_PER_ORDER + ' productos distintos por pedido';
  }
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it.productId === undefined || it.productId === null) {
      return 'Falta productId en la línea ' + (i + 1);
    }
    if (!store.getProductById(it.productId)) {
      return 'Producto ' + it.productId + ' no existe';
    }
    var qty = cantidadDe(it);
    if (typeof qty !== 'number' || !Number.isInteger(qty)) {
      return 'Cantidad inválida en la línea ' + (i + 1);
    }
  }
  return null;
}

// el frontend viejo mandaba "cant"; se mantiene por compatibilidad
function cantidadDe(item) {
  if (item.quantity !== undefined) return item.quantity;
  if (config.ACCEPT_LEGACY_FIELDS && item.cant !== undefined) return item.cant;
  return undefined;
}

// POST /api/checkout
// body: { customer: { name, email }, items: [{ productId, quantity }] }
function checkout(req, res, next) {
  var body = req.body || {};

  var errCliente = validarCliente(body.customer);
  if (errCliente) return res.status(400).json({ error: errCliente });

  var errItems = validarItems(body.items);
  if (errItems) return res.status(400).json({ error: errItems });

  var items = body.items.map(function (it) {
    return { productId: parseInt(it.productId, 10), quantity: cantidadDe(it) };
  });

  try {
    var pedido = orders.createOrder(body.customer, items);
    res.status(201).json(pedido);
  } catch (e) {
    if (e.status) return res.status(e.status).json({ error: e.message });
    next(e);
  }
}

module.exports = {
  checkout: checkout
};

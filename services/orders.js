// Servicio de pedidos: crear, consultar, cancelar y marcar como enviado.
//
// Estados posibles: 'pendiente' -> 'enviado'
//                   'pendiente' -> 'cancelado'
// Un pedido enviado ya no se puede cancelar (se gestiona como devolución, fuera del sistema).

const store = require('../data/store');
const pricing = require('./pricing');
const inventory = require('./inventory');
const { nextOrderId } = require('../utils/helpers');

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// items: [{ productId, quantity }] ya validados por el controlador
function createOrder(customer, items) {
  // 1. verificar stock de todo antes de tocar nada
  for (var i = 0; i < items.length; i++) {
    if (!inventory.hasStock(items[i].productId, items[i].quantity)) {
      var prod = store.getProductById(items[i].productId);
      throw httpError(409, 'Stock insuficiente para ' + (prod ? prod.name : items[i].productId));
    }
  }

  // 2. armar líneas y totales
  const lines = pricing.buildLines(items);
  const totals = pricing.calcTotals(lines);

  // 3. descontar stock
  lines.forEach(function (l) {
    inventory.decreaseStock(l.productId, l.quantity);
  });

  const order = {
    id: nextOrderId(),
    customer: { name: customer.name, email: customer.email },
    items: lines,
    subtotal: totals.subtotal,
    discount: totals.discount,
    shipping: totals.shipping,
    total: totals.total,
    status: 'pendiente',
    createdAt: new Date().toISOString()
  };

  return store.saveOrder(order);
}

function getOrder(id) {
  return store.findOrder(id);
}

function listOrders(status) {
  var all = store.getOrders();
  if (!status) return all;
  return all.filter(function (o) { return o.status === status; });
}

function cancelOrder(id) {
  const order = store.findOrder(id);
  if (!order) {
    throw httpError(404, 'Pedido no encontrado');
  }
  if (order.status !== 'pendiente') {
    throw httpError(409, 'Solo se pueden cancelar pedidos pendientes (estado actual: ' + order.status + ')');
  }

  order.status = 'cancelado';
  order.cancelledAt = new Date().toISOString();
  return order;
}

function shipOrder(id) {
  const order = store.findOrder(id);
  if (!order) {
    throw httpError(404, 'Pedido no encontrado');
  }
  if (order.status !== 'pendiente') {
    throw httpError(409, 'El pedido no está pendiente');
  }
  order.status = 'enviado';
  order.shippedAt = new Date().toISOString();
  return order;
}

module.exports = {
  createOrder,
  getOrder,
  listOrders,
  cancelOrder,
  shipOrder
};

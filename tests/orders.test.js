process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const orders = require('../services/orders');
const store = require('../data/store');

const cliente = { name: 'Ana Pérez', email: 'ana@example.com' };

test.beforeEach(function () {
  store.reset();
});

test('crear un pedido descuenta el stock', function () {
  const antes = store.getProductById(1).stock;
  const pedido = orders.createOrder(cliente, [{ productId: 1, quantity: 3 }]);
  assert.strictEqual(pedido.status, 'pendiente');
  assert.strictEqual(store.getProductById(1).stock, antes - 3);
});

test('no se puede pedir más de lo que hay en stock', function () {
  assert.throws(function () {
    orders.createOrder(cliente, [{ productId: 8, quantity: 50 }]);
  }, /Stock insuficiente/);
});

test('cancelar un pedido pendiente cambia su estado', function () {
  const pedido = orders.createOrder(cliente, [{ productId: 5, quantity: 1 }]);
  const cancelado = orders.cancelOrder(pedido.id);
  assert.strictEqual(cancelado.status, 'cancelado');
  assert.ok(cancelado.cancelledAt);
});

test('no se puede cancelar un pedido ya enviado', function () {
  const pedido = orders.createOrder(cliente, [{ productId: 5, quantity: 1 }]);
  orders.shipOrder(pedido.id);
  assert.throws(function () { orders.cancelOrder(pedido.id); }, /pendientes/);
});


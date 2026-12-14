process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const pricing = require('../services/pricing');
const store = require('../data/store');

test.beforeEach(function () {
  store.reset();
});

test('calcularSubtotal suma precio por cantidad', function () {
  const lines = [
    { unitPrice: 12.5, quantity: 2 },
    { unitPrice: 4, quantity: 3 }
  ];
  assert.strictEqual(pricing.calcularSubtotal(lines), 37);
});

test('no hay descuento en pedidos chicos', function () {
  assert.strictEqual(pricing.calcDiscount(50), 0);
});

test('aplica 10 % de descuento en un pedido de $150', function () {
  assert.strictEqual(pricing.calcDiscount(150), 15);
});

test('cobra envío si el subtotal es menor a $50', function () {
  assert.strictEqual(pricing.calcShipping(20), 7.5);
  assert.strictEqual(pricing.calcShipping(80), 0);
});

test('calcTotals devuelve el desglose completo', function () {
  // 2 molinillos (45.90) + 1 prensa (38.00) = 129.80 -> descuento 12.98
  const lines = pricing.buildLines([
    { productId: 3, quantity: 2 },
    { productId: 4, quantity: 1 }
  ]);
  const t = pricing.calcTotals(lines);
  assert.deepStrictEqual(t, { subtotal: 129.8, discount: 12.98, shipping: 0, total: 116.82 });
});

// Pruebas de integración de la API: levantan el servidor en un puerto libre.
process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const app = require('../app');
const store = require('../data/store');

let server;
let base;

test.before(function () {
  return new Promise(function (resolve) {
    server = app.listen(0, function () {
      base = 'http://127.0.0.1:' + server.address().port + '/api';
      resolve();
    });
  });
});

test.after(function () {
  server.close();
});

test.beforeEach(function () {
  store.reset();
});

function post(path, body) {
  return fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}

test('GET /products devuelve el catálogo', async function () {
  const res = await fetch(base + '/products');
  assert.strictEqual(res.status, 200);
  const lista = await res.json();
  assert.strictEqual(lista.length, 10);
});

test('checkout sin correo válido responde 400', async function () {
  const res = await post('/checkout', {
    customer: { name: 'Luis', email: 'no-es-correo' },
    items: [{ productId: 1, quantity: 1 }]
  });
  assert.strictEqual(res.status, 400);
});

test('checkout correcto crea el pedido', async function () {
  const res = await post('/checkout', {
    customer: { name: 'Luis Gómez', email: 'luis@example.com' },
    items: [{ productId: 2, quantity: 2 }, { productId: 7, quantity: 1 }]
  });
  assert.strictEqual(res.status, 201);
  const pedido = await res.json();
  assert.match(pedido.id, /^PED-\d{6}$/);
  assert.strictEqual(pedido.subtotal, 54);
  assert.strictEqual(pedido.total, 54);
});

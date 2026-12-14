// "Base de datos" en memoria.
// TODO: migrar a PostgreSQL cuando haya presupuesto.
// Los productos se cargan del JSON al iniciar; los pedidos se pierden al reiniciar.

const path = require('path');
const fs = require('fs');
const { clone } = require('../utils/helpers');

const PRODUCTS_FILE = path.join(__dirname, 'products.json');

let productos = [];
let pedidos = [];

function load() {
  const raw = fs.readFileSync(PRODUCTS_FILE, 'utf8');
  productos = JSON.parse(raw);
  pedidos = [];
}

// lo usan las pruebas para empezar de cero
function reset() {
  load();
}

function getProducts() {
  return productos;
}

function getProductById(id) {
  id = parseInt(id, 10);
  for (var i = 0; i < productos.length; i++) {
    if (productos[i].id === id) return productos[i];
  }
  return null;
}

function getOrders() {
  return pedidos;
}

function saveOrder(order) {
  pedidos.push(order);
  return order;
}

function findOrder(id) {
  return pedidos.find(function (p) { return p.id === id; }) || null;
}

// snapshot para depurar (no se usa en producción)
function dump() {
  return clone({ productos: productos, pedidos: pedidos });
}

load();

module.exports = {
  reset,
  getProducts,
  getProductById,
  getOrders,
  saveOrder,
  findOrder,
  dump
};

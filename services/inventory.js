// Manejo de stock. Antes esto lo hacía un trigger en la BD vieja.
const store = require('../data/store');

function hasStock(productId, qty) {
  var p = store.getProductById(productId);
  if (!p) return false;
  return p.stock >= qty;
}

function decreaseStock(productId, qty) {
  var p = store.getProductById(productId);
  if (!p) throw new Error('Producto no encontrado: ' + productId);
  p.stock = p.stock - qty;
  return p.stock;
}

// se usa desde el endpoint de reposición (bodega)
function increaseStock(productId, qty) {
  var p = store.getProductById(productId);
  if (!p) throw new Error('Producto no encontrado: ' + productId);
  p.stock = p.stock + qty;
  return p.stock;
}

// para el reporte semanal de bodega
function listLowStock(threshold) {
  threshold = threshold === undefined ? 5 : threshold;
  return store.getProducts().filter(function (p) {
    return p.stock <= threshold;
  });
}

module.exports = {
  hasStock,
  decreaseStock,
  increaseStock,
  listLowStock
};

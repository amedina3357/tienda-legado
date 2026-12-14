/*
 * Servicio de precios.
 *
 * Reglas de negocio (definidas por el área Comercial, ver README):
 *   - 10 % de descuento en pedidos mayores a $100. Se compara contra el subtotal
 *     (antes de envío).
 *   - Envío de $7.50 para subtotales menores a $50. Desde $50, envío gratis.
 *   - Todos los montos se redondean a 2 decimales.
 *
 * Ojo: este archivo lo usan tanto la cotización del carrito como el checkout.
 */

const config = require('../config');
const store = require('../data/store');
const { round2 } = require('../utils/helpers');

// Convierte [{ productId, quantity }] en líneas con nombre y precio unitario.
// Si el producto no existe, la línea se descarta (el controlador ya validó).
function buildLines(items) {
  var lines = [];
  for (var i = 0; i < items.length; i++) {
    var prod = store.getProductById(items[i].productId);
    if (!prod) continue;
    lines.push({
      productId: prod.id,
      sku: prod.sku,
      name: prod.name,
      unitPrice: prod.price,
      quantity: items[i].quantity,
      lineTotal: round2(prod.price * items[i].quantity)
    });
  }
  return lines;
}

function calcularSubtotal(lines) {
  var subtotal = 0;
  lines.forEach(function (l) {
    subtotal += l.unitPrice * l.quantity;
  });
  return round2(subtotal);
}

function calcDiscount(subtotal) {
  if (subtotal >= config.DISCOUNT_THRESHOLD) {
    return round2(subtotal * config.DISCOUNT_RATE);
  }
  return 0;
}

function calcShipping(subtotal) {
  if (subtotal < config.FREE_SHIPPING_FROM) {
    return config.SHIPPING_COST;
  }
  return 0;
}

// Devuelve el desglose completo. Es lo que se guarda en el pedido.
function calcTotals(lines) {
  const subtotal = calcularSubtotal(lines);
  const discount = calcDiscount(subtotal);
  const shipping = calcShipping(subtotal);
  const total = round2(subtotal - discount + shipping);
  return {
    subtotal: subtotal,
    discount: discount,
    shipping: shipping,
    total: total
  };
}

module.exports = {
  buildLines,
  calcularSubtotal,
  calcDiscount,
  calcShipping,
  calcTotals
};

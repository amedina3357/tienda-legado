// Configuración general de la tienda.
// Antes estaba en un .ini que leía el servidor viejo de PHP; después se pasó a JS.

module.exports = {
  PORT: process.env.PORT || 3000,
  CURRENCY: 'USD',

  // Reglas comerciales (ver README, sección «Reglas de negocio»)
  DISCOUNT_THRESHOLD: 100,  // monto a partir del cual hay descuento
  DISCOUNT_RATE: 0.10,      // 10 %
  FREE_SHIPPING_FROM: 50,   // envío gratis desde este subtotal
  SHIPPING_COST: 7.5,

  MAX_ITEMS_PER_ORDER: 20,  // líneas distintas por pedido

  // legacy: el frontend viejo mandaba "cant" en vez de "quantity"
  ACCEPT_LEGACY_FIELDS: true
};

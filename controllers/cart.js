// Cotización del carrito: el frontend la llama cada vez que cambia el carrito
// para mostrar subtotal, descuento, envío y total. No guarda nada.

const store = require('../data/store');
const pricing = require('../services/pricing');

// POST /api/cart/quote  { "items": [{ "productId": 1, "quantity": 2 }] }
function quote(req, res) {
  const items = (req.body && req.body.items) || [];

  if (!Array.isArray(items)) {
    return res.status(400).json({ error: 'items debe ser una lista' });
  }

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (!store.getProductById(it.productId)) {
      return res.status(400).json({ error: 'Producto ' + it.productId + ' no existe' });
    }
    if (typeof it.quantity !== 'number' || !Number.isInteger(it.quantity) || it.quantity < 1) {
      return res.status(400).json({ error: 'Cantidad inválida para el producto ' + it.productId });
    }
  }

  const lines = pricing.buildLines(items);
  const totals = pricing.calcTotals(lines);
  res.json(Object.assign({ items: lines }, totals));
}

module.exports = { quote };

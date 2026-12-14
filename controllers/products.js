const store = require('../data/store');
const inventory = require('../services/inventory');

// GET /api/products?category=hogar&q=taza
exports.list = function (req, res) {
  var lista = store.getProducts();
  if (req.query.category) {
    lista = lista.filter(function (p) { return p.category === req.query.category; });
  }
  if (req.query.q) {
    var q = String(req.query.q).toLowerCase();
    lista = lista.filter(function (p) { return p.name.toLowerCase().indexOf(q) !== -1; });
  }
  res.json(lista);
};

// GET /api/products/:id
exports.getOne = function (req, res) {
  var p = store.getProductById(req.params.id);
  if (!p) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(p);
};

// POST /api/products/:id/restock  { "amount": 10 }
// Lo usa la gente de bodega desde Postman. No hay autenticación (pendiente desde hace años).
exports.restock = function (req, res) {
  var p = store.getProductById(req.params.id);
  if (!p) return res.status(404).json({ error: 'Producto no encontrado' });

  var amount = req.body && req.body.amount;
  if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
    return res.status(400).json({ error: 'amount debe ser un entero positivo' });
  }
  var nuevo = inventory.increaseStock(p.id, amount);
  res.json({ id: p.id, stock: nuevo });
};

// GET /api/products/low-stock  (reporte de bodega)
exports.lowStock = function (req, res) {
  var umbral = req.query.threshold ? parseInt(req.query.threshold, 10) : undefined;
  res.json(inventory.listLowStock(umbral));
};

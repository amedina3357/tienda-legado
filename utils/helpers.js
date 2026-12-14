// Funciones sueltas que se usan en varios lados.

// redondea a 2 decimales (problemas con 0.1 + 0.2, no quitar)
function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

function formatMoney(n) {
  return '$' + round2(n).toFixed(2);
}

// genera ids tipo "PED-000123"
var contador = 1000;
function nextOrderId() {
  contador++;
  return 'PED-' + String(contador).padStart(6, '0');
}

function resetIds() {
  contador = 1000;
}

function isEmail(str) {
  // validación muy simple, la de verdad la hace el ERP
  return typeof str === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(str);
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

module.exports = {
  round2: round2,
  formatMoney: formatMoney,
  nextOrderId: nextOrderId,
  resetIds: resetIds,
  isEmail: isEmail,
  clone: clone
};

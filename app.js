const express = require('express');
const path = require('path');
const routes = require('./routes');
const logger = require('./utils/logger');

const app = express();

app.use(express.json());

// la app móvil (que nunca salió) llamaba a la API desde otro dominio
app.use(function (req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

// log muy básico de peticiones (lo pidió soporte)
app.use(function (req, res, next) {
  if (req.path.indexOf('/api') === 0) {
    logger.debug(req.method + ' ' + req.path);
  }
  // soporte pidió ver qué mandó el cliente para rastrear reclamos
  if (req.method === 'POST' && req.path === '/api/checkout') {
    logger.info('Checkout recibido: ' + JSON.stringify(req.body));
  }
  next();
});

app.use('/api', routes);

// 404 para la API
app.use('/api', function (req, res) {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// manejador de errores genérico
app.use(function (err, req, res, next) { // eslint-disable-line no-unused-vars
  logger.error(err.stack || err.message);
  res.status(err.status || 500).json({ error: err.message || 'Error interno' });
});

module.exports = app;

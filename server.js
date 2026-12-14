const app = require('./app');
const config = require('./config');
const logger = require('./utils/logger');

app.listen(config.PORT, function () {
  logger.info('Tienda legado escuchando en http://localhost:' + config.PORT);
});

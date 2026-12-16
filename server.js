const app = require('./app');
const config = require('./config');
const logger = require('./utils/logger');

app.listen(config.PORT, config.HOST, function () {
  logger.info('Tienda legado escuchando en http://' + config.HOST + ':' + config.PORT);
});

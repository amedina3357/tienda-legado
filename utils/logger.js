// Logger casero. Algún día cambiarlo por winston o pino.
var SILENT = process.env.NODE_ENV === 'test';

function stamp() {
  return new Date().toISOString();
}

module.exports = {
  info: function (msg) {
    if (!SILENT) console.log('[' + stamp() + '] INFO  ' + msg);
  },
  debug: function (msg) {
    if (!SILENT && process.env.DEBUG) console.log('[' + stamp() + '] DEBUG ' + msg);
  },
  warn: function (msg) {
    if (!SILENT) console.warn('[' + stamp() + '] WARN  ' + msg);
  },
  error: function (msg) {
    if (!SILENT) console.error('[' + stamp() + '] ERROR ' + msg);
  }
};

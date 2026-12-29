const path = require('path')

function localeCatalogCopyPattern() {
  return {
    context: path.resolve(__dirname, '../packages/locales'),
    from: '*.json',
    to: 'locales',
  }
}

module.exports = { localeCatalogCopyPattern }

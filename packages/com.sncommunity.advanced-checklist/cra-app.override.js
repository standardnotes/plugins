const CopyPlugin = require('copy-webpack-plugin')
const { localeCatalogCopyPattern } = require('../../scripts/localeCatalogs')

module.exports = function override(config, env) {
  config.ignoreWarnings = [/Failed to parse source map/]
  config.plugins.push(new CopyPlugin({ patterns: [localeCatalogCopyPattern()] }))
  config.output = {
    ...config.output,
    filename: 'static/js/[name].js',
    chunkFilename: 'static/js/[name].chunk.js',
    assetModuleFilename: 'static/media/[name].[ext]',
  }
  return config
}

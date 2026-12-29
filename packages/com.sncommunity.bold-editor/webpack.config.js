const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MergeIntoSingleFilePlugin = require('webpack-merge-and-include-globally');
const { localeCatalogCopyPattern } = require('../../scripts/localeCatalogs');

module.exports = {
  context: __dirname,
  entry: [
    path.resolve(__dirname, 'app/main.js'),
    path.resolve(__dirname, 'app/stylesheets/main.scss'),
  ],
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'dist.min.js'
  },
  module: {
    rules: [
      {
        test: /\.s[ac]ss$/i,
        exclude: /node_modules/,
        use: [
          MiniCssExtractPlugin.loader,
          "css-loader",
          {
            loader: "sass-loader",
            options: {
              sassOptions: {
                includePaths: [
                  path.resolve(__dirname, 'app/stylesheets/main.scss')
                ],
              },
            },
          },
        ],
      },
      {
        test: /\.js[x]?$/,
        include: [
          path.resolve(__dirname, 'app'),
        ],
        exclude: /node_modules/,
        use: ['babel-loader']
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.jsx'],
    alias: {
      stylekit: require.resolve('sn-stylekit/dist/stylekit.css'),
      '@Components': path.resolve(__dirname, 'app/components'),
    }
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: "dist.css"
    }),
    new HtmlWebpackPlugin({
      title: "Bold Editor",
      template: 'editor.index.ejs',
      filename: 'index.html'
    }),
    new MergeIntoSingleFilePlugin({
      files: {
        "vendor.js": [
          'redactor/src/redactor.min.js',
          'redactor/plugins/**/*.min.js',
        ],
        "vendor.css": [
          'redactor/src/redactor.min.css',
          'redactor/plugins/inlinestyle/inlinestyle.min.css'
        ]
      }
  }),
    new CopyWebpackPlugin({
      patterns: [localeCatalogCopyPattern()],
    }),
  ]
};

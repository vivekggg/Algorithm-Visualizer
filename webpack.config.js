const path = require('path');

module.exports = {
  // Use fs.constants.F_OK instead of fs.F_OK
  resolve: {
    fallback: {
      fs: false,
      path: require.resolve('path-browserify')
    }
  },
  // Ignore source map warnings for react-zoom-pan-pinch
  module: {
    rules: [
      {
        test: /\.js$/,
        enforce: 'pre',
        use: ['source-map-loader'],
        exclude: [
          // Exclude the problematic source maps from react-zoom-pan-pinch
          /node_modules\/react-zoom-pan-pinch/
        ],
      },
    ],
  },
  // Use setupMiddlewares instead of deprecated options
  devServer: {
    setupMiddlewares: (middlewares, devServer) => {
      // You can add your custom middlewares here
      return middlewares;
    },
  },
};
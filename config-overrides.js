const path = require('path');

module.exports = function override(config, env) {
  // Add fallbacks for Node.js core modules
  config.resolve.fallback = {
    ...config.resolve.fallback,
    fs: false,
    path: require.resolve('path-browserify')
  };

  // Ignore source map warnings for react-zoom-pan-pinch
  if (config.module && config.module.rules) {
    // Find the rule that uses source-map-loader
    const sourceMapRule = config.module.rules.find(rule => 
      rule.use && rule.use.some && rule.use.some(loader => 
        typeof loader === 'object' && loader.loader === 'source-map-loader'
      )
    );

    // If found, add exclude pattern
    if (sourceMapRule) {
      sourceMapRule.exclude = [
        /node_modules\/react-zoom-pan-pinch/
      ];
    } else {
      // If not found, add a new rule
      config.module.rules.unshift({
        test: /\.js$/,
        enforce: 'pre',
        use: ['source-map-loader'],
        exclude: [
          /node_modules\/react-zoom-pan-pinch/
        ],
      });
    }
  }

  return config;
};
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Add support for TypeScript path aliases
config.resolver.alias = {
  '@': __dirname + '/src',
  '@/components': __dirname + '/src/components',
  '@/hooks': __dirname + '/src/hooks',
  '@/lib': __dirname + '/src/lib',
  '@/store': __dirname + '/src/store',
  '@/styles': __dirname + '/src/styles',
  '@/types': __dirname + '/src/types',
  '@/providers': __dirname + '/src/providers',
  '@/app': __dirname + '/src/app',
};

// Enable experimental features
config.resolver.unstable_enablePackageExports = true;

// Add support for web-specific extensions
config.resolver.sourceExts.push('css');

// Optimize for production
config.transformer.minifierConfig = {
  keep_fnames: true,
  mangle: {
    keep_fnames: true,
  },
};

// Enable bundle analyzer in development
if (process.env.ANALYZE === 'true') {
  config.transformer.experimentalImportBundleSupport = true;
}

module.exports = config;
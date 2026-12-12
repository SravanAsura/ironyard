module.exports = function (api) {
  api.cache(true);

  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'react' }],
    ],
    plugins: [
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@': './src',
            '@/components': './src/components',
            '@/hooks': './src/hooks',
            '@/lib': './src/lib',
            '@/store': './src/store',
            '@/styles': './src/styles',
            '@/types': './src/types',
            '@/providers': './src/providers',
            '@/app': './src/app',
          },
        },
      ],
    ],
    env: {
      production: {
        plugins: [
          'react-native-reanimated/plugin',
          ['transform-remove-console', { exclude: ['error', 'warn'] }],
        ],
      },
    },
  };
};
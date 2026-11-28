module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@app': './src/app',
          '@features': './src/features',
          '@domain': './src/domain',
          '@data': './src/data',
          '@native': './src/native',
          '@shared': './src/shared',
          '@specs': './specs',
        },
      },
    ],
  ],
};
const eslintPlugin = require('@typescript-eslint/eslint-plugin');
const parser = require('@typescript-eslint/parser');

module.exports = [
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: parser,
    },
    plugins: {
      '@typescript-eslint': eslintPlugin,
    },
    rules: {
      quotes: ['warn', 'single'],
      semi: ['error', 'always'],
      '@typescript-eslint/no-explicit-any': 'off',
      curly: ['error', 'all'],
      'no-extra-semi': 'error',
    },
    ignores: ['build/', 'dist/', 'node_modules/'],
  },
];

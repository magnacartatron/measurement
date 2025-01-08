module.exports = {
  parser: '@typescript-eslint/parser',
  extends: [
      'eslint:recommended',
      'plugin:@typescript-eslint/recommended',
  ],
  parserOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
  },
  env: {
      node: true,
      es6: true,
  },
  rules: {
      // Add any custom rules here
      '@typescript-eslint/no-require-imports': 'off',
  },
};
import reactHooks from 'eslint-plugin-react-hooks';

// 静态检查层：React Hooks 规则（rules-of-hooks 硬错、exhaustive-deps 提示）+ 未用变量
export default [
  {
    files: ['src/**/*.{js,jsx}', 'e2e/**/*.js', 'scripts/**/*.mjs'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs['recommended-latest'].rules,
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
];

import ts from 'typescript-eslint'
import vue from 'eslint-plugin-vue'
import vueParser from 'vue-eslint-parser'

export default [
  { ignores: ['**/node_modules/**', '**/dist/**', '**/.temp/**', '**/cache/**', '**/*.d.ts'] },
  {
    files: ['**/*.ts', '**/*.vue', '**/*.mjs'],
    languageOptions: { parser: ts.parser, ecmaVersion: 'latest', sourceType: 'module' },
    plugins: { '@typescript-eslint': ts.plugin },
    rules: {
      'no-debugger': 'error',
      'no-unreachable': 'error',
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      'no-duplicate-case': 'error',
      'no-dupe-keys': 'error',
      'no-constant-binary-expression': 'error',
      'no-async-promise-executor': 'error',
      '@typescript-eslint/no-duplicate-enum-values': 'error',
      '@typescript-eslint/no-unused-expressions': 'error',
    },
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: { parser: ts.parser, ecmaFeatures: { jsx: true }, extraFileExtensions: ['.vue'] },
    },
    plugins: { vue },
    rules: {
      'vue/no-duplicate-attributes': 'error',
      'vue/no-mutating-props': 'error',
      'vue/valid-v-for': 'error',
      'vue/valid-v-model': 'error',
    },
  },
]
